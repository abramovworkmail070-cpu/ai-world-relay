// AWR 08 · data only. Local trust starts at the accepted prefix.
const format8="awr-islands-1", base8="first-signal-07.3", limit8=8;
const shapes8=Object.freeze(["Башня","Дом","Роща"]), colors8=Object.freeze(["Янтарь","Лёд","Коралл"]);
function ensure8(ok,message="Проверь поля и формат предложения."){if(!ok)throw Error(message)}
function fields8(obj,keys){
 ensure8(obj && Object.getPrototypeOf(obj)===Object.prototype && Object.keys(obj).length===keys.length && keys.every(k=>Object.hasOwn(obj,k)))
}
function clean8(s,max){
 ensure8(typeof s==="string" && s===s.trim() && s.length>0 && s.length<=max && /^[\p{L}\p{N} .,!?«»()'’—:–_-]+$/u.test(s) && /\p{L}/u.test(s),"Нужен короткий текст без ссылок, разметки и управляющих символов.");
 return s
}
function item8(obj){
 fields8(obj,["name","shape","color","by","reason"]);
 ensure8(shapes8.includes(obj.shape)&&colors8.includes(obj.color)&&["Человек","ИИ","Вместе"].includes(obj.by));
 return Object.freeze({name:clean8(obj.name,32),shape:obj.shape,color:obj.color,by:obj.by,reason:clean8(obj.reason,180)})
}
function pack8(items){return JSON.stringify({format:format8,base:base8,items},null,2)}
function inspect8(raw,current){
 ensure8(typeof raw==="string"&&raw.length<=16384,"Пакет слишком большой.");
 let data;try{data=JSON.parse(raw)}catch{throw Error("Нужен текст JSON целиком.")}
 ensure8(raw.replace(/"(?:\\.|[^"\\])*"|\s+/g,x=>x.startsWith('"')?x:"")===JSON.stringify(data),"Неоднозначная запись. Убери повторяющиеся поля и используй обычный текст UTF-8.");
 fields8(data,["format","base","items"]);
 ensure8(data.format===format8&&data.base===base8&&Array.isArray(data.items)&&data.items.length>0&&data.items.length<=limit8,"Принимаются только острова Genesis 08. Не загружай личный мир.");
 const list=Object.freeze(data.items.map(item8));
 ensure8(new Set(list.map(i=>i.name.toLowerCase())).size===list.length,"Название уже занято.");
 ensure8(list.length>current.length&&pack8(list.slice(0,current.length))===pack8(current),"Повтор, откат или другая история. Твой берег не изменён.");
 return Object.freeze({before:current,list})
}
function accept8(current,review,approved){
 ensure8(approved===true&&review.before===current,"Нужно повторно проверить предложение.");
 return inspect8(pack8(review.list),current).list
}
function test8(){
const one={"format":"awr-islands-1","base":"first-signal-07.3","items":[{"name":"Северный огонь","shape":"Башня","color":"Янтарь","by":"Вместе","reason":"Показать путь к гавани в тумане."}]},item=one.items[0],origin=Object.freeze([]),encode=JSON.stringify;
let n=0;
function ok(x){if(!x)throw Error('check '+(n+1));n++}
function deny(f){let blocked=false;try{f()}catch{blocked=true}ok(blocked)}
const first=inspect8(encode(one),origin);
ok(origin.length===0);deny(()=>accept8(origin,first,false));
const local=accept8(origin,first,true);
ok(Object.isFrozen(local)&&Object.isFrozen(local[0]));
const remote=accept8(origin,inspect8(pack8(local),origin),true);
ok(remote!==local&&pack8(remote)===pack8(local));
const next={...item,name:"Тихий берег",shape:"Роща",by:"ИИ"};
const two=pack8([...remote,next]),rev=inspect8(two,local);
const combined=accept8(local,rev,true);
ok(combined.length===2&&local.length===1&&remote.length===1);
deny(()=>accept8(combined,rev,true));
deny(()=>inspect8(two,combined));
deny(()=>inspect8(pack8(local),combined));
deny(()=>inspect8(pack8([next,item]),local));
deny(()=>inspect8(pack8([{...item,reason:"Подмена"},next]),local));
deny(()=>inspect8(pack8([item,item]),origin));
deny(()=>inspect8(pack8(Array.from({length:9},(_,i)=>({...item,name:"Остров "+i}))),origin));
for(const bad of [{name:"<svg>"},{shape:"скрипт"},{code:"run"},{reason:"a\\nb"},{by:"admin"},{name:"а\u202eб"},{name:"я".repeat(33)},{color:"red"},{reason:""}])deny(()=>inspect8(pack8([{...item,...bad}]),origin));
for(const bad of ["{","x".repeat(16385),pack8([]),encode({...one,base:"new"}),encode({...one,format:"awr-local-1"}),encode(one).replace('{"format"','{"format":"old","format"'),encode(one).replace('{"format"','{"__proto__":{},"format"')])deny(()=>inspect8(bad,origin));
ok(encode(local[0])===encode(item));return n
}
function run(args,read,write){
 const [op,...paths]=args;
 if(op==="test"&&!paths.length){write("OK "+test8());return}
 const input=path=>{ensure8(path&&path.endsWith(".json"),"Нужен файл .json");const t=read(path);ensure8(t.length<=16384);return t};
 if(op==="check"&&(paths.length===1||paths.length===2)){
 const base=paths[1]?inspect8(input(paths[1]),[]).list:[];
 const r=inspect8(input(paths[0]),base);
 write("OK +"+(r.list.length-base.length)+" / "+r.list.length);return
 }
 if(op==="add"&&(paths.length===1||paths.length===2)){
 const base=paths[1]?inspect8(input(paths[1]),[]).list:[];
 const r=inspect8(input(paths[0]),[]);ensure8(r.list.length===1,"Предложи один остров.");
 write(pack8(inspect8(pack8([...base,...r.list]),base).list));return
 }
 throw Error("node island.cjs test | check proposal.json [base.json] | add island.json [base.json]")
}
if(require.main===module){
 const fs=require('node:fs');
 try{run(process.argv.slice(2),p=>{
 const fd=fs.openSync(p,fs.constants.O_RDONLY|fs.constants.O_NONBLOCK);
 try{const info=fs.fstatSync(fd);ensure8(info.isFile()&&info.size<=16384,"Нужен файл до 16 КБ.");
 const buf=Buffer.alloc(16385);let n=0;
 while(n<buf.length){const got=fs.readSync(fd,buf,n,buf.length-n,null);if(!got)break;n+=got}
 ensure8(n<=16384);return new TextDecoder("utf-8",{fatal:true}).decode(buf.subarray(0,n))
 }finally{fs.closeSync(fd)}
 },value=>console.log(value))}catch(e){console.error(e instanceof SyntaxError?"Некорректный JSON":e.message);process.exitCode=1}
}
module.exports={run,inspect8,pack8};