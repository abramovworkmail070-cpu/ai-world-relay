async function testRelay(page){
let now=Date.UTC(2026,11,28),writes=0,net=0;
function ok(x,msg){if(!x)throw Error(msg)}
function boot(html){
 const files=[],nodes={},match=html.split("</head>")[0].match(/<meta name="relay-data" content="([^"]+)">/);
 const document={documentElement:{outerHTML:html.replace(/^<!doctype html>/i,'')},hidden:false,querySelector:q=>q.includes('relay-data')&&match?{content:match[1]}:null,getElementById:id=>nodes[id]??={value:"",style:{},setAttribute(){},appendChild(b){this.child=b},getContext:()=>null},createElement:()=>({}),addEventListener(){}};
 const state=new Function("globalThis","files","document","Date","performance","setInterval","clearInterval","localStorage",html.split("<script>")[1].split("</script>")[0]+";saveFile=(name,data)=>files.push({name,data});return {get:()=>JSON.parse(pack()),pending:()=>invitation,tick}")({Date,localStorage:{getItem(){},setItem(){writes++}},fetch(){net++;throw Error("offline")}},files,document,{UTC:Date.UTC,now:()=>now},{now:()=>now},()=>1,()=>{});
 for(const m of html.matchAll(/ id="([\w-]+)"/g))document.getElementById(m[1]);return {files,n:nodes,...state}
}
let html=page,last=[],world;
for(let i=0;i<12;i++){
 let a=boot(html),n=a.n;
 if(i){ok(a.pending()?.steps===i,"preview "+i);n.visit.onclick()}else n.go.onclick();
 now+=86400000;a.tick();n.nick.value="p"+i;n[["w26","e26","s26"][i%3]].onclick();n.grow.onclick();n.pass.onclick();n.capsule.onclick();
 let x=a.get();world??=x.world;ok(x.world===world&&x.records.length===i+1&&JSON.stringify(x.records.slice(0,i))===JSON.stringify(last)&&x.records[i][3][0][0]==="hu.p"+i,"history "+i+JSON.stringify(x));last=x.records;
 html=a.files[0].data;ok((html.split("</head>")[0].match(/<meta name="relay-data" content="[^"]+">/g)||[]).length===1,"metadata");
 let b=boot(page);b.n.file23.files=[{size:html.length,text:async()=>html}];await b.n.file23.onchange();ok(b.pending()?.steps===i+1,"data");
 let c=boot(page);c.n.incoming.value=n.outgoing.value;c.n.parseRelay.onclick();ok(c.pending()?.steps===i+1,"paste");
 let d=boot(page);d.n.file23.files=[{size:500,text:async()=>a.files[1].data}];await d.n.file23.onchange();ok(d.pending()?.steps===i+1,"json");d.n.incoming.value="invalid";d.n.parseRelay.onclick();ok(!d.pending(),"reject")
}
let end=boot(html);end.n.visit.onclick();end.n.grow.onclick();ok(end.get().records.length===12&&end.n.grow.hidden,"cap");ok(!writes&&!net,"isolation");return {moves:last.length,writes,net}
}

async function testChoices(page){
let now=Date.UTC(2026,11,28),writes=0,net=0;
function ok(x,msg){if(!x)throw Error(msg)}
function boot(html){
 const files=[],nodes={},match=html.split("</head>")[0].match(/<meta name="relay-data" content="([^"]+)">/);
 const document={documentElement:{outerHTML:html.replace(/^<!doctype html>/i,'')},hidden:false,querySelector:q=>q.includes('relay-data')&&match?{content:match[1]}:null,getElementById:id=>nodes[id]??={value:"",style:{},setAttribute(){},appendChild(b){this.child=b},getContext:()=>null},createElement:()=>({}),addEventListener(){}};
 const state=new Function("globalThis","files","document","Date","performance","setInterval","clearInterval","localStorage",html.split("<script>")[1].split("</script>")[0]+";saveFile=(name,data)=>files.push({name,data});return {town:()=>town(code,n,steps),get:()=>JSON.parse(pack()),pending:()=>invitation,tick}")({Date,localStorage:{getItem(){},setItem(){writes++}},fetch(){net++;throw Error("offline")}},files,document,{UTC:Date.UTC,now:()=>now},{now:()=>now},()=>1,()=>{});
 for(const m of html.matchAll(/ id="([\w-]+)"/g))document.getElementById(m[1]);return {files,n:nodes,...state}
}

const raw='{"format":"relay-1","world":"AWR-FIRST-RELAY","cycle":0,"records":[[0,1,20814,[["ai.chatgpt",100]]],[0,2,20814,[["ai.grok",100]]]]}';
function open(input=raw){let a=boot(page);a.n.incoming.value=input;a.n.parseRelay.onclick();ok(a.pending(),"preview");a.n.visit.onclick();return a}
let a=open(),n=a.n;
ok(JSON.stringify(a.get())===raw&&a.town().stock.join()==="78,64,83","legacy");
n.grow.onclick();ok(JSON.stringify(a.get())===raw,"need choice");
n.name26.value="Маяк-зеркало";n.mix26.value="5";n.after26.value="0";n.use26.onclick();
ok(JSON.stringify(a.get())===raw,"preview only");n.nick.value="demo";n.grow.onclick();
ok(a.town().stock.join()==="78,70,101"&&a.town().buildings[2].bonus,"combo");
n.pass.onclick();let b=boot(a.files[0].data);b.n.visit.onclick();
ok(JSON.stringify(a.get())===JSON.stringify(b.get())&&b.town().buildings[2].name==="Маяк-зеркало","restore");
const base=b.get(),proposal={format:"proposal-1",agent:"tester",base,plan:["Пристань",[12,0,6],2]};n=b.n;
for(const bad of [{...proposal,base:JSON.parse(raw)},{...proposal,agent:"bad name"},{...proposal,plan:["<script>",[12,0,6],2]},{...proposal,plan:["Pier",[8,8,8],2]},{...proposal,plan:["Pier",[12,0,6],5]},{...proposal,code:"unused"}]){
 n.answer26.value=JSON.stringify(bad);n.check26.onclick();ok(n.apply26.hidden,"invalid proposal")
}
n.answer26.value=JSON.stringify(proposal);n.check26.onclick();ok(!n.apply26.hidden&&b.get().records.length===3,"pending");n.reject26.onclick();n.apply26.onclick();ok(b.get().records.length===3,"decline");
n.answer26.value=JSON.stringify(proposal);n.check26.onclick();n.apply26.onclick();n.apply26.onclick();
ok(b.get().records.length===4&&b.get().records[3][3][0][0]==="ai.tester"&&b.town().stock.join()==="96,70,107","approved once");
ok(open(JSON.stringify(b.get())).town().stock.join()==="96,70,107","roundtrip");
for(const v of [[],[null,null,["X",[18,0,0],7]],[null,null,["X",[-1,1,18],1]]]){
 const c=boot(page);c.n.incoming.value=JSON.stringify({...base,plans:v});c.n.parseRelay.onclick();ok(!c.pending(),"schema")
}
ok(!net&&!writes,"isolation");return "choices PASS"
}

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

