"use strict";
const credit=require("./credit.cjs");
let tests=0;
function ok(x){if(!x)throw Error("check "+(tests+1));tests++}
function reject(events){let failed=false;try{credit(events,365)}catch{failed=true}ok(failed)}
const make=(outcome,author,accepted,origin=false)=>({asset:"beacon",origin,outcome,accepted,shares:[{author,units:100}]});
const first=make("light","keeper",0,true),repair=make("restore","newcomer",365);
const team={...make("ramp","unused",276),shares:[{author:"tester",units:40},{author:"developer",units:60}]};
const events=[first,repair,team];
const r=credit(events,365);
ok(r.people.get("keeper").lifetime===100&&r.people.get("keeper").recent===0);
ok(r.people.get("newcomer").lifetime===100&&r.people.get("newcomer").recent===100);
ok(r.people.get("tester").recent===40&&r.people.get("developer").recent===60);
ok(credit(events,366).people.get("tester").recent===0);
ok(credit([team,{...team,shares:team.shares.slice().reverse()}],365).count===1);
ok(credit([...events,...Array(10000).fill(first)],365).count===3);
reject([first,{...first,accepted:1}]);reject([first,{...repair,origin:true}]);reject([{...team,shares:team.shares.slice(1)}]);
reject([{...team,shares:[{author:"a",units:50},{author:"a",units:50}]}]);reject([make("future","a",366)]);
for(const n of [10,1000,10000]){
 const data=[first,...Array.from({length:n-1},(_,i)=>make("change-"+i,"person-"+i,365))];
 const x=credit(data.reverse(),365);
 ok(x.count===n&&x.people.get("keeper").lifetime===100);
 ok(x.origins.get("beacon").authors.join()==="keeper");
 ok([...x.people.values()].reduce((s,p)=>s+p.lifetime,0)===100*n);
}
console.log("PASS",tests);
