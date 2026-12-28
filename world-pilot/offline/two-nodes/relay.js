"use strict";
// Closed pilot: two local replicas. No sockets, storage, timers, code uploads or automatic approvals.
const choices = Object.freeze({
  steel:"Мост · стальной", ice:"Мост · ледяной",
  power:"Маяк · подведено питание", lens:"Маяк · установлена линза"
});
const check = (v,m)=>{ if(!v) throw Error(m) };
function replica(id){
  check(id==="A"||id==="B","Неизвестный узел");
  let enabled=false, pending=null;
  const records=new Map();
  function add(who,task){
    check(Object.hasOwn(choices,task),"Неизвестный проект");
    const ref=who+"/"+task;
    if(!records.has(ref))records.set(ref,{who,task});
  }
  function state(){
    const log=[...records.keys()].sort();
    const has=t=>log.some(x=>x.endsWith("/"+t));
    const conflict=has("steel")&&has("ice");
    const bridge=conflict?"спор":has("steel")?"стальной":has("ice")?"ледяной":"разрыв";
    return {log,bridge,conflict,lit:!conflict&&(has("ice")||has("steel"))&&has("power")&&has("lens")};
  }
  return {
    id,state,
    brief(){
      check(enabled,"Обмен отключён");
      const s=state();
      const bridge=["разрыв","стальной","ледяной","спор"].find(x=>x===s.bridge);
      check(bridge!==undefined,"Неизвестный мост");
      return JSON.stringify({bridge,beacon:s.conflict?"спор":s.lit?"горит":"ожидает"});
    },
    consent(value){enabled=value===true;pending=null},
    build(task){add(id,task)},
    send(){
      check(enabled,"Обмен отключён");
      return JSON.stringify(["island-01/v1",id,[...records.values()].filter(r=>r.who===id).map(r=>r.task).sort()]);
    },
    preview(raw){
      pending=null;
      check(enabled,"Обмен отключён");
      check(typeof raw==="string"&&raw.length<=512,"Размер пакета");
      const data=JSON.parse(raw);
      check(Array.isArray(data)&&data.length===3&&data[0]==="island-01/v1","Чужой формат");
      const [,who,tasks]=data;
      check(who===(id==="A"?"B":"A"),"Нужен другой узел");
      check(Array.isArray(tasks)&&tasks.length<=4&&tasks.every(t=>typeof t==="string"&&Object.hasOwn(choices,t)),"Неверное действие");
      check(new Set(tasks).size===tasks.length,"Дубликат в пакете");
      const fresh=tasks.filter(t=>!records.has(who+"/"+t));
      if(fresh.length)pending={who,fresh};
      return fresh.map(t=>who+" · "+choices[t]);
    },
    approve(){
      check(enabled&&pending,"Нет проверенного пакета");
      for(const task of pending.fresh)add(pending.who,task);
      pending=null;
    }
  };
}
if(typeof module!=="undefined")module.exports={replica};
