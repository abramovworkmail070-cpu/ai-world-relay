// Only run with this project's trusted game files.
const {readFileSync}=require("node:fs");
const html=readFileSync(__dirname+"/first-signal.html","utf8");
const script=html.split("<script>")[1].split("</script>")[0];
const core=new Function(script.split("// UI")[0]+";return {seed,record,readSave,can,bearing}")();
const {seed,record,readSave,can,bearing}=core;
let checks=0;
function ok(v){if(!v)throw Error("Check "+(checks+1));checks++}
function reject(f){let denied=false;try{f()}catch{denied=true}ok(denied)}
function path(a,b,s){for(let i=a;i<=b;i+=.05)if(!can(i,2.5,s))return false;return true}
ok(path(2.5,10.6,0));
ok(!can(6,1.5,0)&&!can(7,3.2,0));
ok(bearing(10.6,2.5,0,0).ok);
ok(path(10.6,15.6,1));
ok(!path(15.6,26,1));
ok(path(15.6,26,2));
ok(!can(20,3.6,2));
ok(bearing(26,2.5,0,2).ok);
ok(!bearing(26,2.5,0,3).ok);
ok(bearing(26,2.5,-1.9,3).ok);
const a=record(seed,"Север"),b=record(readSave(JSON.stringify(a)),"星");
ok(readSave(JSON.stringify(b)).drafts.length===2);
ok(seed.drafts.length===0&&a.drafts.length===1);
reject(()=>record(b,"C"));
reject(()=>record(seed,"<script>"));
reject(()=>readSave(JSON.stringify(b).replace("repair","destroy")));
reject(()=>readSave(JSON.stringify(a).replace("unstable","stable")));
reject(()=>readSave(JSON.stringify({...a,approved:true})));
reject(()=>readSave(JSON.stringify({...a,drafts:b.drafts.slice(1)})));
reject(()=>readSave(JSON.stringify(seed)));
const old=readFileSync(__dirname+"/../relay-offline.html","utf8");

const boot=html=>{let nodes={shared:[]},doc={getElementById:id=>nodes[id]??={hidden:html.includes('id="'+id+'" hidden'),textContent:id==="anchor"?html.split('id="anchor">')[1].split('</script>')[0]:"",getContext:()=>({fillRect(){}}),focus(){},buttons:[],replaceChildren(){this.buttons=[]},append(b){this.buttons.push(b)}},createElement:()=>({})};for(const id of ["continuation","action","tick","other","toTask","alias","scene","lesson","packet","timeline","extend"])doc.getElementById(id);let body=html.split("<script>")[1].split("</script>")[0];new Function("document","navigator","fetch","require","process","localStorage","tools","load","store",body)(doc,{share:async v=>nodes.shared.push(v.text)});return nodes};

for(const snap of [a,b]){
 const ui=boot(old);
 ui.packet.value=JSON.stringify(snap);ui.restore.onclick();
 ok(ui.timeline.textContent.includes(snap.drafts.at(-1).alias));
}
console.log(checks+" checks passed");

function start(){
 let nodes={},frames=[],draws=0;
 const gl=new Proxy({getShaderParameter:()=>true,getProgramParameter:()=>true,drawArrays:()=>draws++},{get:(o,k)=>o[k]||(()=>{})});
 const doc={getElementById:k=>nodes[k]??={style:{},getContext:()=>gl,showModal(){this.open=true},close(){this.open=false}}};
 const sim=new Function("document","window","requestAnimationFrame","innerWidth","innerHeight","devicePixelRatio",script+";return {move:(u,q,r)=>{x=u;z=q;yaw=r},phase:()=>s}")(
 doc,{},fn=>frames.push(fn),390,844,1);
 frames.shift()(16);ok(draws===1);
 return {nodes:new Proxy(nodes,{get:(o,k)=>doc.getElementById(k)}),...sim}
}
const one=start();one.nodes.go.onclick();
for(let u of [10.6,15.6,26]){one.move(u,2.5,0);one.nodes.use.onclick()}
one.nodes.alias.value="Север";one.nodes.finish.onclick();ok(one.phase()===3);
const two=start();two.nodes.load.onclick();two.nodes.paste.value=one.nodes.save.value;
two.nodes.review.onclick();ok(two.phase()===0);
two.nodes.take.onclick();ok(two.phase()===3);
two.move(26,2.5,-1.9);two.nodes.use.onclick();two.nodes.alias.value="星";two.nodes.finish.onclick();
ok(two.phase()===4&&readSave(two.nodes.save.value).drafts[1].alias==="星");
console.log(checks+" total including simulated UI");