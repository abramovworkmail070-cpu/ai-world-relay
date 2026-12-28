function test(page,worker){
let m={},count=0;new Function("require","module",worker)({},m);
const cache=new Map(),storage={get length(){return cache.size},key:i=>[...cache.keys()][i],getItem:k=>cache.get(k)??null,setItem:(k,v)=>cache.set(k,v)};let files=[],nodes={},listeners={},timers=0,now=Date.UTC(2026,11,28),document={documentElement:{outerHTML:'<html><head></head></html>'},hidden:false,getElementById:id=>nodes[id]??={value:"",style:{},setAttribute(){},appendChild(b){this.child=b},getContext:()=>null},createElement:()=>({}),addEventListener:(k,v)=>listeners[k]=v};
let view=new Function("globalThis","files","document","Date","performance","setInterval","clearInterval",page.split("<script>")[1].split("</script>")[0]+";saveFile=(name,data)=>files.push({name,data});return {course,books,analysisOf,clean,decode,snapshot,getBook:()=>book,bulletin,tune,isSlow:()=>slow,harbor,town,guard,quality,frontier,rows,cycle,sector,verify,bestOf,getN:()=>n}")({Date,localStorage:storage},files,document,{UTC:Date.UTC,now:()=>now},{now:()=>now},()=>++timers,()=>--timers);
function ok(x){if(!x)throw Error('check '+(count+1));count++}
function deny(fn){try{fn()}catch{ok(true);return}ok(false)}
ok(nodes.guide.textContent.includes("13.1"));nodes.test.onclick();ok(nodes.tested.textContent.startsWith("Проверены"));ok(!timers);deny(()=>m.exports.main([],now));deny(()=>m.exports.main(['--volunteer','AWR-001','5'],now));
document.getElementById('code').value='!';nodes.go.onclick();ok(!timers);
nodes.code.value='AWR-001';nodes.go.onclick();ok(timers===1&&view.getN()===4);
ok(nodes.route.textContent==="Мира-5 → Эос-49");ok(nodes.all.hidden&&nodes.go.hidden&&!nodes.more.open);
ok(!files.length&&!nodes.keep.hidden);ok(!nodes.grow.hidden);ok(nodes.grow.textContent==="Развить мир");nodes.grow.onclick();ok(nodes.delta.textContent.includes("Ретранслятор"));ok(view.town("AWR-001",4,1).stock[2]===23);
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
nodes.code.value="AWR-004";nodes.go.onclick();for(let j=0;j<4;j++)nodes.grow.onclick();nodes.pass.onclick();nodes.capsule.onclick();ok(files.at(-1).data.startsWith('<!doctype html><html><head><meta name="relay-data"'));let msg=nodes.outgoing.value.split("AWR-RELAY\n").at(-1);ok(nodes.outgoing.value.includes('https://livecodes.io/'));const full=nodes.outgoing.value;ok(decodeURIComponent(files.at(-1).data.split('content="')[1].split('"')[0])===msg);ok(JSON.parse(msg).format==="relay-1");nodes.stop.onclick();nodes.incoming.value=full;nodes.parseRelay.onclick();ok(!nodes.visit.hidden);nodes.visit.onclick();const saved=JSON.stringify([...cache]);nodes.grow.onclick();ok(JSON.stringify([...cache])===saved);ok(nodes.delta.textContent.includes('5/12'));nodes.launch3.onclick();ok(nodes.frame3.srcdoc.includes('webgl')&&!nodes.stage.hidden);nodes.return3.onclick();ok(nodes.stage.hidden);nodes.stop.onclick();nodes.incoming.value='{}';nodes.parseRelay.onclick();ok(nodes.visit.hidden);return count
}
const fs=require('node:fs');const page=fs.readFileSync(__dirname+'/international.html','utf8');const worker="\"use strict\";\nconst rules=Object.freeze({\"version\":\"13.1\",\"hours\":6,\"width\":32,\"sectors\":[\"Север\",\"Восток\",\"Юг\",\"Запад\"],\"format\":\"awr-route-1\",\"home\":\"AWR-001\",\"threshold\":3,\"windowSec\":60,\"cooldown\":[10,30,60],\"quietSec\":300});\nObject.freeze(rules.sectors);\nconst epoch=Date.UTC(2026,11,27),period=rules.hours*3600000;\nfunction cycle(time){return Math.max(0,Math.floor((time-epoch)/period))}\nfunction check(ok){if(!ok)throw Error(\"Проверь код, цикл и номер сектора.\")}\nfunction seedOf(code,n){\n check(typeof code===\"string\"&&/^[A-Z0-9-]{3,24}$/.test(code)&&Number.isSafeInteger(n)&&n>=0&&n<=100000000);\n let x=n+1;for(const c of code)x=Math.imul(x^c.charCodeAt(0),16777619)>>>0;\n return ()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296}\n}\nfunction systemAt(code,n){\n const rand=seedOf(code,n),pick=a=>a[Math.floor(rand()*a.length)];\n const water=Math.floor(rand()*101),energy=Math.floor(rand()*101),signal=Math.floor(rand()*101);\n const name=pick([\"Лира\",\"Селена\",\"Эхо\",\"Астра\",\"Альта\",\"Мира\",\"Эос\",\"Ирис\"])+\"-\"+(n+1);\n const needs=[[\"построить ледосборник\",water],[\"развернуть солнечные паруса\",energy],[\"поставить ретранслятор\",signal]];\n const goal=needs.sort((a,b)=>a[1]-b[1])[0][0];\n return {name,water,energy,signal,goal}\n}\nfunction sector(code,n,k){\n check(Number.isInteger(k)&&k>=0&&k<rules.sectors.length);\n const current=systemAt(code,n);let best=null;\n for(let i=0;i<rules.width;i++){\n const id=1+k*rules.width+i,site=systemAt(code,n+id);\n const score=site.water*(101-current.water)+site.energy*(101-current.energy)+site.signal*(101-current.signal)-id*10;\n if(!best||score>best.score)best={id,score,name:site.name}\n }\n return {format:rules.format,code,cycle:n,sector:k,...best}\n}\nfunction verify(raw,code,n){\n if(typeof raw!==\"string\"||raw.length>1024)throw Error(\"Нужен короткий отчёт JSON.\");\n const data=JSON.parse(raw);\n if(!data||data.code!==code||data.cycle!==n)throw Error(\"Другой мир или цикл.\");\n const expected=sector(code,n,data.sector);\n if(raw.trim()!==JSON.stringify(expected))throw Error(\"Неверный отчёт. Нужна исходная строка.\");\n return Object.freeze(expected)\n}\nfunction bestOf(rows){return [...rows].sort((a,b)=>b.score-a.score||a.id-b.id)[0]}\nfunction frontier(world,t){\n const start=Math.max(0,t-11);\n let power=0,ice=0,radio=0;\n for(let j=start;j<=t;j++){\n  const site=systemAt(world,j);\n  power+=site.energy;ice+=site.water;radio+=site.signal\n }\n const stations=Math.floor(t/12);\n return {stations,arrays:Math.floor(power/150),reservoirs:Math.floor(ice/150),relays:Math.floor(radio/150)}\n}\n\nfunction town(world,t,steps){\n check(Number.isInteger(steps)&&steps>=0&&steps<=12);\n const site=systemAt(world,t),stock=[site.water,site.energy,site.signal],buildings=[];\n for(let i=0;i<steps;i++){\n  const k=stock.indexOf(Math.min(...stock));\n  stock[k]+=18;buildings.push({kind:k,name:[\"Ледосборник\",\"Солнечные паруса\",\"Ретранслятор\"][k]})\n }\n return {stock,buildings}\n}\n\nfunction harbor(world,t,count){\n const v=town(world,t,count),last=v.buildings[count-1],kind=last?.kind;\n const next=count<12?town(world,t,count+1).buildings[count].kind:null;\n const boats=Math.floor(count/4),names=[\"Искра\",\"Север\",\"Заря\"];\n const effect=last?last.name+\" · \"+[\"Вода\",\"Энергия\",\"Связь\"][kind]+\" \"+(v.stock[kind]-18)+\" → \"+v.stock[kind]:\"\";\n const task=next===null?\"\":[\"Построить ледосборник\",\"Развернуть паруса\",\"Поставить ретранслятор\"][next];\n const action=last?[\"Запаса воды хватит ещё одной семье.\",\"В доме у причала зажёгся свет.\",\"Ещё одна семья услышала маяк.\"][kind]:\"Каждая постройка готовит дом для одной семьи.\";\n const story=count===12?\"«Заря» у причала. Все 12 семей дома. На маяке снова горит свет для тех, кто ещё в пути.\":(count>0&&count%4===0?\"«\"+names[boats-1]+\"» в бухте! Четыре семьи сошли на берег. \":action+\" \")+ \"До прибытия «\"+[\"Искры\",\"Севера\",\"Зари\"][boats]+\"» осталось подготовить \"+(4-count%4)+[\" дома.\",\" дома.\",\" дома.\",\" дом.\"][count%4];\n return {...v,boats,home:boats*4,story,effect,task}\n}\n\nfunction main(args,now){\n if(args.length!==3||args[0]!==\"--volunteer\"||!/^(0|[1-9][0-9]*)$/.test(args[2])||Number(args[2])>=rules.sectors.length)throw Error(\"node volunteer.cjs --volunteer \"+rules.home+\" 0\");\n return JSON.stringify(sector(args[1],cycle(now),Number(args[2])))\n}\nif(require.main===module){\n try{console.log(main(process.argv.slice(2),Date.now()))}\n catch(e){console.error(e.message);process.exitCode=1}\n}\nmodule.exports={cycle,systemAt,sector,verify,bestOf,main}\n";console.log(test(page,worker));new Function(fs.readFileSync(__dirname+'/signal-intl.html','utf8').split('<script>')[1].split('</script>')[0]);