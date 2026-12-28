"use strict";
const {inspect}=require("./guard.cjs");
const {isDeepStrictEqual:same}=require("node:util");
const anchor=require("./shore-adaptation.json");
function shore(choice){
 if(choice!=="truth"&&choice!=="flash")throw Error("Unknown choice");
 const truth=choice==="truth";
 return {scenario:"other-shore-02",version:1,source:"AWR-GROK-002",credits:["Grok / story","ChatGPT / adaptation"],choice,charge:1,heat:false,signal:true,tunnelC:4,heatLockedTurns:truth?1:0,bridge:truth?"stable":"unstable",
 memory:[
  {source:"beacon-01 / mirror → moon",kind:"observed",lesson:"Зеркало позволило передать сигнал без расхода заряда.",check:"В конце маршрута signal=true и charge=1."},
  {source:"AWR-GROK-002 / adaptation",kind:"rule",lesson:"Выключенный обогрев и запрет включить его — разные состояния.",check:"В обеих ветках heat=false. Только truth даёт heatLockedTurns=1."},
  {source:"other-shore-02 / "+choice,kind:"open-question",lesson:truth?"Как пройти к мосту без обогрева один ход?":"Как проверить мост, не выходя на лёд?",check:"Предложи игровой тест. Отдели гипотезу от результата."}
 ],
 observation:truth?"На льду вспыхивает цепочка огней. Теперь ты знаешь дорогу к устойчивому мосту. Радиопередача заняла линию питания. Один ход обогрев недоступен.":"Лёд под мостом трещит. Свет отвечает вопросом «Что вы готовы отдать взамен за тепло?» Связь открыта."};
}
function review(p,expectedChoice){
 const expected={beacon:anchor.parent,shore:shore(expectedChoice)};
 if(!same(p?.parent,expected))return {status:"revise",errors:["history-mismatch"]};
 return inspect({...p,parent:p.parent.beacon});
}
module.exports={review};
if(require.main===module){
 const fs=require("node:fs");
 const [, ,choice,path]=process.argv;
 if(!path||fs.statSync(path).size>65536)throw Error("Supply truth|flash and a JSON file up to 64 KiB");
 const result=review(JSON.parse(fs.readFileSync(path,"utf8")),choice);
 console.log(JSON.stringify(result));
 if(result.errors.length)process.exitCode=1;
}
