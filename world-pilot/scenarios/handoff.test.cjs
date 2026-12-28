"use strict";
const html=require("node:fs").readFileSync(__dirname+"/beacon-01.html","utf8");
const {inspect}=require("./guard.cjs");
const nodes={};
const doc={getElementById:id=>nodes[id]??={getContext:()=>({fillRect(){}}),replaceChildren(){},append(){}},createElement:()=>({})};
const go=new Function("document",html.split("<script>")[1].split("</script>")[0]+";return go")(doc);
function assert(ok){if(!ok)throw Error("handoff regression")}
for(const way of ["mirror","return"])for(const end of ["heat","light","moon"]){
 nodes.restart.onclick();
 assert(nodes.handoff.hidden&&nodes.task.value==="");
 go("store");go(way);go(end);
 const p=JSON.parse(nodes.task.value.slice(nodes.task.value.indexOf("{")));
 assert(!nodes.handoff.hidden&&JSON.stringify(p.parent)===JSON.stringify(JSON.parse(nodes.log.value)));
 assert(inspect(p).status==="revise");
 Object.assign(p,{participants:[{alias:"tester",kind:"human",role:"writer"}],sources:["fixture"],test:"fixture",contribution:"fixture"});
 if(way==="return"&&end==="moon"){assert(inspect(p).errors.includes("impossible-route"));continue}
 assert(inspect(p).status==="needs-independent-review");
 for(const key of ["observation","next"]){
 const copy=JSON.parse(JSON.stringify(p));
 copy.parent[key]="changed";
 assert(inspect(copy).errors.includes("context-mismatch"));
 }
}
console.log("Beacon handoff OK");
