"use strict";
// Detached approval of ONE exact extension. Both input snapshots must be kept.
const {readFileSync,writeFileSync,statSync,mkdirSync}=require("node:fs");
const {join}=require("node:path");
const {homedir}=require("node:os");
const {generateKeyPairSync,sign,verify,createPublicKey,createPrivateKey}=require("node:crypto");
const {isDeepStrictEqual:same}=require("node:util");
function check(ok,msg){if(!ok)throw Error(msg)}
function message(before,after,alias){
 const a=JSON.parse(before),b=JSON.parse(after);
 const {drafts:old,...base}=a,{drafts:now,...next}=b;
 check(base.format==="awr-local-1"&&base.beacon?.world==="relay-world-001"&&same(base,next),"Wrong world or branch");
 check(Array.isArray(old)&&Array.isArray(now)&&old.length<64&&now.length===old.length+1&&same(old,now.slice(0,-1)),"Expected one appended turn with original history");
 const d=now.at(-1);
 check(typeof alias==="string"&&alias.length<=60&&alias.trim()===alias&&alias.length&&d.alias===alias,"Unexpected alias");
 check(d.turn===now.length+2&&d.previous===d.turn-1&&d.status==="local-draft","Unexpected turn");
 // Bind original JSON text, including whitespace. Never sign a reconstructed subset.
 return Buffer.from(JSON.stringify(["AWR/turn/1",alias,before,after]),"utf8");
}
function read(file,max=5000000){
 check(statSync(file).size<=max,"Input too large");
 return readFileSync(file);
}
function input(file){
 const bytes=read(file),s=bytes.toString("utf8");
 check(Buffer.from(s,"utf8").equals(bytes),"Invalid UTF-8");return s;
}
function main(args){
 const [cmd,alias,before,after,sig,pub]=args;
 const folder=join(homedir(),".awr-key-v1");
 const key=join(folder,"private.pem");
 if(cmd==="init"&&args.length===1){
  mkdirSync(folder,{mode:0o700});
  const {privateKey,publicKey}=generateKeyPairSync("ed25519");
  writeFileSync(key,privateKey.export({format:"pem",type:"pkcs8"}),{mode:0o600,flag:"wx"});
  writeFileSync(join(folder,"public.pem"),publicKey.export({format:"pem",type:"spki"}),{flag:"wx"});
  return "Created ~/.awr-key-v1/ — share public.pem only";
 }
 check((cmd==="sign"&&args.length===5)||(cmd==="verify"&&args.length===6),"See README.ru.md");
 const msg=message(input(before),input(after),alias);
 if(cmd==="sign"){
  check((statSync(key).mode&0o077)===0,"Private key permissions must be 0600");
  const sk=createPrivateKey(read(key,8192));
  check(sk.asymmetricKeyType==="ed25519","Wrong key type");
  writeFileSync(sig,sign(null,msg,sk),{flag:"wx"});
  return "Signed one draft";
 }
 const pk=createPublicKey({key:read(pub,8192),type:"spki",format:"pem"});
 const signature=read(sig,64);
 check(pk.asymmetricKeyType==="ed25519"&&signature.length===64&&verify(null,msg,pk,signature),"Signature mismatch");
 return "Signature valid for supplied key. Independent review required.";
}
module.exports={main,message};
if(require.main===module){
 try{console.log(main(process.argv.slice(2)))}
 catch(e){console.error("STOP:",e.message);process.exitCode=1}
}
