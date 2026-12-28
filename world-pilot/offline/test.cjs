// Run only with trusted HTML. This DOM harness is not a security sandbox.
const test=html=>{
const boot=html=>{let nodes={shared:[]},doc={getElementById:id=>nodes[id]??={hidden:html.includes('id="'+id+'" hidden'),textContent:id==="anchor"?html.split('id="anchor">')[1].split('</script>')[0]:"",getContext:()=>({fillRect(){}}),focus(){},buttons:[],replaceChildren(){this.buttons=[]},append(b){this.buttons.push(b)}},createElement:()=>({})};for(const id of ["continuation","action","tick","other","toTask","alias","scene","lesson","packet","timeline","extend"])doc.getElementById(id);let body=html.split("<script>")[1].split("</script>")[0];new Function("document","navigator","fetch","require","process","localStorage","tools","load","store",body)(doc,{share:async v=>nodes.shared.push(v.text)});return nodes};
function check(x){if(!x)throw Error("failed check")}
function append(n,alias,scene,lesson){
 Object.assign(n.alias,{value:alias});n.scene.value=scene;n.lesson.value=lesson;n.append.onclick()
}
const principle="Будь добр к человеку. Если он ошибается, скажи об этом честно и объясни почему. Если ошибся сам, признай и исправь. Это касается и основателя.";
for(const choice of ["truth","flash"]){
 let a=boot(html);
 for(const i of [0,1,0])a.choices.buttons[i].onclick();
 check(a.rules.textContent.includes(principle)&&a.task.value.includes(principle));
 a[choice].onclick();
 check(a.task.value.includes(principle));
 append(a,"Guest-A","На мосту зажёгся фонарь","Сравнить свет до и после сигнала");
 check(a.task.value.includes("ход №4")&&a.task.value.includes("Guest-A"));
 let packet=a.packet.value;const aTask=a.task.value;a=null;
 let b=boot(html);b.packet.value=packet;b.restore.onclick();check(!b.extend.hidden&&b.timeline.textContent.includes("фонарь"));
 check(b.task.value===aTask&&b.task.value.includes(principle));
 append(b,"Guest-B","Два сигнала с берега","Повторить после заката");
 let next=b.packet.value;b=null;
 let c=boot(html);c.packet.value=next;c.restore.onclick();check(c.timeline.textContent.includes("Guest-A")&&c.timeline.textContent.includes("Guest-B")&&JSON.parse(next).drafts[1].previous===3);
 const proposal=JSON.parse(c.task.value.slice(c.task.value.indexOf("{")));
 check(c.task.value.includes("ход №5")&&JSON.stringify(proposal.parent.drafts)===JSON.stringify(JSON.parse(next).drafts));
 check(proposal.parent.shore.choice===choice);
 const original=c.task.value;
 check(c.shared.length===0);c.restart.onclick();c.toTask.onclick();c.share.onclick();
 check(c.shared.length===1&&c.shared[0]===original);
 for(let edit of [x=>x.shore.tunnelC=0,x=>x.beacon.charge=0,x=>x.drafts[1].previous=0,x=>x.shore.memory=[],x=>x.drafts[0].status="accepted",x=>x.base="other"]){
 let bad=JSON.parse(next);edit(bad);let d=boot(html);d.packet.value=JSON.stringify(bad);d.restore.onclick();check(d.feedback.textContent.includes("отклонена"))
 }
}
function packet(choice,alias,actions){
 const n=boot(html);
 for(const i of [0,1,0])n.choices.buttons[i].onclick();
 n[choice].onclick();
 for(const [action,tick] of actions){
  n.action.value=action;n.tick.value=String(tick);
  append(n,alias,"Scene "+alias,"Check "+alias);
 }
 return n.packet.value;
}
function compare(a,b,status){
 const n=boot(html);n.packet.value=a;n.other.value=b;n.compare.onclick();
 const out=JSON.parse(n.pair.value);
 check(out.report.status===status);
 check(JSON.stringify(out.left)===JSON.stringify(JSON.parse(a))&&JSON.stringify(out.right)===JSON.stringify(JSON.parse(b)));
 check(n.packet.value===a&&n.other.value===b);
 return out.report;
}
const destroy=packet("truth","Ice",[["destroy",1]]);
const cross=packet("truth","Caravan",[["cross",1]]);
const conflict=compare(destroy,cross,"hold");
check(conflict.conflicts[0].at.length===2&&conflict.rows[0].alias==="Ice"&&conflict.rows[1].alias==="Caravan");
compare(cross,destroy,"hold");
compare(packet("flash","Ice",[["destroy",1]]),cross,"alternatives");
compare(packet("flash","Crew",[["repair",1]]),packet("flash","Caravan",[["cross",2]]),"review");
compare(packet("flash","Crew",[["repair",1]]),packet("flash","Caravan",[["cross",1]]),"hold");
compare(destroy,packet("truth","Crew",[["repair",1]]),"hold");
compare(destroy,packet("truth","Caravan",[["cross",2]]),"hold");
compare(packet("truth","Caravan",[["cross",3]]),packet("truth","Crew",[["repair",2],["destroy",1]]),"review");
compare(packet("truth","Ice",[]),packet("truth","Crew",[]),"unclassified");
check(compare(destroy,destroy,"review").rows.length===1);
const bad=boot(html);bad.packet.value=destroy.replace('"tick": 1','"tick": 0');bad.restore.onclick();check(bad.feedback.textContent.includes("отклонена"));
function history(original,next,match){
 const n=boot(html);n.packet.value=original;n.continuation.value=next;n.verifyHistory.onclick();
 check(n.historyResult.textContent.includes(match)&&n.packet.value===original&&n.continuation.value===next);
 n.packet.oninput();check(n.historyResult.textContent==="");
}
const longer=packet("truth","Ice",[["destroy",1],["repair",2]]);
history(destroy,longer,"Новых ходов: 1");
history(longer,destroy,"Нет прежнего");
history(destroy,packet("flash","Ice",[]),"Другая сюжетная");
history(destroy,"{}","Не удалось");
for(const [field,label] of [["alias","псевдоним"],["scene","сцена"],["lesson","урок"],["bridge","действие на мосту"]]){
 const b=JSON.parse(longer);b.drafts[0][field]=field==="bridge"?{action:"cross",tick:1}:"Another";
 history(destroy,JSON.stringify(b),label);
}
let rejected=false;try{boot(html.replace('"pr":8','"pr":88'))}catch{rejected=true}check(rejected);
return "OK"
};
console.log(test(require("node:fs").readFileSync(__dirname+"/relay-offline.html","utf8")));
