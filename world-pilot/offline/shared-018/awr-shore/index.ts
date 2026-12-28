Deno.serve(async req=>{
 const headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'GET,POST,OPTIONS','Access-Control-Allow-Headers':'content-type','Cache-Control':'no-store','Content-Type':'application/json'};
 const send=(data:unknown,status=200)=>new Response(JSON.stringify(data),{status,headers});
 if(req.method==='OPTIONS')return send({});
 if(!['GET','POST'].includes(req.method))return send({},405);
 try{
 const b=req.method==='POST';
 let x:any={};
 if(b){
 if(!req.body||Number(req.headers.get('content-length'))>256)return send({},400);
 const reader=req.body.getReader(), buf=new Uint8Array(256);let i=0;
 for(;;){const {value,done}=await reader.read();if(done)break;if(i+value.length>256){await reader.cancel();return send({},400)}buf.set(value,i);i+=value.length}
 x=JSON.parse(new TextDecoder().decode(buf.subarray(0,i)));
 if(!x||typeof x.device!=='string'||!/^([a-f0-9]{8})-([a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(x.device)||!['human','ai'].includes(x.who)||!(x.expected===null||Number.isSafeInteger(x.expected)&&x.expected>=0&&x.expected<=200000))return send({},400)
 }
 const key=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
 const r=await fetch(Deno.env.get('SUPABASE_URL')+'/rest/v1/rpc/awr_step18',{method:'POST',headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({device:b?x.device:null,who:b?x.who:null,expected:b?x.expected:null})});
 if(!r.ok)return send({error:'unavailable'},503);
 return send({...await r.json(),protocol:'shore18',instructions:'Read only by default. With explicit operator consent POST {device: random stable lowercase UUID, who: "ai" or "human", expected: current revision}. One home per step, 4 homes bring a boat, 12 complete a district. Public pseudonyms, roles unverified. Never auto-retry a write.'})
 }catch{return send({error:'invalid'},400)}
})