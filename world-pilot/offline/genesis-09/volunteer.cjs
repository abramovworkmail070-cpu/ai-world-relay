"use strict";
const epoch=Date.UTC(2026,11,27),period=21600000;
function cycle(time){return Math.max(0,Math.floor((time-epoch)/period))}
function check(ok){if(!ok)throw Error("Проверь код, цикл и номер сектора.")}
function seedOf(code,n){
 check(typeof code==="string"&&/^[A-Z0-9-]{3,24}$/.test(code)&&Number.isSafeInteger(n)&&n>=0&&n<=100000000);
 let x=n+1;for(const c of code)x=Math.imul(x^c.charCodeAt(0),16777619)>>>0;
 return ()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296}
}
function systemAt(code,n){
 const rand=seedOf(code,n),pick=a=>a[Math.floor(rand()*a.length)];
 const water=Math.floor(rand()*101),energy=Math.floor(rand()*101),signal=Math.floor(rand()*101);
 const name=pick(["Лира","Селена","Эхо","Астра","Альта","Мира","Эос","Ирис"])+"-"+(n+1);
 const needs=[["построить ледосборник",water],["развернуть солнечные паруса",energy],["поставить ретранслятор",signal]];
 const goal=needs.sort((a,b)=>a[1]-b[1])[0][0];
 return {name,water,energy,signal,goal}
}
function sector(code,n,k){
 check(Number.isInteger(k)&&k>=0&&k<4);
 const current=systemAt(code,n);let best=null;
 for(let i=0;i<32;i++){
 const id=1+k*32+i,site=systemAt(code,n+id);
 const score=site.water*(101-current.water)+site.energy*(101-current.energy)+site.signal*(101-current.signal)-id*10;
 if(!best||score>best.score)best={id,score,name:site.name}
 }
 return {format:"awr-route-1",code,cycle:n,sector:k,...best}
}
function verify(raw,code,n){
 if(typeof raw!=="string"||raw.length>1024)throw Error("Нужен короткий отчёт JSON.");
 const data=JSON.parse(raw);
 if(!data||data.code!==code||data.cycle!==n)throw Error("Другой мир или цикл.");
 const expected=sector(code,n,data.sector);
 if(raw.trim()!==JSON.stringify(expected))throw Error("Неверный отчёт. Нужна исходная строка.");
 return Object.freeze(expected)
}
function bestOf(rows){return [...rows].sort((a,b)=>b.score-a.score||a.id-b.id)[0]}

function main(args,now){
 if(args.length!==3||args[0]!=="--volunteer"||!/^[0-3]$/.test(args[2]))throw Error("node volunteer.cjs --volunteer AWR-001 0");
 return JSON.stringify(sector(args[1],cycle(now),Number(args[2])))
}
if(require.main===module){
 try{console.log(main(process.argv.slice(2),Date.now()))}
 catch(e){console.error(e.message);process.exitCode=1}
}
module.exports={cycle,systemAt,sector,verify,bestOf,main}
