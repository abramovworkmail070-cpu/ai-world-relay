/*
AI World Relay | experimental island workers | Dmitry Abramov / ChatGPT assisted
Node 20+, no external packages. Start in a fresh writable folder with this script
and first-signal.html from the same branch. Run only your trusted local script.
Only exchange *.json, never player saves, executable code or credentials.

node islands.cjs test
node islands.cjs propose north A
node islands.cjs accept north.1.A.proposal.json
Copy north.1.json to worker B. B runs:
node islands.cjs propose north B
Return north.2.B.proposal.json to the reviewer in the original folder:
node islands.cjs accept north.2.B.proposal.json
node islands.cjs build north

Open archipelago.html locally. After the second shift, dismiss the story and
choose the island from the menu. E, the action button or menu returns you.
Use an isolated browser profile for testing. Builds never overwrite files.
For a new build, copy accepted revisions into a fresh folder. Include every
island name in build. Keep all revisions in Git. One reviewer serializes accepts.
Parallel workers can make different islands independently. If a parent changed,
regenerate against the current files. No trust in author labels, no public merge,
network daemon, multiplayer or deployment. Test uses mock WebGL and storage.
*/
'use strict';
// A computer produces one independent proposal per island. No player data.
function check(ok){if(!ok)throw Error('Invalid or stale island proposal')}
function validate(log){
 check(Array.isArray(log)&&log.length<=5);
 const used=new Set();
 for(const [i,e] of log.entries()){
  check(e&&Object.keys(e).sort().join()==='author,id,items,rev'&&e.rev===i+1);
  check(typeof e.id==='string'&&/^[a-z][a-z0-9-]{0,23}$/.test(e.id)&&e.id===log[0].id);
  check(typeof e.author==='string'&&/^[a-zA-Z0-9_-]{1,24}$/.test(e.author));
  check(Array.isArray(e.items)&&e.items.length===4);
  for(const item of e.items){
   check(Array.isArray(item)&&item.length===2);
   const [cell,kind]=item;
   check(Number.isInteger(cell)&&cell>=0&&cell<20&&!used.has(cell)&&['pine','lamp','hut'].includes(kind));
   used.add(cell)
  }
 }
 return used
}
function propose(log,id,author){
 const used=validate(log),items=[];
 check(log.length<5);
 let n=1;
 for(const c of id+'/'+author+'/'+log.length)n=(Math.imul(n,31)+c.charCodeAt(0))>>>0;
 const rand=limit=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n%limit};
 const free=Array.from({length:20},(_,i)=>i).filter(i=>!used.has(i));
 for(const kind of ['hut','pine','lamp','pine'])items.push([free.splice(rand(free.length),1)[0],kind]);
 const event={id,author,rev:log.length+1,items};
 validate([...log,event]);
 return {parent:log,event}
}
function accept(log,p){
 validate(log);
 check(JSON.stringify(p.parent)===JSON.stringify(log));
 const next=[...log,p.event];validate(next);return next
}
function scene(){
 let trip=null;
 function sail(id){
  if(trip||s!==4||!Object.hasOwn(islands,id)||!saveHere())return;
  trip={id,x,z,yaw};x=2;z=0;yaw=0;reset();build();card.close()
 }
 function dock(){
  if(!trip)return;
  ({x,z,yaw}=trip);trip=null;reset();build();card.close()
 }
 function clearPath(a,b){
  return a>.36&&a<22.64&&Math.abs(b)<5.6&&islands[trip.id].every(e=>e.items.every(([cell])=>
   Math.abs(a-(2.5+2*(cell%10)))>1.02||Math.abs(b-(cell<10?-3:3))>1.02))
 }
 function coast(){
  const ice=0x63acbe,snow=0xd6f4ff,wood=0x90503c,light=0xffc258;
  box(11.5,-1.3,0,23,2.4,12,ice);box(11.5,-.1,0,23,.2,12,snow);
  for(let i=0;i<32;i++){
   let a=i*Math.PI/16;
   box(11+Math.cos(a)*32,1,Math.sin(a)*31,6,8+i%7,6,0x446580);
   box(11+Math.cos(a)*32,5+i%7*.5,Math.sin(a)*31,6,.3,6,snow)
  }
  for(let i=0;i<3;i++)box(29,4+i,-2+2*i,.28,.28,.28,light,true);
  for(const e of islands[trip.id])for(const [cell,k] of e.items){
   const a=2.5+2*(cell%10),b=cell<10?-3:3;
   if(k==='hut'){
    box(a,.85,b,1.58,1.7,1.58,wood);
    for(let i=0;i<4;i++)box(a,1.72+i*.15,b,1.83,.16,1.85-i*.42,snow);
    box(a,1,b-Math.sign(b)*.8,.72,.52,.06,light,true)
   }else if(k==='pine'){
    box(a,.56,b,.25,1.12,.25,wood);
    for(let i=0;i<4;i++){
     let w=1.38-i*.31;
     box(a,1+i*.42,b,w,.5,w,0x226463);box(a,1.26+i*.42,b,w,.09,w,snow)
    }
   }else{
    box(a,.88,b,.13,1.76,.13,0x274258);box(a,1.85,b,.42,.46,.42,light,true)
   }
  }
 }
}
function compile(html,islands){
 check(Object.keys(islands).length>0&&Object.keys(islands).length<=24);
 for(const [id,log] of Object.entries(islands)){validate(log);check(log.length&&id===log[0].id)}
 function change(a,b){check(html.split(a).length===2);html=html.replace(a,()=>b)}
 change('function build(){','const islands='+JSON.stringify(islands)+';\n'+scene.toString().slice(scene.toString().indexOf('{')+1,-1)+'\nfunction build(){');
 change(' for(let i=0;i<220;i++){',' if(trip)coast();else{\n for(let i=0;i<220;i++){');
 change(' gl.bufferData(', ' }\n gl.bufferData(');
 change('function saveHere(){','function saveHere(){if(trip)return true;');
 change('if(can(u,z,s))x=u;if(can(x,q,s))z=q;', 'if(trip?clearPath(u,z):can(u,z,s))x=u;if(trip?clearPath(x,q):can(x,q,s))z=q;');
 change('const {delta,dist,ok}=bearing(x,z,yaw,s);',`if(trip){
 $("sector").textContent="ЭКСПЕДИЦИЯ / "+trip.id;
 $("goal").textContent="Остров · версия "+islands[trip.id].length;
 $("nav").textContent="Дом ждёт у маяка";
 $("use").disabled=false;$("use").className="hot";$("use").textContent="К маяку";
 }else{const {delta,dist,ok}=bearing(x,z,yaw,s);`);
 change(' retryView.hidden=gl.drawingBufferWidth',' } retryView.hidden=gl.drawingBufferWidth');
 change('function act(){','function act(){if(trip){dock();return}');
 change('function menu(){','function menu(){if(trip){dock();return}');
 change('$("go").onclick=()=>card.close();',`if(s===4)for(const id of Object.keys(islands).sort()){
 const b=document.createElement("button");b.textContent="На остров · "+id;b.onclick=()=>sail(id);$("warn").before(b)}
 $("go").onclick=()=>card.close();`);
 return html
}
function test(html){
 const a=accept([],propose([],'north','node-a')),p=propose(a,'north','node-b'),b=accept(a,p);
 check(JSON.stringify(p)===JSON.stringify(propose(a,'north','node-b')));
 function reject(fn){let bad=false;try{fn()}catch{bad=true}check(bad)}
 reject(()=>accept(b,p));reject(()=>accept(a,propose(accept([],propose([],'north','other')),'north','node-b')));
 let q=JSON.parse(JSON.stringify(p));q.event.items[0]=a[0].items[0];reject(()=>accept(a,q));
 reject(()=>propose([],'<script>','x'));
 const game=compile(html,{north:b});
 let ev={},raf=new Map(),seq=0,draws=0,uploads=0,inits=0,db={},els={},lost=false;
function on(n,f){(ev[n]??=[]).push(f)};function fire(n){for(let f of ev[n]||[]) f({preventDefault(){}})}
let gl=new Proxy({isContextLost:()=>lost,drawingBufferWidth:700,drawingBufferHeight:1200,getProgramParameter:()=>true,getShaderParameter:()=>true,createProgram(){inits++;return{}},bufferData(t,data){if(!data.every(Number.isFinite))throw Error();uploads++},drawArrays(t,k,v){draws++;if(!v)throw Error()}},{get:(a,k)=>a[k]??(()=>{})});
function el(){return {style:{},addEventListener:on,getContext:()=>gl,showModal(){this.open=true},close(){this.open=false},before(){},appendChild(){}}}
let env={db,window:{},document:{body:el(),getElementById:k=>els[k]??=el(),createElement:el,addEventListener:on},localStorage:{getItem:k=>db[k]??null,setItem:(k,v)=>db[k]=v},innerWidth:440,innerHeight:900,devicePixelRatio:3,addEventListener:on,requestAnimationFrame:f=>{raf.set(++seq,f);return seq},cancelAnimationFrame:i=>raf.delete(i)};
let simulate=new Function(...Object.keys(env),game.split('<script>')[1].split('</script>')[0]+';return ()=>{base=record(record(seed,"test"),"test");s=4;x=26;z=2.5;yaw=-1.85;build();card.close();saveHere();let before=JSON.stringify(db);sail("north");if(!trip||!clearPath(5,0))throw Error();return ()=>{dock();saveHere();if(x!==26||yaw!==-1.85||before!==JSON.stringify(db))throw Error()}}')(...Object.values(env));let back=simulate();function tick(){if(raf.size!==1)throw Error();let [i,f]=[...raf][0];raf.delete(i);f(100)}tick();lost=true;fire('webglcontextlost');if(raf.size)throw Error();lost=false;fire('webglcontextrestored');fire('pageshow');tick();env.document.hidden=true;fire('visibilitychange');env.document.hidden=false;fire('visibilitychange');fire('resize');tick();back();tick();check(inits===2&&uploads===5&&draws===4&&raf.size===1);return "OK"
}
function main(args,fs,html){
 const [cmd,id,author]=args;
 if(cmd==='test')return test(html);
 const read=f=>{check(fs.statSync(f).size<65536);return JSON.parse(fs.readFileSync(f,'utf8'))};
 const loadLog=name=>{
  check(typeof name==='string'&&/^[a-z][a-z0-9-]{0,23}$/.test(name));
  const log=[];
  for(let i=1;i<=5;i++){
   const path=name+'.'+i+'.json';
   if(!fs.existsSync(path))continue;
   const event=read(path);
   check(event.id===name&&i===log.length+1);log.push(event);validate(log)
  }
  return log
 };
 const write=(path,data)=>{fs.writeFileSync(path,data,{flag:'wx'});return path};
 if(cmd==='propose'){
  const p=propose(loadLog(id),id,author);
  return write(id+'.'+p.event.rev+'.'+author+'.proposal.json',JSON.stringify(p,null,2))
 }
 if(cmd==='accept'){
  const p=read(id),name=p.event.id;
  const next=accept(loadLog(name),p);
  return write(name+'.'+next.length+'.json',JSON.stringify(p.event,null,2))
 }
 if(cmd==='build'){
  const names=[...new Set(args.slice(1))].sort();
  const data=Object.fromEntries(names.map(name=>[name,loadLog(name)]));
  return write('archipelago.html',compile(html,data))
 }
 throw Error('Use test | propose island author | accept file | build island ...')
}
if(require.main===module){
 const fs=require('node:fs');
 console.log(main(process.argv.slice(2),fs,fs.readFileSync(__dirname+'/first-signal.html','utf8')))
}
