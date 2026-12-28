"use strict";
const {build,geometry,canonical,REPOSITORY_ID,REPOSITORY,TARGET}=require("./core.cjs");
const copy=v=>JSON.parse(JSON.stringify(v));
const A={"world":"relay-world-001","id":"thermal-hub","title":"Thermal Hub","revision":1,"previous":null,"origin":[0,0],"grid":["#######","#.....#","#.....D","#.....#","#######"],"spawn":[2,2],"ports":[{"link":"east-west-001","at":[6,2],"facing":"E"}],"source":{"kind":"original-synthetic","rights":"private-pilot-pending-license-review","aiAssisted":true},"change":"Create the first heated shelter with an east connection."},B={"world":"relay-world-001","id":"supply-room","title":"Supply Room","revision":1,"previous":null,"origin":[7,0],"grid":["######","#....#","D....#","#....#","######"],"spawn":[3,2],"ports":[{"link":"east-west-001","at":[0,2],"facing":"W"}],"source":{"kind":"original-synthetic","rights":"private-pilot-pending-license-review","aiAssisted":true},"change":"Create a separate supply room with a reciprocal west connection."};
const H=(n)=>n.toString(16).padStart(40,"0");
const event=(pr,m,blob=H(pr+100),actor="pilot-account")=>({repositoryId:REPOSITORY_ID,repository:REPOSITORY,base:TARGET,merged:true,pr,actor,head:H(pr),merge:H(pr+30),mergedAt:"2026-12-28T00:00:00Z",changes:[{path:"world-pilot/modules/"+m.id+".json",blob,module:copy(m)}]});
const e1=event(1,A),e2=event(2,B);
const tests=[];
function test(name,fn){try{fn();tests.push({name,pass:true});}catch(e){tests.push({name,pass:false,error:e.message});}}
function ok(v){if(!v)throw Error("assertion failed");}
function fails(fn,code){try{fn();}catch(e){ok(e.message.startsWith(code));return;}throw Error("expected "+code);}
test("connected independent modules",()=>{const m=build([e1,e2]);ok(m.stats.objects===2&&m.links[0].status==="connected"&&m.stats.receipts===2);});
test("walk between spaces",()=>{const m=build([e1,e2]),g=geometry(m.objects,true);ok(g.walk([2,2]).has("10,2")&&g.canStep(6,2,7,2)&&!g.canStep(6,1,7,1));});
test("missing reciprocal port fails final release",()=>fails(()=>build([e1]),"UNPAIRED_PORT"));
test("pending port allowed only in intermediate build",()=>ok(build([e1],{strict:false}).links[0].status==="pending"));
test("duplicate replay idempotent",()=>ok(canonical(build([e1,e2,e1]))===canonical(build([e1,e2]))));
test("conflicting duplicate receipt rejected",()=>{const v=copy(e1);v.actor="other";fails(()=>build([e1,e2,v]),"EVENT_ID_CONFLICT");});
test("separate PR reimport of object rejected",()=>fails(()=>build([e1,e2,event(3,A)]),"STALE_OR_DUPLICATE"));
test("valid amendment retains prior credit",()=>{const v={...copy(A),revision:2,previous:e1.changes[0].blob,change:"Improve heating room."};const m=build([e1,e2,event(3,v,H(303),"second-account")]);ok(m.stats.receipts===3&&m.stats.accounts===2&&m.receipts[2].previousReceipt===m.receipts[0].id);});
test("stale concurrent edit cannot overwrite",()=>{const a={...copy(A),revision:2,previous:e1.changes[0].blob};fails(()=>build([e1,e2,event(3,a),event(4,a)]),"STALE_OR_DUPLICATE");});
test("spatial overlap rejected",()=>fails(()=>build([e1,event(2,{...copy(B),origin:[6,0]})]),"OVERLAP"));
test("misaligned connector rejected",()=>fails(()=>build([e1,event(2,{...copy(B),origin:[7,1]})]),"INCOMPATIBLE_PORT"));
test("unapproved event rejected",()=>fails(()=>build([e1,{...e2,merged:false}]),"ACCEPTED_PR_REQUIRED"));
test("unapproved source rejected",()=>{const b=copy(B);b.source.kind="unlicensed-copy";fails(()=>build([e1,event(2,b)]),"SOURCE_POLICY");});
test("unknown fields rejected",()=>fails(()=>build([e1,event(2,{...copy(B),email:"not-allowed"})]),"SCHEMA"));
test("deterministic rebuild and rollback prefix",()=>{const m=build([e1,e2]);ok(canonical(m)===canonical(build([e1,e2]))&&build([e1],{strict:false}).stats.objects===1);});
console.log(JSON.stringify(tests,null,2));if(tests.some(t=>!t.pass))process.exitCode=1;
