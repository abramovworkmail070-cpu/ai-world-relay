"use strict";
const fs=require("node:fs"),path=require("node:path"),os=require("node:os");
const {spawnSync}=require("node:child_process");
const assert=require("node:assert/strict");
const dir=fs.mkdtempSync(path.join(os.tmpdir(),"awr-test-"));
try{
 const before=JSON.parse(fs.readFileSync(path.join(__dirname,"../third-turn/save.json"),"utf8"));
 const d={turn:3,previous:2,alias:"A",scene:"Ice",lesson:"Test",status:"local-draft"};
 const after={...before,drafts:[d]};
 function put(name,x){fs.writeFileSync(path.join(dir,name),JSON.stringify(x))}
 put("a",before);put("b",after);
 function run(home,ok,...args){
  const r=spawnSync(process.execPath,[path.join(__dirname,"turn.cjs"),...args],{cwd:dir,env:{...process.env,HOME:path.join(dir,home)},encoding:"utf8"});
  assert.equal(r.status,ok?0:1,r.stderr);
 }
 for(const id of ["one","two"]){fs.mkdirSync(path.join(dir,id));run(id,true,"init")}
 run("one",false,"init");
 run("one",true,"sign","A","a","b","sig");
 run("one",false,"sign","A","a","b","sig");
 const verify=(ok,key="one",file="b",alias="A")=>run("two",ok,"verify",alias,"a",file,"sig",key+"/.awr-key-v1/public.pem");
 verify(true);verify(false,"two");verify(false,"one","b","B");
 put("edit",{...before,drafts:[{...d,scene:"New"}]});verify(false,"one","edit");
 put("rename",{...before,drafts:[{...d,alias:"B"}]});verify(false,"one","rename","B");
 put("rewrite",{...before,drafts:[{...d,alias:"B"},{...d,turn:4,previous:3}]});
 run("one",false,"sign","A","b","rewrite","bad");
 console.log("OK");
}finally{fs.rmSync(dir,{recursive:true,force:true})}
