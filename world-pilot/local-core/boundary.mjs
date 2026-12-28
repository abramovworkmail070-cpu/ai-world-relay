// AWR-LAN-01 · Offline boundary. No network, file paths or credentials in inputs.
export function snapshot(data){
 if(!data||Object.getPrototypeOf(data)!==Object.prototype||Object.keys(data).sort().join()!=="forest,light,pier")throw Error("Invalid snapshot")
 for(const n of Object.values(data))if(!Number.isInteger(n)||n<0||n>1000)throw Error("Invalid count")
 return Object.freeze({forest:data.forest,light:data.light,pier:data.pier})
}
export function readPublic(raw,prior={forest:0,pier:0,light:0}){
 if(typeof raw!=="string"||raw.length>256)throw Error("Size")
 const obj=JSON.parse(raw)
 if(!obj||Object.keys(obj).sort().join()!=="accepted,forest,light,pier,wait"||obj.accepted!==false||!Number.isInteger(obj.wait)||obj.wait<0||obj.wait>15)throw Error("Expected read")
 const next=snapshot({forest:obj.forest,pier:obj.pier,light:obj.light})
 const last=snapshot(prior)
 for(const k of Object.keys(last))if(next[k]<last[k])throw Error("Review regression")
 return next
}
export function advice(input){
 const {forest,pier,light}=snapshot(input)
 if(!light)return "Зажечь первый огонь"
 if(!pier)return "Начать причал"
 if(!forest)return "Посадить первую сосну"
 if(Math.min(forest,pier,light)===1000)return "Обсудить новый участок"
 return forest<=Math.min(light,pier)?"Расширить рощу":light<=pier?"Осветить тропу":"Укрепить причал"
}
