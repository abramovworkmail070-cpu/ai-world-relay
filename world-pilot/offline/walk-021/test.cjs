function testWalk(page){
 const src=page.slice(page.indexOf('function startWalk(){'),page.indexOf('el("tour21").onclick=startWalk'));
 let frame,drawn=0,nodes={},gl=new Proxy({bufferData:(t,v)=>{if(!v.length||!v.every(Number.isFinite))throw Error('geometry');drawn++}}, {get:(obj,key)=>obj[key]||(()=>true)});
 const el=k=>nodes[k]??={style:{},clientWidth:390,clientHeight:780,getContext:()=>gl,focus(){}};
 let scene={steps:0,t:0,log:[]},walk=new Function("el","locale","rules","sharedScene","town","seedOf","devicePixelRatio","requestAnimationFrame","cancelAnimationFrame",'const document={hidden:false};'+src.replace("el('walk').focus();raf=requestAnimationFrame(frame)","el('walk').focus();raf=requestAnimationFrame(frame);return {free,lots:()=>lots,pos:()=>[x,z],set:(a,b,c)=>{x=a;z=b;yaw=c}}")+';return startWalk()')(el,{get:()=>'ru',tr:v=>v},{home:'AWR-001'},scene,(w,t,n)=>({buildings:Array(n).fill({kind:1,name:'Solar'})}),()=>()=>.2,2,f=>{frame=f},()=>{});
 frame(20);walk.set(-10,-3.3,0);
 scene.steps=1;scene.log=[[1,'ai','abcdef0123456789']];frame(40);
 if(walk.pos()[1]!==0||walk.free(-10,-3.3))throw Error('collision');
 walk.set(-10,0,-Math.PI/2);frame(60);if(!el('sign21').textContent.includes('AI abcdef'))throw Error('credit');
 scene.steps=12;frame(80);for(let i=-12;i<=12;i++)if(!walk.free(i,0))throw Error('road');
 if(walk.lots().filter(l=>l.b).length!==12||drawn!==3)throw Error('sync');
 if(globalThis.awrWalk.view().plots.length!==12||!globalThis.awrWalk.move(.2,.2))throw Error("agent");el('map21').onclick();if(globalThis.awrWalk)throw Error("stop");return 'walk PASS'
}
async function testShared(page){
let rows=[],clients=[];
function start(id){
 const nodes={},el=k=>nodes[k]??={value:'',style:{},hidden:false},doc={hidden:false,getElementById:el,addEventListener(){}};
 let poll;
 const fetch=async (url,args)=>{let {expected,device}=JSON.parse(args.body),status='read';
 if(expected!==null){if(expected!==rows.length)status='changed';else{rows.unshift([expected+1,'human',device]);status='built'}}
 return {ok:true,json:async()=>({recent:rows.slice(0,12),revision:rows.length,mine:rows.filter(r=>r[2]===device).length,protocol:'shore18',you:device,status})}};
 const script=page.slice(page.lastIndexOf("function sharedShore(){"),page.lastIndexOf("if(globalThis.fetch&&"));
 new Function('document','el','fetch','locale','localStorage','rules','draw','redraw','town','setInterval','clearInterval','setTimeout','clearTimeout','AbortController','crypto','let sharedScene=null,code="";'+script+';sharedShore()')(doc,el,fetch,{get:()=> 'ru',tr:x=>x},{getItem:()=>id},{home:'AWR-001'},()=>{},()=>{},()=>({buildings:Array(12).fill({kind:1})}),fn=>poll=fn,()=>{},()=>{},()=>{},class {},{randomUUID:()=>id});
 return {el,poll:()=>poll()}
}
let a=start('a'.repeat(36)),b=start('b'.repeat(36));
const done=async()=>{for(let i=0;i<8;i++)await Promise.resolve()};
a.el('enter18').onclick();b.el('enter18').onclick();await done();
a.el('build18').onclick();b.el('build18').onclick();await done();
if(rows.length!==1||!b.el('notice18').textContent.includes('первым'))throw Error('conflict');
for(let i=1;i<13;i++){b.el('build18').onclick();await done()}
await a.poll();if(!a.el('district').textContent.includes("2 · 1/12")||!a.el('log18').textContent.includes('bbbbbb'))throw Error('sync');
return a.el('district').textContent
}
const page=require('fs').readFileSync(__dirname+'/shared.html','utf8');console.log(testWalk(page));testShared(page).then(console.log)