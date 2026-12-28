// Run only with trusted HTML. This DOM harness is not a security sandbox.
const test=html=>{
const boot=html=>{let nodes={},doc={getElementById:id=>nodes[id]??={hidden:html.includes('id="'+id+'" hidden'),textContent:id==="anchor"?html.split('id="anchor">')[1].split('</script>')[0]:"",getContext:()=>({fillRect(){}}),buttons:[],replaceChildren(){this.buttons=[]},append(b){this.buttons.push(b)}},createElement:()=>({})};for(const id of ["alias","scene","lesson","packet","timeline","extend"])doc.getElementById(id);let body=html.split("<script>")[1].split("</script>")[0];new Function("document","navigator","fetch","require","process","localStorage","tools","load","store",body)(doc,{});return nodes};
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
 let packet=a.packet.value;a=null;
 let b=boot(html);b.packet.value=packet;b.restore.onclick();check(!b.extend.hidden&&b.timeline.textContent.includes("фонарь"));
 append(b,"Guest-B","Два сигнала с берега","Повторить после заката");
 let next=b.packet.value;b=null;
 let c=boot(html);c.packet.value=next;c.restore.onclick();check(c.timeline.textContent.includes("Guest-A")&&c.timeline.textContent.includes("Guest-B")&&JSON.parse(next).drafts[1].previous===3);
 for(let edit of [x=>x.shore.tunnelC=0,x=>x.beacon.charge=0,x=>x.drafts[1].previous=0,x=>x.shore.memory=[],x=>x.drafts[0].status="accepted",x=>x.base="other"]){
 let bad=JSON.parse(next);edit(bad);let d=boot(html);d.packet.value=JSON.stringify(bad);d.restore.onclick();check(d.feedback.textContent.includes("отклонена"))
 }
}
let rejected=false;try{boot(html.replace('"pr":8','"pr":88'))}catch{rejected=true}check(rejected);
return "OK"
};
console.log(test(require("node:fs").readFileSync(__dirname+"/relay-offline.html","utf8")));
