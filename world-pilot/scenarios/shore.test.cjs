"use strict";
const html=require("node:fs").readFileSync(__dirname+"/beacon-01.html","utf8");
const {inspect}=require("./guard.cjs");
const nodes={};
const doc={getElementById:id=>nodes[id]??={getContext:()=>({fillRect(){}}),replaceChildren(){},append(){}},createElement:()=>({})};
const go=new Function("document",html.split("<script>")[1].split("</script>")[0]+";return go")(doc);
function assert(ok){if(!ok)throw Error("handoff regression")}
const {review}=require("./shore-guard.cjs");
const base=require("./shore-adaptation.json");
assert(inspect(base).status==="needs-independent-review");
for(const choice of ["truth","flash"]){
 nodes.restart.onclick();
 assert(nodes.shore.hidden);
 ["store","mirror","moon"].forEach(go);
 assert(!nodes.shore.hidden);
 nodes[choice].onclick();
 const p=JSON.parse(nodes.task.value.slice(nodes.task.value.indexOf("{")));
 assert(review(p,choice).status==="revise");
 Object.assign(p,{participants:[{alias:"tester",kind:"human",role:"writer"}],sources:["fixture"],test:"fixture",contribution:"fixture"});
 assert(review(p,choice).status==="needs-independent-review");
 assert(review(p,choice==="truth"?"flash":"truth").status==="revise");
 for(const change of [x=>x.shore.memory.pop(),x=>x.shore.memory[0].lesson="changed",x=>x.beacon.charge=0,x=>x.shore.tunnelC=0,x=>x.shore.credits=[],x=>x.shore.heatLockedTurns=2,x=>x.shore.extra=true]){
 const copy=JSON.parse(JSON.stringify(p));
 change(copy.parent);
 assert(review(copy,choice).errors.includes("history-mismatch"));
 }
}
nodes.restart.onclick();
assert(nodes.shore.hidden&&nodes.task.value==="");
console.log("Shore OK");
