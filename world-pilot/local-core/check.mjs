import assert from 'node:assert/strict'
import {randomBytes,createCipheriv,createDecipheriv,generateKeyPairSync,sign,verify} from 'node:crypto'
import {readPublic,advice} from './boundary.mjs'
const book={accepted:false,forest:7,pier:1,light:2,wait:0}
const view=readPublic(JSON.stringify(book))
assert.equal(advice(view),"Укрепить причал")
for(const delta of [{url:"x"},{forest:6},{light:1001},{wait:-1},{pier:0.1},{accepted:true},{light:"3"}])assert.throws(()=>readPublic(JSON.stringify({...book,...delta}),view))
assert.deepEqual(readPublic(JSON.stringify(book),view),view)
// Ephemeral synthetic key custody. This test never opens the user's vault.
const owner=generateKeyPairSync("ed25519"),guest=generateKeyPairSync("ed25519")
const token=randomBytes(32)
const proof=sign(null,token,owner.privateKey)
assert(verify(null,token,owner.publicKey,proof))
assert(!verify(null,token,owner.publicKey,sign(null,token,guest.privateKey)))
assert(!verify(null,randomBytes(32),owner.publicKey,proof))
const recovery=randomBytes(32),iv=randomBytes(12)
const cipher=createCipheriv("aes-256-gcm",recovery,iv)
const memory='TEST-LIGHTHOUSE-ONLY'
const backup=Buffer.concat([cipher.update(memory),cipher.final()])
const tag=cipher.getAuthTag()
function restore(key){
 const d=createDecipheriv("aes-256-gcm",key,iv)
 d.setAuthTag(tag)
 return Buffer.concat([d.update(backup),d.final()]).toString()
}
assert.throws(()=>restore(randomBytes(32)))
assert.equal(restore(recovery),memory)
backup[0]^=1
assert.throws(()=>restore(recovery))
console.log("PASS · synthetic boundary, device proofs and recovery only")
