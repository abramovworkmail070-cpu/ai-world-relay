function test(page,worker){
let m={},count=0;new Function("require","module",worker)({},m);
const cache=new Map(),storage={get length(){return cache.size},key:i=>[...cache.keys()][i],getItem:k=>cache.get(k)??null,setItem:(k,v)=>cache.set(k,v)};let files=[],nodes={},listeners={},timers=0,now=Date.UTC(2026,11,28),document={hidden:false,getElementById:id=>nodes[id]??={value:"",style:{},setAttribute(){},appendChild(b){this.child=b},getContext:()=>null},createElement:()=>({}),addEventListener:(k,v)=>listeners[k]=v};
let view=new Function("globalThis","files","document","Date","performance","setInterval","clearInterval",page.split("<script>")[1].split("</script>")[0]+";saveFile=(name,data)=>files.push({name,data});return {course,books,analysisOf,clean,decode,snapshot,getBook:()=>book,bulletin,tune,isSlow:()=>slow,harbor,town,guard,quality,frontier,rows,cycle,sector,verify,bestOf,getN:()=>n}")({Date,localStorage:storage},files,document,{UTC:Date.UTC,now:()=>now},{now:()=>now},()=>++timers,()=>--timers);
function ok(x){if(!x)throw Error('check '+(count+1));count++}
function deny(fn){try{fn()}catch{ok(true);return}ok(false)}
ok(nodes.guide.textContent.includes("13.0"));nodes.test.onclick();ok(nodes.tested.textContent.startsWith("Проверены"));ok(!timers);deny(()=>m.exports.main([],now));deny(()=>m.exports.main(['--volunteer','AWR-001','5'],now));
document.getElementById('code').value='!';nodes.go.onclick();ok(!timers);
nodes.code.value='AWR-001';nodes.go.onclick();ok(timers===1&&view.getN()===4);
ok(nodes.route.textContent==="Мира-5 → Эос-49");ok(nodes.all.hidden&&nodes.go.hidden&&!nodes.more.open);
ok(!files.length&&!nodes.keep.hidden);ok(!nodes.grow.hidden);nodes.grow.onclick();ok(nodes.delta.textContent.includes("Ретранслятор"));ok(view.town("AWR-001",4,1).stock[2]===23);
ok(nodes.delta.textContent.includes("5 → 23"));ok(nodes.hint.textContent.includes("услышала"));
 for(let i=2;i<=12;i++){
 nodes.grow.onclick();const v=view.harbor("AWR-001",4,i);
 ok(v.home===4*Math.floor(i/4)&&v.boats===v.home/4);
 ok(nodes.hint.textContent===v.story&&nodes.delta.textContent.includes(i+"/12"));
 }
 ok(nodes.mission.textContent==="Все семьи дома"&&nodes.fill.style.width==="100%");
 for(let i=0;i<3;i++)nodes.grow.onclick();
 ok(nodes.grow.hidden&&nodes.delta.textContent.includes("12/12"));deny(()=>view.town("AWR-001",4,13));
 nodes.keep.onclick();ok(files[0].data.includes("Ретранслятор"));ok(files.length===1&&files[0].name.endsWith('.txt')&&files[0].data.includes("Мира-5 → Эос-49"));ok(view.rows.size===4);ok(!nodes.extra.hidden);ok([...page.matchAll(/el\("(\w+)"\)/g)].every(m=>page.includes('id="'+m[1]+'"')));
view.rows.clear();
for(let k=0;k<4;k++){
 const raw=m.exports.main(["--volunteer","AWR-001",String(k)],now);
 ok(raw===JSON.stringify(view.sector("AWR-001",4,k)));
 nodes.packet.value=raw;nodes.verify.onclick();nodes.verify.onclick();ok(view.rows.size===k+1);
 deny(()=>view.verify(raw,"OTHER",4));deny(()=>view.verify(raw,"AWR-001",5));deny(()=>view.verify(raw.replace('"score":','"score":9'),"AWR-001",4))
}
let b=view.bestOf(view.rows.values());nodes.all.onclick();ok(nodes.all.hidden);ok(nodes.delta.textContent.includes("12/12"));ok(nodes.packet.value===JSON.stringify(b));
document.hidden=true;listeners.visibilitychange();ok(!timers);now+=21600000*10000;document.hidden=false;listeners.visibilitychange();ok(!nodes.all.hidden);ok(view.getN()===10004&&!view.rows.size&&timers===1);
nodes.stop.onclick();ok(!nodes.go.hidden&&nodes.grow.hidden);nodes.keep.onclick();ok(files.length===1&&nodes.keep.hidden&&!nodes.route.textContent&&!nodes.saved.textContent&&!nodes.packet.value);ok(!timers&&!view.rows.size);listeners.visibilitychange();ok(!timers);
ok(nodes.graphics.textContent.includes("текстовом"));
ok(view.quality(400,3,2,8,"auto").size===600);
ok(view.quality(900,3,8,8,"high").size===1800);
let paints=0;const grad={addColorStop(){}};
nodes.sky.getContext=()=>new Proxy({createLinearGradient:()=>grad,createRadialGradient:()=>grad,fillRect:()=>paints++},{get:(obj,k)=>obj[k]||(()=>{})});
nodes.go.onclick();nodes.all.onclick();let before=nodes.packet.value,stats=nodes.frontier.textContent;
nodes.grow.onclick();ok(nodes.delta.textContent.includes("1/12"));nodes.quality.value="low";nodes.quality.onchange();ok(paints>0&&nodes.graphics.textContent.includes("Экономный"));
nodes.quality.value="high";nodes.quality.onchange();ok(nodes.frontier.textContent===stats&&nodes.packet.value===before);
ok(view.frontier("AWR-001",12).stations===1&&view.frontier("AWR-001",11).stations===0);
ok(view.frontier("AWR-001",1000000).stations===83333);
nodes.stop.onclick();ok(!timers);
nodes.go.onclick();view.rows.clear();
const input=raw=>{nodes.packet.value=raw;nodes.verify.onclick()};
const status=()=>view.guard.status(now/1000);
const valid=JSON.stringify(view.sector("AWR-001",view.getN(),0));
input(" ");ok(status().denied===0);
input("bad");input(valid);ok(view.rows.size===1&&!status().wait);
now+=61000;
for(const wait of [10,30,60,60]){
 for(let i=0;i<3;i++)input("x".repeat(1025));
 ok(status().wait===wait);const n=status().denied;
 for(let j=0;j<20;j++)input(valid);
 ok(status().denied===n&&view.rows.size===1);
 now+=wait*1000;input(valid);ok(!status().wait&&nodes.note.textContent.includes("учтён"))
}
now+=301000;for(let i=0;i<3;i++)input("{}");ok(status().wait===10);
nodes.all.onclick();ok(view.rows.size===4&&status().wait===10);
nodes.stop.onclick();ok(!timers);ok(files.length===1);ok(!nodes.delta.textContent&&nodes.meter.hidden);
now=Date.UTC(2026,11,28);view.books.clear();nodes.go.onclick();
ok(nodes.delta.textContent.includes("12/12"));
const snap=view.snapshot(),x=JSON.parse(snap),book=view.getBook(),score=()=>view.analysisOf(book.records,book.choices).score;
ok(score().count===12);nodes.transfer.value=snap;nodes.inspect.onclick();ok(nodes.accept.hidden);
const alt=[...x.records[0].slice(0,3),[["ai.other",100]]];
nodes.transfer.value=JSON.stringify({...x,records:[alt,[4,1,1,[]],null]});nodes.inspect.onclick();
ok(!nodes.accept.hidden&&score().count===12);nodes.accept.onclick();ok(score().count===11&&!nodes.review.hidden);
ok(nodes.options.child.textContent.includes("Компромисс"));nodes.options.child.onclick();ok(score().count===11);nodes.options.child.onclick();ok(score().count===12&&score().people.get("ai.other").lifetime===50);
const prior=book.isolated;cache.set(book.prefix+"r.bad","junk");nodes.rescan.onclick();ok(book.isolated===prior+1&&score().count===12);
nodes.stop.onclick();view.books.clear();nodes.go.onclick();ok(nodes.review.hidden&&nodes.delta.textContent.includes("12/12"));
nodes.stop.onclick();nodes.code.value="AWR-002";nodes.go.onclick();ok(!view.getBook().records.size);
nodes.nick.value="dima";nodes.partner.value="luna";nodes.portion.value="40";nodes.grow.onclick();ok(nodes.totals.textContent.includes("60 / 60")&&nodes.totals.textContent.includes("40 / 40"));
for(let i=0;i<4;i++){nodes.transfer.value="bad";nodes.inspect.onclick()}
ok(nodes.summary.textContent.includes("Пауза"));storage.setItem=()=>{throw Error()};nodes.grow.onclick();ok(nodes.delta.textContent.includes("2/12")&&nodes.memory.textContent.includes("неполное"));
deny(()=>view.bulletin('{"format":"awr-public-1","version":"12.0","exec":"yes"}'));
ok(view.bulletin('{"format":"awr-public-1","version":"12.0"}')==="12.0");
view.tune(80);ok(view.isSlow());for(let i=0;i<5;i++)view.tune(10);ok(!view.isSlow());
nodes.link.onclick();ok(nodes.net.textContent.includes("автономный"));nodes.stop.onclick();ok(!timers);
nodes.turn.onclick();ok(!nodes.graphics.textContent.includes("текстовом")&&nodes.safe.textContent.includes("49"));
for(let i=0;i<200;i++){const {best,rocks,clear}=view.course("AWR-001",i);ok(clear>0&&clear<49&&best.path.every(([x,z])=>rocks.every(([a,b])=>Math.hypot(x-a,z-b)>=1.07)))}
return count
}
async function netTest(page){
const nodes={},doc={getElementById:id=>nodes[id]??={value:"",style:{},setAttribute(){},appendChild(){},getContext:()=>null},createElement:()=>({}),addEventListener(){}};
let now=0,calls=0;
function assert(ok){if(!ok)throw Error("network check")}
class Controller{abort(){}}
class Decoder{decode(s){return s||""}}
const request=async(url,opt)=>{
 calls++;assert(url==="https://test.invalid/awr-public.json"&&opt.credentials==="omit"&&opt.redirect==="error"&&opt.referrerPolicy==="no-referrer");
 if(calls===1)throw Error("offline");
 let done=false;
 return {ok:true,headers:{get:()=>"application/json"},body:{getReader:()=>({read:async()=>{if(done)return {done};done=true;return {value:'{"format":"awr-public-1","version":"13.0"}'}}})}}
};
const probe=new Function("document","globalThis","fetch","performance","AbortController","TextDecoder","setTimeout","clearTimeout","setInterval","clearInterval",page.split("<script>")[1].split("</script>")[0]+";return probe")(doc,{Date,location:{protocol:"https:",origin:"https://test.invalid"},AbortController:Controller},request,{now:()=>now},Controller,Decoder,()=>1,()=>{},()=>1,()=>{});
nodes.code.value="AWR-001";nodes.go.onclick();await probe();assert(!calls);nodes.link.onclick();await probe();assert(calls===1);nodes.grow.onclick();assert(nodes.delta.textContent.includes("1/12"));now=31000;await probe();assert(calls===2&&nodes.net.textContent.includes("совпадает"));nodes.stop.onclick();now+=700000;await probe();assert(calls===2);return true
}
const a=require("./build.cjs");for(const html of [a.page,a.online]) console.log("PASS",test(html,a.worker));netTest(a.online).then(ok=>console.log("Reconnect",ok))
