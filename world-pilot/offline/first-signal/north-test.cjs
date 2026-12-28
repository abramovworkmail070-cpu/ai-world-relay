// Run with Node on trusted local code only. Synthetic DOM, storage, rendering and encryption.
const verify=async html=>{
function profile(alias){


let ev={},raf=new Map(),seq=0,draws=0,uploads=0,inits=0,db={},els={},lost=false;
function on(n,f){(ev[n]??=[]).push(f)};function fire(n){for(let f of ev[n]||[]) f({preventDefault(){}})}
let gl=new Proxy({isContextLost:()=>lost,drawingBufferWidth:700,drawingBufferHeight:1200,getProgramParameter:()=>true,getShaderParameter:()=>true,createProgram(){inits++;return{}},bufferData(t,data){if(!data.every(Number.isFinite))throw Error();uploads++},drawArrays(t,k,v){draws++;if(!v)throw Error()}},{get:(a,k)=>a[k]??(()=>{})});
function el(){return {style:{},addEventListener:on,getContext:()=>gl,showModal(){this.open=true},close(){this.open=false},before(){},appendChild(){}}}
let env={prompt:()=>alias,setInterval:()=>{},navigator:{},window:{},document:{body:el(),getElementById:k=>els[k]??=el(),createElement:el,addEventListener:on},localStorage:{getItem:k=>db[k]??null,setItem:(k,v)=>db[k]=v},innerWidth:440,innerHeight:900,devicePixelRatio:3,addEventListener:on,requestAnimationFrame:f=>{raf.set(++seq,f);return seq},cancelAnimationFrame:i=>raf.delete(i)};


return new Function(...Object.keys(env),'alias',html.split('<script>')[1].split('</script>')[0]+`
active=true;reset();storageId="test";seal=async(k,raw)=>raw;
s=4;x=26;z=2.5;base=record(record(seed,alias+"Private"),alias+"Private");menu();card.close();
const before=JSON.stringify(slots.home);
return {walk(){sail("north");check(trip);x=19;frame(200);dock();card.close()},send:northPacket,receive:mergeNorth,async verify(){await queue;check(!broken&&JSON.stringify(slots.home)===before&&JSON.stringify(JSON.parse(head).slots.home)===before&&JSON.stringify(JSON.parse(head).islands.north)===JSON.stringify(islands.north));return validate(islands.north).size}}
`)(...Object.values(env),alias)
}
let a=profile("Alpha"),b=profile("Beta"),c=profile("Gamma");
a.walk();c.walk();let first=a.send();b.receive(first);b.walk();let second=b.send();
if(second.includes("Private"))throw Error("leak");
let rejects=0;
for(let p of [first,c.send(),second.replace('"hut"','"boat"'),"{}"]){try{a.receive(p)}catch{rejects++}}
if(rejects!==4||a.send()!==first)throw Error("conflict");
a.receive(second);if(a.send()!==second)throw Error("sync");
return [await a.verify(),await b.verify(),rejects,JSON.parse(second).log.map(e=>e.author)]
};
verify(require("node:fs").readFileSync(__dirname+"/private-archipelago.html","utf8")).then(result=>{
 require("node:assert/strict").deepEqual(result,[12,12,4,["pilot","Alpha","Beta"]]);
 console.log("North relay OK",result)
}).catch(e=>{console.error(e);process.exitCode=1});
