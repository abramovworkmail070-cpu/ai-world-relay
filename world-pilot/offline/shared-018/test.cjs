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
testShared(require('fs').readFileSync(__dirname+'/shared.html','utf8')).then(console.log);