async function testGuest(page){
let now=Date.UTC(2026,11,28),writes=0,net=0;
function ok(x,msg){if(!x)throw Error(msg)}
function boot(html){
 const files=[],nodes={},match=html.split("</head>")[0].match(/<meta name="relay-data" content="([^"]+)">/);
 const document={body:{classList:{add(){},remove(){}}},documentElement:{outerHTML:html.replace(/^<!doctype html>/i,'')},hidden:false,querySelector:q=>q.includes('relay-data')&&match?{content:match[1]}:null,getElementById:id=>nodes[id]??={value:"",style:{},setAttribute(){},appendChild(b){this.child=b},getContext:()=>null},createElement:()=>({}),addEventListener(){}};
 const state=new Function("globalThis","files","document","Date","performance","setInterval","clearInterval","localStorage",html.split("<script>")[1].split("</script>")[0]+";saveFile=(name,data)=>files.push({name,data});return {town:()=>town(code,n,steps),get:()=>JSON.parse(pack()),pending:()=>invitation,tick}")({Date,localStorage:{getItem(){},setItem(){writes++}},fetch(){net++;throw Error("offline")}},files,document,{UTC:Date.UTC,now:()=>now},{now:()=>now},()=>1,()=>{});
 for(const m of html.matchAll(/ id="([\w-]+)"/g))document.getElementById(m[1]);return {files,n:nodes,...state}
}

const raw='{"format":"relay-1","world":"AWR-FIRST-RELAY","cycle":0,"records":[[0,1,20814,[["ai.chatgpt",100]]],[0,2,20814,[["ai.grok",100]]]]}';
function open(input=raw){let a=boot(page);a.n.incoming.value=input;a.n.parseRelay.onclick();ok(a.pending(),"preview");a.n.visit.onclick();return a}
let a=boot(page);for(let i=3;i<=4;i++){now+=1100;a.n.quick27.onclick();ok(a.get().records.length===i,"count")};a.n.send27.onclick();return a.n.outgoing.value}

