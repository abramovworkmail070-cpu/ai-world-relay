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
 now+=86400000;a.tick();n.nick.value="p"+i;n.grow.onclick();n.pass.onclick();n.capsule.onclick();
 let x=a.get();world??=x.world;ok(x.world===world&&x.records.length===i+1&&JSON.stringify(x.records.slice(0,i))===JSON.stringify(last)&&x.records[i][3][0][0]==="hu.p"+i,"history "+i+JSON.stringify(x));last=x.records;
 html=a.files[0].data;ok((html.split("</head>")[0].match(/<meta name="relay-data" content="[^"]+">/g)||[]).length===1,"metadata");
 let b=boot(page);b.n.file23.files=[{size:html.length,text:async()=>html}];await b.n.file23.onchange();ok(b.pending()?.steps===i+1,"data");
 let c=boot(page);c.n.incoming.value=n.outgoing.value;c.n.parseRelay.onclick();ok(c.pending()?.steps===i+1,"paste");
 let d=boot(page);d.n.file23.files=[{size:500,text:async()=>a.files[1].data}];await d.n.file23.onchange();ok(d.pending()?.steps===i+1,"json");d.n.incoming.value="invalid";d.n.parseRelay.onclick();ok(!d.pending(),"reject")
}
let end=boot(html);end.n.visit.onclick();end.n.grow.onclick();ok(end.get().records.length===12&&end.n.grow.hidden,"cap");ok(!writes&&!net,"isolation");return {moves:last.length,writes,net}
}
testRelay(require('fs').readFileSync(__dirname+'/relay.html','utf8')).then(console.log).catch(e=>{console.error(e);process.exitCode=1});