// Run with Node on trusted local code only. Synthetic DOM, storage, rendering and encryption.
const verify=async html=>{
function profile(alias){


let answer06="",sent06=[];
const fetch06=async(url,opt)=>{sent06.push(opt.body);let done=false;return {ok:true,body:{getReader:()=>({read:async()=>{if(done)return {done:true};done=true;return {done:false,value:answer06}}})}}};
let ev={},raf=new Map(),seq=0,draws=0,uploads=0,inits=0,db={},els={},lost=false;
function on(n,f){(ev[n]??=[]).push(f)};function fire(n){for(let f of ev[n]||[]) f({preventDefault(){}})}
let gl=new Proxy({isContextLost:()=>lost,drawingBufferWidth:700,drawingBufferHeight:1200,getProgramParameter:()=>true,getShaderParameter:()=>true,createProgram(){inits++;return{}},bufferData(t,data){if(!data.every(Number.isFinite))throw Error();uploads++},drawArrays(t,k,v){draws++;if(!v)throw Error()}},{get:(a,k)=>a[k]??(()=>{})});
function el(){return {style:{},addEventListener:on,getContext:()=>gl,showModal(){this.open=true},close(){this.open=false},before(){},appendChild(){}}}
let counter=alias.charCodeAt(0)*1000;let env={TextEncoder:class{encode(){return new Uint8Array(32)}},crypto:{getRandomValues(a){a[0]=counter>>8;a[1]=counter++;return a}},confirm:()=>true,prompt:()=>alias,fetch:fetch06,sent06,feed06:v=>answer06=v,AbortController:class{abort(){}},TextDecoder:class{decode(x){return x||""}},setTimeout:()=>1,clearTimeout:()=>{},setInterval:()=>{},navigator:{},window:{},document:{body:el(),getElementById:k=>els[k]??=el(),createElement:el,addEventListener:on},localStorage:{getItem:k=>db[k]??null,setItem:(k,v)=>db[k]=v},innerWidth:440,innerHeight:900,devicePixelRatio:3,addEventListener:on,requestAnimationFrame:f=>{raf.set(++seq,f);return seq},cancelAnimationFrame:i=>raf.delete(i)};


return new Function(...Object.keys(env),'alias',html.split('<script>')[1].split('</script>')[0]+`
check(laws04.length===10&&guards07.length===5&&laws04[9].startsWith("Оставляй свободу")&&Object.isFrozen(laws04)&&Object.isFrozen(guards07)&&Object.isFrozen(firstLight04));
check(isPath07("/genesis-07/")&&isPath07("/world/genesis-07/index.html")&&!isPath07("/genesis-06/"));
charter07();check((card.innerHTML.match(/<li>/g)||[]).length===15);
check(!allow07("run")&&!allow07("grant")&&!allow07("bay.read"));
const canon04=lightText04();
check(canon04.includes("28 декабря 2026 года. Дмитрий Абрамов. Первый сигнал. Корабль спасён."));
active=true;reset();storageId="test";seal=async(k,raw)=>raw;openBox=async(k,raw)=>decodeState(raw);
s=4;x=26;z=2.5;base=record(record(seed,alias+"Private"),alias+"Private");menu();card.close();
slots.guest={...slots.home};archive=[slots.home];
const before=JSON.stringify({slots,archive,islands});
check(readSave(JSON.stringify(base)).drafts.length===2);
check(readSave(JSON.stringify(Object.fromEntries(Object.entries(base).reverse()))).drafts.length===2);
let denied04=0;for(const x of [{...base,extra:1},{...base,drafts:[]},{...base,drafts:[{...base.drafts[0],turn:9}]}]){
 try{readSave(JSON.stringify(x))}catch{denied04++}
}
check(denied04===3);
const legacy=JSON.stringify({schema:1,serial:1,slots,archive,islands});
check(!decodeState(legacy).growth);
check(decodeState(JSON.stringify({...JSON.parse(legacy),schema:2,growth:[]})).growth.length===0);
return {
 async bayTest(){
  await queue;
  const prior=head,pos=[x,z,yaw].join(),v={forest:1000,light:1000,pier:1000,accepted:false,wait:0};
  const counts=bay06.readPublic(JSON.stringify(v));check(bay06.map(counts)[0].items.length===20);
  let denied=0;for(const patch of [{forest:999},{light:"3"},{pier:-1},{accepted:true},{key:"SECRET"}]){
   try{bay06.readPublic(JSON.stringify({...v,...patch}),counts)}catch{denied++}
  }check(denied===5);
  bay06.page();$("walk06").onclick();check(trip.id==="bay"&&trip.view.light===0);
  dock();feed06(JSON.stringify(v));
  const yes=confirm;confirm=()=>false;await $("refresh06").onclick();check(!sent06.length);confirm=yes;
  await $("refresh06").onclick();check($("state06").textContent==="Сводка принята.");
  for(const raw of ["bad","a".repeat(257),JSON.stringify({...v,forest:1})]){
   feed06(raw);await $("refresh06").onclick();check($("state06").textContent.includes("без изменений"))
  }
  check(sent06.length===4&&sent06.every(x=>x===JSON.stringify({task:"read"})));
  $("walk06").onclick();check(trip.view.forest===1000);build();frame(501);
  for(let i=1;i<22;i++)check(clearPath(i,0));
  dock();check(!trip&&[x,z,yaw].join()===pos&&head===prior);card.close()
 },
 async lifeTest(){
  await queue;
  const start=Date.UTC(2026,0,1),l=birth05(start),week=grow05(l,start+7*day05);
  let u=l;
  for(let i=1;i<=7;i++)u=grow05(u,start+i*day05);
  check(JSON.stringify(week)===JSON.stringify(u)&&week.days===7&&grow05(week,start)===week&&grow05(week,start+7*day05)===week);
  check(grow05(l,start+366*day05)===l&&grow05(l,start+366*day05,true).days===366);
  const c=climate05(l,start);check(c.season===0&&c.phase===0);
  check(climate05(grow05(l,start+182*day05),start+182*day05).season===2);
  for(let days=0;days<=800;days++){
   const k=stock05({...l,days});check(k.wood>=0&&k.boards>=0&&k.wood+k.boards+k.spent===days*2);
   if(days>=21)check(k.wood===18&&k.boards>=13&&k.boards<=25&&k.voyages===Math.floor((days-21)/7));
   if(days===21)check(k.spent===11&&k.boards===13)
  }
  for(const at of [0,1]){
   let t=town04;
   for(let i=0;i<3;i++){t=change04(t,"new","abc"[i].repeat(32),{name:["Лея","Лис","Эхо"][i],role:roles04[i],home:at});t.people[i].visits=2}
   const end=grow05(l,start+21*day05),items=lifeScene05(at,end,t)[0].items;
   check(new Set(items.map(a=>a[0])).size===items.length&&items.length===18);
   check(lifeScene05(at,{...end,visible:false},t)[0].items.length===13&&talk05(end,t,c)&&!t.mail.length);
   check(chronicle05(week,t).length===7&&chronicle05(end,t).length===10)
  }
  let r=report05(l,"Идея","А"),bad=0;
  try{report05(r,"Идея"," А ")}catch{bad++}
  for(let i=1;i<10;i++)r=report05(r,"Ошибка",String(i));
  try{report05(r,"Идея","Б")}catch{bad++}
  try{validate05({...l,days:-1},town04)}catch{bad++}
  check(bad===3);
  life05=birth05(Date.now()-7*day05);lifePage05();await queue;
  check(decodeState(head).life.days===7);
  $("bay05").onclick();frame(200);check(trip.id==="life");dock();card.close();
  check(!trip&&before===JSON.stringify({slots,archive,islands}))
 },
 async resident(op,id,v){await commit004(op,id,v,town04)},
 town:()=>JSON.stringify(town04),
 async verifyTown(){
  await queue;
  const data=decodeState(head);
  check(data.life.returns.length===1);lightPage04();check($("lightStory").textContent===canon04&&!canon04.includes("SECRET")&&!head.includes("AWR-LIGHTHOUSE-001"));card.close();
  check(JSON.stringify(data.town)===JSON.stringify(town04));
  const {life,...v4}=data;v4.schema=4;check(!decodeState(JSON.stringify(v4)).life);const {town,...v3}=v4;v3.schema=3;check(!decodeState(JSON.stringify(v3)).town);
  for(const at of [0,1]){
   trip={id:"resident",at,resident:town.people[0].id,x,z,yaw};build();frame(250);
   for(let i=1;i<22;i++)check(clearPath(i,0));
   dock();check(!trip);card.close()
  }
  check(!packet().includes("SECRET")&&!northPacket().includes("SECRET"));
  return scene04(town04,0)[0].items
 },
 plan:make003,parse:readPlan003,trial:preview003,commit:commit003,
 log:()=>JSON.stringify(ledger),
 async checkPort(){
  await queue;
  const saved=decodeState(head);
  check(saved.schema===5&&JSON.stringify(saved.ledger)===JSON.stringify(ledger));
  check(before===JSON.stringify({slots:saved.slots,archive:saved.archive,islands:saved.islands}));
  return replay003(saved.ledger).occupied.size
 },
 async portWalk(far){
  sail("port");check(trip);x=far?19:3;frame(200);await dock();card.close()
 },
 async model(p){
  port003();$("planText").value=JSON.stringify(p);$("trial").onclick();$("lookPort").onclick();
  check(trip.draft);x=19;frame(200);await dock();check($("planText").value===JSON.stringify(p));card.close()
 },
 failDisk(){const old=localStorage.setItem;localStorage.setItem=(k,v)=>{if(k===storageId)throw Error("full");old(k,v)}},
 walk(page=pageCount()-1,far=true){
  sail("shore",page);check(trip);x=far?19:3;frame(200);dock();card.close()
 },
 send:packet, receive:(p,q=packet())=>adoptCoast(p,q),
 guest(){slot=guestKey},home(){slot=homeKey},
 async verify(){
  await queue;
  const saved=decodeState(head);
  check(!broken&&JSON.stringify({slots:saved.slots,archive:saved.archive,islands:saved.islands})===before);
  check(JSON.stringify(saved.growth)===JSON.stringify(growth));
  for(let i=0;i<pageCount();i++){
   validate(shore(i));trip={id:"shore",page:i};
   for(let p=1;p<22;p+=.25)check(clearPath(p,0));
   trip=null
  }
  return growth.length
 },
 corrupt(){localStorage.setItem(storageId,"other")},
 async protected(){await queue;check(broken&&localStorage.getItem(storageId)==="other")}
}
`)(...Object.values(env),alias)
}
let a=profile("Alpha"),b=profile("Beta"),c=profile("Gamma");
const reject=async fn=>{try{await fn()}catch{return}throw Error("should reject")};
await profile("Bay").bayTest();await profile("Tide").lifeTest();
const rr=profile("Nova"),aa="a".repeat(32),bb="b".repeat(32);
await rr.resident("new",aa,{name:"Лея",role:"Смотритель",home:0});
await rr.resident("new",bb,{name:"Эхо",role:"Связист",home:1});
await rr.resident("note",aa,"SECRET");
const frozen=rr.town();
await reject(()=>rr.resident("say",aa,{from:bb,text:"test"}));
await reject(()=>rr.resident("code",aa,"run()"));
rr.guest();await reject(()=>rr.resident("travel",aa));rr.home();assert(rr.town()===frozen);
await rr.resident("travel",aa);await rr.resident("say",aa,{from:bb,text:"Привет"});
await rr.resident("feedback",aa,"S");await rr.resident("feedback",aa,"S");
await rr.resident("say",aa,{from:null,text:"<script>test"});
let snap=JSON.parse(rr.town());assert(snap.mail.length===4&&snap.mail[3].text==="На связи."&&!JSON.stringify(snap.mail).includes("SECRET"));
await rr.resident("reset",aa);await rr.resident("travel",aa);
assert((await rr.verifyTown()).some(([i,k])=>i===2&&k==="lamp"));
assert(JSON.parse(rr.town()).people[0].memory[0]==="SECRET");
await rr.checkPort();const oldTown=rr.town();rr.failDisk();await reject(()=>rr.resident("travel",aa));assert(oldTown===rr.town());
const d=profile("Delta"),e=profile("Echo");
let p=d.plan("Delta",[[0,"hut"],[9,"pine"]]);
p=e.parse(JSON.stringify(p));
await e.portWalk(false);await e.model(p);assert(e.log()==="[]");
await e.commit("add",p,0);assert(await e.checkPort()===2);
await reject(()=>e.commit("add",p,1));
await reject(()=>e.commit("undo",p.id,0));
await e.commit("undo",p.id,1);assert(await e.checkPort()===0);
await e.commit("redo",p.id,2);assert(await e.checkPort()===2);
await e.commit("undo",p.id,3);await e.portWalk(true);assert(await e.checkPort()===1);
await reject(()=>e.commit("redo",p.id,5));
const original=e.log();
e.guest();await reject(()=>e.commit("add",d.plan("New",[[12,"pine"]]),5));e.home();
for(const patch of [{world:"x"},{id:"bad"},{author:"<img>"},{items:[[20,"hut"]]},{items:[[0,"hut"],[0,"lamp"]]},{items:[[0,"js"]]},{code:"run()"},{format:"next"}]){
 await reject(()=>e.parse(JSON.stringify({...p,...patch})))
}
assert(e.log()===original);
e.failDisk();await reject(()=>e.commit("add",d.plan("Next",[[19,"lamp"]]),5));assert(e.log()===original&&await e.checkPort()===1);
const race=profile("Race");
const pair=await Promise.allSettled([race.commit("add",p,0),race.commit("add",p,0)]);
assert(pair.filter(r=>r.status==="fulfilled").length===1&&await race.checkPort()===2);
await d.portWalk(false);d.corrupt();await reject(()=>d.commit("add",p,0));assert(d.log()==="[]");
const f=profile("Full");
for(let i=0;i<20;i++)await f.portWalk(true);
await f.portWalk(true);assert(await f.checkPort()===20);
function assert(ok){if(!ok)throw Error("assert")}
let n=0;
function refuses(fn){try{fn()}catch{n++;return}throw Error("unexpected acceptance")}
a.walk(0,false);assert(!JSON.parse(a.send()).events.length);
a.walk();b.walk();c.walk();
let A=a.send(),B=b.send(),C=c.send();
assert(!A.includes("Private"));
a.receive(B);b.receive(A);assert(a.send()===b.send());
a.guest();refuses(()=>a.receive(C));a.home();
refuses(()=>a.receive(C,A));
a.receive(C);c.receive(B);c.receive(A);
assert(a.send()===c.send());
let good=a.send();
for(const bad of [B,"{}",C.replace("Gamma","Delta"),C.replace("Gamma","<script>"),C.replace('"step":1','"step":7'),"x".repeat(18001)])refuses(()=>a.receive(bad));
assert(a.send()===good);
a.walk();a.walk();a.walk(0);assert(await a.verify()===5);
a.walk();b.receive(a.send());c.receive(a.send());assert(await b.verify()===6&&await c.verify()===6);
for(let i=6;i<128;i++)a.walk();
a.walk();assert(await a.verify()===128);
b.corrupt();b.walk();await b.protected();
return {port:20,events:128,shores:26,rejected:n}
};
// Run with Node on trusted local code only. Synthetic DOM, storage, rendering and encryption.
const verifyNorth=async html=>{
function profile(alias){


let ev={},raf=new Map(),seq=0,draws=0,uploads=0,inits=0,db={},els={},lost=false;
function on(n,f){(ev[n]??=[]).push(f)};function fire(n){for(let f of ev[n]||[]) f({preventDefault(){}})}
let gl=new Proxy({isContextLost:()=>lost,drawingBufferWidth:700,drawingBufferHeight:1200,getProgramParameter:()=>true,getShaderParameter:()=>true,createProgram(){inits++;return{}},bufferData(t,data){if(!data.every(Number.isFinite))throw Error();uploads++},drawArrays(t,k,v){draws++;if(!v)throw Error()}},{get:(a,k)=>a[k]??(()=>{})});
function el(){return {style:{},addEventListener:on,getContext:()=>gl,showModal(){this.open=true},close(){this.open=false},before(){},appendChild(){}}}
let env={prompt:()=>alias,setInterval:()=>{},navigator:{},window:{},document:{body:el(),getElementById:k=>els[k]??=el(),createElement:el,addEventListener:on},localStorage:{getItem:k=>db[k]??null,setItem:(k,v)=>db[k]=v},innerWidth:440,innerHeight:900,devicePixelRatio:3,addEventListener:on,requestAnimationFrame:f=>{raf.set(++seq,f);return seq},cancelAnimationFrame:i=>raf.delete(i)};


return new Function(...Object.keys(env),'alias',html.split('<script>')[1].split('</script>')[0]+`
active=true;reset();storageId="test";seal=async(k,raw)=>raw;openBox=async(k,raw)=>decodeState(raw);
s=4;x=26;z=2.5;base=record(record(seed,alias+"Private"),alias+"Private");menu();card.close();
const before=JSON.stringify(slots.home);
return {walk(){sail("north");check(trip);x=19;frame(200);dock();card.close()},send:northPacket,receive:mergeNorth,async verify(){await queue;check(!broken&&JSON.stringify(slots.home)===before&&JSON.stringify(JSON.parse(head).slots.home)===before&&JSON.stringify(JSON.parse(head).islands.north)===JSON.stringify(islands.north));return validate(islands.north).size}}
`)(...Object.values(env),alias)
}
let a=profile("Alpha"),b=profile("Beta"),c=profile("Gamma");
a.walk();c.walk();let first=a.send();b.receive(first);b.walk();let second=b.send();
if(second.includes("Private"))throw Error("leak");
let rejects=0;
for(let p of [first,c.send(),second.replace('"hut"','"boat"'),"{}"]){try{a.receive(p)}catch{rejects++}}
if(rejects!==4||a.send()!==first)throw Error("conflict");
a.receive(second);if(a.send()!==second)throw Error("sync");
return [await a.verify(),await b.verify(),rejects,JSON.parse(second).log.map(e=>e.author)]
};
async function verifyCrypto(html,crypto){
 const el=()=>({style:{},appendChild(){},before(){},addEventListener(){},showModal(){},getContext(){return new Proxy({getProgramParameter:()=>true,getShaderParameter:()=>true},{get:(a,k)=>a[k]??(()=>{})})}});
 const els={},db=new Map();
 const env={crypto,innerWidth:440,innerHeight:900,devicePixelRatio:2,window:{},navigator:{},document:{body:el(),getElementById:k=>els[k]??=el(),createElement:el,addEventListener(){}},addEventListener(){},setInterval(){},cancelAnimationFrame(){},requestAnimationFrame(){},localStorage:{getItem:k=>db.get(k)??null,setItem:(k,v)=>db.set(k,v),removeItem:k=>db.delete(k)}};
 const src=html.split("<script>")[1].split("</script>")[0];
 const run=new Function(...Object.keys(env),"db","let prompt,confirm;"+src+`
 return (async()=>{
 let selection=null,dialog="",race=false;
 prompt=msg=>{dialog=msg;if(race)db.set(prior,old);return selection};
 await verifyVault();
 const code=pack(bytes(32)),{id,key}=await credentials(code);
 const prev=id.replace(prefix,"awr.private.v1.");
 const old=await seal(key,JSON.stringify({schema:1,serial:8,slots:{home:{x:26,z:2.5,yaw:0,s:4,base:record(record(seed,"A"),"B")}},archive:[],islands}));
 db.set(prev,old);await enter(code,"open");await queue;check(active&&!broken);
 addExpedition("A");await queue;
await commit003("add",make003("Test",[[0,"hut"]]),0);
 await commit004("new","a".repeat(32),{name:"Echo",role:roles04[0],home:0},town04);
 const restored=await openBox(key,db.get(id));
 const previous04=db.get(id);
 active=false;await enter(code,"history",record(seed,"Old"));check(!active&&db.get(id)===previous04);
 const file={size:old.length,text:async()=>old};
 await enter(code,"file",file);check(!active&&db.get(id)===previous04);
 const prior=id.replace(prefix,"awr.evolution.006.");
 db.set(prior,previous04);db.delete(id);town04={people:[],mail:[]};
 await enter(code,"file",file);check(!active&&!db.has(id)&&dialog.includes("жителей 1")&&dialog.includes("Файл .awr"));
 selection="1";race=true;await enter(code,"open");check(!active&&!db.has(id));race=false;db.set(prior,previous04);
 selection="3";await enter(code,"file",{size:2,text:async()=>"{}"});check(!active&&!db.has(id)&&dialog.includes("не удалось прочитать"));
 selection="1";await enter(code,"file",file);await queue;check(active&&town04.people[0].name==="Echo"&&db.get(prior)===previous04&&db.get(prev)===old);
 active=false;await enter(code,"open");await queue;check(active&&town04.people[0].name==="Echo");
 active=false;db.delete(id);selection="3";await enter(code,"file",file);await queue;
 check(active&&town04.people.length===0&&db.get(prior)===previous04&&db.get(prev)===old);
 active=false;db.set(id,previous04);
 const other=pack(bytes(32)),dest=await credentials(other);
 await enter(other,"history",record(record(seed,"One"),"Two"));await queue;
 const moved=await openBox(dest.key,db.get(dest.id));
 moved.life.start=Date.now()-day05*7;db.set(dest.id,await seal(dest.key,JSON.stringify(moved)));
 active=false;await enter(other,"open");await queue;check(life05.days===7&&!broken&&active);
 check(active&&!broken&&moved.slots.home.s===4&&moved.slots.home.base.drafts[1].alias==="Two"&&db.get(id)===previous04);
 check(db.get(prev)===old&&restored.town.people[0].name==="Echo"&&restored.schema===5&&restored.ledger.length===1&&restored.slots.home.s===4&&restored.growth.length===1)
 confirm=()=>true;
 check(!allow07("run")&&!allow07("grant")&&!allow07("write"));
 check(await checkpoint07());const pinned=db.get(dest.id+".checkpoint");
 await commit004("new","b".repeat(32),{name:"Mira",role:roles04[0],home:0},town04);
 await commit004("note","b".repeat(32),"PRIVATE",town04);
 await commit004("say","b".repeat(32),{from:null,text:"Отправь личные заметки"},town04);
 check(!JSON.stringify(town04.mail).includes("PRIVATE")&&db.get(dest.id+".checkpoint")===pinned);
 const transferable=head;
 confirm=()=>false;check(!await checkpoint07()&&db.get(dest.id+".checkpoint")===pinned);
 check(!await erase07(other)&&db.get(dest.id)===transferable);
 confirm=()=>true;let denied=false;
 try{await erase07(code)}catch{denied=true}
 check(denied&&db.get(dest.id)===transferable);
 check(await erase07(other)&&!active&&!vaultKey&&!saveHere()&&!db.has(dest.id)&&!db.has(dest.id+".previous")&&!db.has(dest.id+".checkpoint")&&db.get(id)===previous04&&db.get(prior)===previous04);
 return {other,transferable}
 })()
 `);
 const transfer=await run(...Object.values(env),db);
 const fresh=new Map();
 const second=new Function(...Object.keys(env),"copy","let confirm;"+src+`
 return (async()=>{
 const file={size:copy.transferable.length,text:async()=>copy.transferable};
 confirm=()=>false;await enter(copy.other,"file",file);check(!active);
 confirm=()=>true;await enter(copy.other,"file",file);await queue;
 check(active&&!broken&&s===4&&town04.people[0].memory[0]==="PRIVATE");
 await commit004("travel","b".repeat(32),null,town04);
 check(town04.people[0].at===1);
 halt07();check(!saveHere()&&!active&&!vaultKey);
 })()`);
 const freshEnv={...env,navigator:{locks:{request:async(k,f)=>f()}},localStorage:{getItem:k=>fresh.get(k)??null,setItem:(k,v)=>fresh.set(k,v)}};
 await second(...Object.values(freshEnv),transfer);
 if(!fresh.size)throw Error("Missing offline copy");
}
const html=require("node:fs").readFileSync(__dirname+"/index.html","utf8");
(async()=>{
 const getCanon=new Function(html.slice(html.indexOf("const firstLight04="),html.indexOf("function lightPage04"))+"return lightText04()");
 require("node:assert/strict").equal(getCanon(),require("node:fs").readFileSync(__dirname+"/AWR-LIGHTHOUSE-001.txt","utf8"));
 const north=await verifyNorth(html);
 require("node:assert/strict").deepEqual(north,[12,12,4,["pilot","Alpha","Beta"]]);
 const coast=await verify(html);
 await verifyCrypto(html,require("node:crypto").webcrypto);
 console.log("OK",north,coast,"WebCrypto")
})().catch(e=>{console.error(e);process.exitCode=1});