function testControls(page,coarse){
 const src=page.slice(page.indexOf('function startWalk(){'),page.indexOf('el("tour21").onclick=startWalk'));
 let frame,nodes={},options,listen={},checks=0;
 const gl=new Proxy({bufferData:(t,v)=>{if(!v.length||!v.every(Number.isFinite))throw Error('geometry')}},{get:(obj,key)=>obj[key]||(()=>true)});
 const el=k=>nodes[k]??={style:{},clientWidth:390,clientHeight:780,getContext:(type,opts)=>{options=opts;return gl},focus(){},getBoundingClientRect:()=>({left:0,top:0,width:108,height:108}),setPointerCapture(){}};
 const scene={steps:0,t:0,log:[]},host={matchMedia:q=>({matches:coarse&&q.includes('pointer')})};
 const document={hidden:false,addEventListener:(k,fn)=>listen[k]=fn,removeEventListener:k=>delete listen[k]};
 const walk=new Function("el","locale","rules","sharedScene","town","seedOf","devicePixelRatio","requestAnimationFrame","cancelAnimationFrame","globalThis","document",src.replace("el('walk').focus();raf=requestAnimationFrame(frame)","el('walk').focus();raf=requestAnimationFrame(frame);return {set:(a,b,c)=>{x=a;z=b;yaw=c}}")+';return startWalk()')(el,{get:()=> 'ru',tr:v=>v},{home:'AWR-001'},scene,()=>({buildings:[]}),()=>()=>.2,3,f=>{frame=f;return 1},()=>{},host,document);
 const ok=(b,msg)=>{if(!b)throw Error(msg);checks++};
 const near=(a,b)=>Math.abs(a-b)<1e-8, ev=(id,x,y=54)=>({pointerId:id,clientX:x,clientY:y,preventDefault(){}});
 const pos=()=>host.awrWalk.view();
 frame(20);walk.set(0,0,0);
 const cv=el('vista'),pad=el('pad');
 cv.onpointerdown(ev(1,150));cv.onpointermove(ev(1,210));ok(near(pos().yaw,.42),'right swipe must rotate right');
 cv.onpointermove(ev(1,150));ok(near(pos().yaw,0),'left swipe must rotate left');
 cv.onpointerdown(ev(2,10));cv.onpointermove(ev(2,90));ok(near(pos().yaw,0),'second touch ignored');
 cv.onpointerup(ev(1,160));ok(near(pos().yaw,.07),'release flushes final input');
 cv.onpointermove(ev(1,250));ok(near(pos().yaw,.07),'no stale drag after release');
 cv.onpointerdown(ev(3,120));cv.onpointercancel(ev(3,120));cv.onpointermove(ev(3,200));ok(near(pos().yaw,.07),'cancel stops drag');
 cv.onpointerdown(ev(4,120));cv.onlostpointercapture(ev(4,120));cv.onpointermove(ev(4,200));ok(near(pos().yaw,.07),'lost capture stops drag');
 walk.set(0,0,0);pad.onpointerdown(ev(5,88));frame(40);ok(pos().z>0&&near(pos().x,0),'stick right matches camera right');
 const z=pos().z;pad.onpointerup(ev(5,88));frame(60);ok(near(pos().z,z),'release stops stick');
 pad.onpointerdown(ev(6,88));pad.onpointercancel(ev(6,88));frame(80);ok(near(pos().z,z),'cancel stops stick');
 pad.onpointerdown(ev(7,88));document.hidden=true;listen.visibilitychange();document.hidden=false;frame(100);ok(near(pos().z,z),'hidden reset');
 el('walk').onkeydown({code:'ArrowRight',preventDefault(){}});frame(120);ok(pos().yaw>0,'right key');
 el('walk').onkeyup({code:'ArrowRight'});el('walk').onkeydown({code:'ArrowLeft',preventDefault(){}});frame(140);ok(near(pos().yaw,0),'left key');
 el('walk').onkeyup({code:'ArrowLeft'});
 ok(options.antialias===!coarse,'antialias setting');
 ok(cv.width===Math.round(390*(coarse?1.25:1.6)),'pixel scale');
 el('map21').onclick();ok(!host.awrWalk&&!listen.visibilitychange,'close clears listener');
 return {coarse,checks}
}
const page=require("fs").readFileSync(__dirname+"/genesis27.1.html","utf8");
Promise.all([testRelay(page),testChoices(page),testWalk(page),testGuest(page),testControls(page,true),testControls(page,false)]).then(console.log).catch(e=>{console.error(e);process.exitCode=1});
