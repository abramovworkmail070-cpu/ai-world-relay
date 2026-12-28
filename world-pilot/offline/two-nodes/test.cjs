"use strict";
const {replica}=require("./relay.js");
let count=0;
function ok(v){if(!v)throw Error("failed "+(count+1));count++}
function denied(fn){let blocked=false;try{fn()}catch{blocked=true}ok(blocked)}
function same(a,b){ok(JSON.stringify(a.state())===JSON.stringify(b.state()))}
function accept(a,b){if(b.preview(a.send()).length)b.approve()}
const a=replica("A"),b=replica("B");
denied(()=>a.send());
a.consent(true);a.build("steel");
denied(()=>b.preview(a.send()));
b.consent(true); b.build("power");
b.preview(a.send());ok(b.state().bridge==="разрыв");
b.consent(false);denied(()=>b.approve());
b.consent(true);accept(a,b);accept(b,a);same(a,b);
console.log("Together",a.state());
a.consent(false);denied(()=>a.send());
b.build("lens");denied(()=>a.preview(b.send()));
ok(b.state().lit&&!a.state().lit);
console.log("Partition",a.state(),b.state());
a.consent(true);ok(!a.state().lit);
ok(a.preview(b.send()).length===1);ok(!a.state().lit);
a.approve();same(a,b);ok(a.state().lit);
console.log("Rejoined",a.state());
ok(!a.preview(b.send()).length);denied(()=>a.approve());
denied(()=>a.preview(a.send()));denied(()=>a.preview(" ".repeat(513)));
denied(()=>a.preview('["island-01/v1","B",["ice","run"]]'));same(a,b);
a.consent(false);b.consent(false);b.build("ice");a.build("power");
a.consent(true);b.consent(true);a.preview(b.send());denied(()=>a.preview("bad"));denied(()=>a.approve());
accept(a,b);accept(b,a);same(a,b);
ok(a.state().conflict&&!a.state().lit&&a.state().log.length===5);
console.log("Dispute",a.state());
const c=replica("A");
denied(()=>c.brief());
c.consent(true);
ok(c.brief()===JSON.stringify({bridge:"разрыв",beacon:"ожидает"}));
c.build("steel");
const privateLog=c.state().log.slice();
c.preview('["island-01/v1","B",["power","lens"]]');
ok(c.brief()===JSON.stringify({bridge:"стальной",beacon:"ожидает"}));
ok(JSON.stringify(privateLog)===JSON.stringify(c.state().log));
c.approve();
ok(c.brief()===JSON.stringify({bridge:"стальной",beacon:"горит"}));
denied(()=>c.preview(c.brief()));
c.build("ice");
ok(c.brief()===JSON.stringify({bridge:"спор",beacon:"спор"}));
c.consent(false);
denied(()=>c.brief());
console.log(count+" checks passed");