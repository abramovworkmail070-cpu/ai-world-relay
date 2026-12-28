"use strict";
const WORLD = "relay-world-001";
const TARGET = "relay/world-pilot-v0.1";
const REPOSITORY_ID = 1514353791;
const REPOSITORY = "abramovworkmail070-cpu/ai-world-relay";
const directions = {N:[0,-1],E:[1,0],S:[0,1],W:[-1,0]};
const opposite = {N:"S",S:"N",E:"W",W:"E"};
const id = v => typeof v==="string" && /^[a-z][a-z0-9-]{1,39}$/.test(v);
const sha = v => typeof v==="string" && /^[a-f0-9]{40}$/.test(v);
const point = p => Array.isArray(p)&&p.length===2&&p.every(Number.isSafeInteger);
const key = (x,y)=>x+","+y;
const check = (v,code,detail="")=>{if(!v)throw new Error(code+(detail?": "+detail:""));};
const clone = o=>JSON.parse(JSON.stringify(o));
const canonical = o=>JSON.stringify(o, null, 2)+"\n";
const equal = (a,b)=>canonical(a)===canonical(b);
const fields=(o,allowed)=>o&&typeof o==="object"&&!Array.isArray(o)&&Object.keys(o).sort().join(",")===allowed.slice().sort().join(",");
const text = (s,max)=>typeof s==="string"&&s.length>0&&s.length<=max&&!/[\x00-\x1f<>]/.test(s);
function moduleCheck(m,path){
 check(fields(m,["world","id","title","revision","previous","origin","grid","spawn","ports","source","change"]),"SCHEMA",path);
 check(m.world===WORLD&&id(m.id)&&path==="world-pilot/modules/"+m.id+".json","ID",path);
 check(text(m.title,80)&&text(m.change,240),"TEXT",m.id);
 check(Number.isSafeInteger(m.revision)&&m.revision>=1&&(m.previous===null||sha(m.previous)),"REVISION",m.id);
 check(point(m.origin)&&m.origin.every(n=>Math.abs(n)<=1000),"COORDINATES",m.id);
 check(Array.isArray(m.grid)&&m.grid.length>=3&&m.grid.length<=32,"GRID_HEIGHT",m.id);
 const w=m.grid[0]?.length,h=m.grid.length;
 check(Number.isInteger(w)&&w>=3&&w<=32&&m.grid.every(r=>typeof r==="string"&&r.length===w&&/^[#.D]+$/.test(r)),"GRID",m.id);
 check(point(m.spawn)&&m.spawn[0]>0&&m.spawn[0]<w-1&&m.spawn[1]>0&&m.spawn[1]<h-1&&m.grid[m.spawn[1]][m.spawn[0]]===".","SPAWN",m.id);
 check(fields(m.source,["kind","rights","aiAssisted"])&&m.source.kind==="original-synthetic"&&m.source.rights==="private-pilot-pending-license-review"&&m.source.aiAssisted===true,"SOURCE_POLICY",m.id);
 check(Array.isArray(m.ports)&&m.ports.length<=16,"PORTS",m.id);
 const declared=new Set(), localLinks=new Set();
 for(const p of m.ports){
  check(fields(p,["link","at","facing"])&&id(p.link)&&point(p.at)&&Object.hasOwn(directions,p.facing),"PORT_SCHEMA",m.id);
  const [x,y]=p.at;
  check(x>=0&&x<w&&y>=0&&y<h&&m.grid[y][x]==="D","PORT_CELL",m.id);
  check((p.facing==="N"&&y===0&&x>0&&x<w-1)||(p.facing==="S"&&y===h-1&&x>0&&x<w-1)||(p.facing==="W"&&x===0&&y>0&&y<h-1)||(p.facing==="E"&&x===w-1&&y>0&&y<h-1),"PORT_EDGE",m.id);
  check(!declared.has(key(x,y))&&!localLinks.has(p.link),"PORT_DUPLICATE",m.id);
  declared.add(key(x,y));localLinks.add(p.link);
 }
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const c=m.grid[y][x];const border=x===0||y===0||x===w-1||y===h-1;
  check(c==="D"?declared.has(key(x,y)):!border||c==="#","UNDECLARED_EDGE",m.id);
 }
}
function geometry(active, strict){
 const cells=new Map(),edges=new Map(), links=[];
 for(const a of active){
  const m=a.module,[ox,oy]=m.origin;
  for(let y=0;y<m.grid.length;y++)for(let x=0;x<m.grid[y].length;x++){
   const k=key(ox+x,oy+y);
   check(!cells.has(k),"OVERLAP",k);
   cells.set(k,{x:ox+x,y:oy+y,cell:m.grid[y][x],object:m.id});
  }
  for(const p of m.ports){
   const item={object:m.id,at:[ox+p.at[0],oy+p.at[1]],facing:p.facing};
   if(!edges.has(p.link))edges.set(p.link,[]);
   edges.get(p.link).push(item);
  }
 }
 const permitted=new Set();
 for(const [link,items] of [...edges.entries()].sort((a,b)=>a[0].localeCompare(b[0]))){
  check(items.length<=2,"PORT_COLLISION",link);
  if(items.length===1){check(!strict,"UNPAIRED_PORT",link);links.push({id:link,status:"pending",ends:items});continue;}
  const [a,b]=items,[dx,dy]=directions[a.facing];
  check(a.object!==b.object&&b.facing===opposite[a.facing]&&a.at[0]+dx===b.at[0]&&a.at[1]+dy===b.at[1],"INCOMPATIBLE_PORT",link);
  permitted.add(key(...a.at)+"|"+key(...b.at));permitted.add(key(...b.at)+"|"+key(...a.at));
  links.push({id:link,status:"connected",ends:items});
 }
 function canStep(x,y,nx,ny){
  if(Math.abs(x-nx)+Math.abs(y-ny)!==1)return false;
  const a=cells.get(key(x,y)),b=cells.get(key(nx,ny));
  return !!a&&!!b&&a.cell!=="#"&&b.cell!=="#"&&(a.object===b.object||permitted.has(key(x,y)+"|"+key(nx,ny)));
 }
 function walk(start){
  const seen=new Set([key(...start)]),q=[start];
  for(let i=0;i<q.length;i++)for(const [dx,dy] of Object.values(directions)){
   const [x,y]=q[i],nx=x+dx,ny=y+dy,k=key(nx,ny);
   if(!seen.has(k)&&canStep(x,y,nx,ny)){seen.add(k);q.push([nx,ny]);}
  }
  return seen;
 }
 for(const a of active){
  const m=a.module,s=[m.origin[0]+m.spawn[0],m.origin[1]+m.spawn[1]],seen=walk(s);
  for(const c of cells.values())if(c.object===m.id&&c.cell!=="#")check(seen.has(key(c.x,c.y)),"ISOLATED_CELL",m.id);
 }
 if(strict&&active.length){
  const a=active[0].module,seen=walk([a.origin[0]+a.spawn[0],a.origin[1]+a.spawn[1]]);
  for(const c of cells.values())if(c.cell!=="#")check(seen.has(key(c.x,c.y)),"DISCONNECTED_WORLD",c.object);
 }
 return {cells,links,canStep,walk};
}
function build(events,{strict=true}={}){
 check(Array.isArray(events)&&events.length<=1000,"EVENT_LIMIT");
 const active=new Map(),receipts=new Map(),seenEvents=new Map();
 for(const e of events){
  check(e&&e.repositoryId===REPOSITORY_ID&&e.repository===REPOSITORY&&e.base===TARGET&&e.merged===true&&Number.isSafeInteger(e.pr)&&e.pr>0&&sha(e.head)&&sha(e.merge)&&text(e.actor,100)&&/^[A-Za-z0-9][A-Za-z0-9-]*(?:\[bot\])?$/.test(e.actor)&&typeof e.mergedAt==="string"&&!Number.isNaN(Date.parse(e.mergedAt))&&Array.isArray(e.changes)&&e.changes.length>0&&e.changes.length<=16,"ACCEPTED_PR_REQUIRED");
  const eventKey=e.repositoryId+":"+e.pr;
  if(seenEvents.has(eventKey)){check(equal(seenEvents.get(eventKey),e),"EVENT_ID_CONFLICT",eventKey);continue;}
  seenEvents.set(eventKey,clone(e));
  const pending=new Map(active),newReceipts=[],paths=new Set();
  for(const c of e.changes){
   check(c&&typeof c.path==="string"&&sha(c.blob)&&!paths.has(c.path),"CHANGE_SCHEMA");
   paths.add(c.path);moduleCheck(c.module,c.path);
   const m=c.module,old=pending.get(m.id),receiptId=eventKey+":"+m.id;
   check(old?m.revision===old.module.revision+1&&m.previous===old.blob:m.revision===1&&m.previous===null,"STALE_OR_DUPLICATE",m.id);
   check(!old||c.blob!==old.blob,"UNCHANGED_BLOB",m.id);
   const receipt={id:receiptId,object:m.id,revision:m.revision,previousReceipt:old?.receiptId??null,authorAccount:e.actor,aiAssisted:m.source.aiAssisted,pr:e.pr,prUrl:"https://github.com/"+REPOSITORY+"/pull/"+e.pr,head:e.head,merge:e.merge,blob:c.blob,mergedAt:e.mergedAt,change:m.change,source:m.source.kind,rights:m.source.rights};
   pending.set(m.id,{module:clone(m),blob:c.blob,receiptId});
   newReceipts.push(receipt);
  }
  geometry([...pending.values()],false); // validate the whole candidate atomically
  active.clear();for(const [k,v] of pending)active.set(k,v);
  for(const r of newReceipts)receipts.set(r.id,r);
 }
 const objects=[...active.values()].sort((a,b)=>a.module.id.localeCompare(b.module.id));
 const g=geometry(objects,strict);
 return {world:WORLD,frame:"local-grid-1m",objects,links:g.links,receipts:[...receipts.values()],stats:{objects:objects.length,receipts:receipts.size,accounts:new Set([...receipts.values()].map(r=>r.authorAccount)).size,acceptedPRs:seenEvents.size,walkable:[...g.cells.values()].filter(c=>c.cell!=="#").length}};
}
module.exports={WORLD,TARGET,REPOSITORY,REPOSITORY_ID,build,geometry,canonical};
