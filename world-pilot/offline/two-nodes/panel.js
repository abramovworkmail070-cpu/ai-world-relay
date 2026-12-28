"use strict";
const $=id=>document.getElementById(id);
function start(id){
  const node=replica(id);
  $("a").disabled=$("b").disabled=true;
  $("main").hidden=false;
  $("name").textContent="Узел "+id;
  for(const [key,label] of Object.entries(choices))$("task").add(new Option(label,key));
  function render(){
    const s=node.state();
    $("world").textContent="Мост — "+s.bridge+"   /   Маяк — "+(s.conflict?"нужно решение":s.lit?"горит":"ожидает")+
      "\n"+s.log.map(k=>k[0]+" · "+choices[k.slice(2)]).join("\n");
  }
  function cancel(){
    $("summary").value="";
    $("brief").disabled=!$("allow").checked;
    node.consent($("allow").checked);
    $("yes").disabled=true;
    $("status").textContent="";
  }
  $("brief").onclick=()=>{$("summary").value=node.brief()};
  $("wipe").onclick=()=>{$("summary").value=""};
  $("allow").onchange=()=>{
    cancel();
    $("send").disabled=$("view").disabled=$("inbox").disabled=!$("allow").checked;
    $("out").value=$("inbox").value="";
  };
  $("allow").checked=false;
  $("allow").onchange();
  $("inbox").oninput=cancel;
  $("add").onclick=()=>{cancel();node.build($("task").value);$("out").value="";render()};
  $("send").onclick=()=>{$("out").value=node.send()};
  $("view").onclick=()=>{
    cancel();
    try{
      const list=node.preview($("inbox").value);
      $("status").textContent=list.join("\n")||"Нет новых ходов";
      $("yes").disabled=!list.length;
    }catch{ $("status").textContent="Пакет отклонён. Проверь узел и формат." }
  };
  $("yes").onclick=()=>{node.approve();cancel();$("inbox").value="";render()};
  render();
}
$("a").onclick=()=>start("A");
$("b").onclick=()=>start("B");