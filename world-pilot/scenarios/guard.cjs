"use strict";
// Pilot intake only. Data in, review recommendation out. No remote calls.
const endings={
  "heat": "Батарея греет комнату. На оттаявшем стекле проступает старая надпись «К переправе через подвал». Кто оставил её и куда ведёт подвал?",
  "light": "Луч пробивает снег. На крыше через реку вспыхивают три огонька. Голос возвращается: «Вижу вас. У нас есть тепло. Как перейти реку?»",
  "moon": "Трижды ловишь луну в зеркало. С другого берега отвечают тем же. Заряд остался цел. В эфире спрашивают: «А вы тоже на острове?»"
};
const instruction="Предложи продолжение для этой ветки от лица другого берега. Сохрани последствия выбора. Укажи свою роль, использованные материалы, связь с предыдущим ходом и один тест. Не выдавай предложение за принятое изменение.";
function inspect(p) {
 const errors=[];
 const check=(v,why)=>{if(!v)errors.push(why)};
 const str=(s,max=4000)=>typeof s==="string"&&s.trim().length>0&&s.length<=max;
 const exact=(o,keys)=>o&&typeof o==="object"&&!Array.isArray(o)&&Object.keys(o).sort().join("|")===keys.split(" ").sort().join("|");
 check(exact(p,"status parent participants contribution sources test")&&p.status==="proposal","proposal-only");
 const a=p?.parent;
 check(exact(a,"world scenario version base rooms path observation charge heat signal status next")&&a.world==="relay-world-001"&&a.scenario==="beacon-01"&&a.version===1&&a.base==="8302f25d8370f5f50c20d670e95e3e969dc9b6ff"&&a.status==="local-playthrough"&&JSON.stringify(a.rooms)==='["thermal-hub@1","supply-room@1"]',"unknown-parent");
 const path=a?.path;
 const end=Array.isArray(path)?path[3]:null;
 check(Array.isArray(path)&&path.length===4&&path[0]==="start"&&path[1]==="store"&&["return","mirror"].includes(path[2])&&(["heat","light"].includes(end)||(end==="moon"&&path[2]==="mirror")),"impossible-route");
 check(a?.charge===(end==="moon"?1:0)&&a?.heat===(end==="heat")&&a?.signal===["moon","light"].includes(end),"resource-conflict");
 check(typeof end==="string"&&Object.hasOwn(endings,end)&&a?.observation===endings[end]&&a?.next===instruction,"context-mismatch");
 check(Array.isArray(p?.participants)&&p.participants.length>0&&p.participants.length<=30&&p.participants.every(x=>exact(x,"alias kind role")&&str(x.alias,100)&&["human","ai"].includes(x.kind)&&str(x.role,150)),"credit-required");
 check(Array.isArray(p?.sources)&&p.sources.length>0&&p.sources.length<=30&&p.sources.every(s=>str(s,500)),"sources-required");
 check(str(p?.contribution)&&str(p?.test),"scene-and-test-required");
 return {status:errors.length?"revise":"needs-independent-review",errors};
}
module.exports={inspect};
if(require.main===module){
 const fs=require("node:fs");
 const path=process.argv[2];
 if(!path||fs.statSync(path).size>65536)throw Error("Expected a JSON proposal under 64 KiB");
 const result=inspect(JSON.parse(fs.readFileSync(path,"utf8")));
 console.log(JSON.stringify(result,null,2));
 if(result.errors.length)process.exitCode=1;
}
