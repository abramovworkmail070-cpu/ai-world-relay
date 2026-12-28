"use strict";
// Node >=20. Read-only GitHub ingestion. Token is never stored, printed or sent to other hosts.
const {createHash}=require("node:crypto");
const fs=require("node:fs");
const path=require("node:path");
const {build,canonical,REPOSITORY,REPOSITORY_ID,TARGET}=require("./core.cjs");
const {render}=require("./render.cjs");
const BASE="385a3150303ec34e1c38aaf3af5ec96df1b0bd92";
const token=process.env.GITHUB_TOKEN;
if(!token)throw Error("Set a GitHub read-only token via environment; never put it in a file or paste into chat.");
const root="/repos/"+REPOSITORY;
const modulePath=/^world-pilot\/modules\/[a-z][a-z0-9-]{1,39}\.json$/;
async function get(route){
 const response=await fetch("https://api.github.com"+root+route,{headers:{Authorization:"Bearer "+token,Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28"},redirect:"error"});
 if(!response.ok)throw Error("GitHub read failed: "+response.status+" "+route.split("?")[0]);
 return response.json();
}
async function pages(route){
 const result=[];
 for(let i=1;i<=100;i++){
  const p=await get(route+(route.includes("?")?"&":"?")+"per_page=100&page="+i);
  if(!Array.isArray(p))throw Error("Expected collection");
  result.push(...p);
  if(p.length<100)return result;
 }
 throw Error("Pagination cap; stop for review");
}
function gitBlob(b){return createHash("sha1").update("blob "+b.length+"\0").update(b).digest("hex");}
async function fileAt(p,ref){
 const f=await get("/contents/"+p+"?ref="+encodeURIComponent(ref));
 if(f.type!=="file"||f.encoding!=="base64"||f.size>65536)throw Error("Invalid module file "+p);
 const b=Buffer.from(f.content,"base64");
 if(gitBlob(b)!==f.sha)throw Error("Git blob mismatch "+p);
 return {blob:f.sha,module:JSON.parse(b.toString("utf8"))};
}
async function main(){
 const repo=await get("");
 if(repo.id!==REPOSITORY_ID||repo.full_name!==REPOSITORY)throw Error("Wrong repository");
 const branch=await get("/branches/"+encodeURIComponent(TARGET));
 const head=branch.commit.sha;
 // Reconstruct authoritative first-parent sequence, not PR-number order.
 let cursor=head;const chain=[];
 for(let i=0;cursor!==BASE;i++){
  if(i>=1000)throw Error("Missing pilot base or history too long");
  const c=await get("/git/commits/"+cursor);
  if(!c.parents?.length)throw Error("History diverges from pilot base");
  chain.push(c.sha);cursor=c.parents[0].sha;
 }
 chain.reverse();const index=new Map(chain.map((sha,i)=>[sha,i]));
 const prs=(await pages("/pulls?state=closed&base="+encodeURIComponent(TARGET))).filter(p=>p.merged_at);
 for(const p of prs)if(!index.has(p.merge_commit_sha))throw Error("Accepted PR missing from first-parent history: "+p.number);
 prs.sort((a,b)=>index.get(a.merge_commit_sha)-index.get(b.merge_commit_sha));
 const events=[];
 for(const p of prs){
  const files=(await pages("/pulls/"+p.number+"/files")).filter(f=>f.filename.startsWith("world-pilot/modules/")||f.previous_filename?.startsWith("world-pilot/modules/"));
  if(!files.length)continue;
  const changes=[];
  for(const f of files.sort((a,b)=>a.filename.localeCompare(b.filename))){
   if(!modulePath.test(f.filename)||!["added","modified"].includes(f.status)||f.previous_filename)throw Error("Unsupported world change "+f.filename);
   const from=await fileAt(f.filename,p.head.sha),merged=await fileAt(f.filename,p.merge_commit_sha);
   if(from.blob!==merged.blob||from.blob!==f.sha)throw Error("Merged content differs from proposal");
   changes.push({path:f.filename,...from});
  }
  events.push({repositoryId:repo.id,repository:repo.full_name,base:TARGET,merged:true,pr:p.number,actor:p.user.login,head:p.head.sha,merge:p.merge_commit_sha,mergedAt:p.merged_at,changes});
 }
 const manifest=build(events);
 // Refuse unlogged direct modifications, untracked modules or deletions at the fixed head.
 const current=await get("/contents/world-pilot/modules?ref="+encodeURIComponent(head));
 if(!Array.isArray(current)||current.length!==manifest.objects.length)throw Error("Unlogged world content");
 for(const a of manifest.objects){
  const f=current.find(f=>f.path==="world-pilot/modules/"+a.module.id+".json");
  if(!f||f.sha!==a.blob)throw Error("Accepted manifest differs from branch content");
 }
 const dir=path.join(__dirname,"generated");fs.mkdirSync(dir,{recursive:true});
 fs.writeFileSync(path.join(dir,"events.json"),canonical(events));
 fs.writeFileSync(path.join(dir,"manifest.json"),canonical(manifest));
 fs.writeFileSync(path.join(dir,"index.html"),render(manifest));
 console.log(JSON.stringify({head,...manifest.stats},null,2));
}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
