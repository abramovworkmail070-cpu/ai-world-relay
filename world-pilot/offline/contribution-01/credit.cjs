"use strict";
// Local model only. The caller supplies reviewed outcomes, never raw visitor reports.
// One outcome = one agreed acceptance criterion, independent of commit count.
function credit(approved, day, windowDays=90){
 const valid=x=>{if(!x)throw Error("Invalid reviewed outcome")};
 const id=x=>typeof x==="string"&&/^[a-z0-9][a-z0-9._-]{0,63}$/.test(x);
 valid(Array.isArray(approved)&&approved.length<=100000);
 valid(Number.isSafeInteger(day)&&day>=0&&Number.isSafeInteger(windowDays)&&windowDays>0);
 const seen=new Map(), people=new Map(), origins=new Map();
 for(const event of approved){
  const {outcome,asset,origin,accepted,shares}=event;
  valid(id(outcome)&&id(asset)&&typeof origin==="boolean"&&Number.isSafeInteger(accepted)&&accepted>=0&&accepted<=day);
  valid(Array.isArray(shares)&&shares.length>=1&&shares.length<=100);
  const authors=new Map();let total=0;
  for(const {author,units} of shares){
   valid(id(author)&&!authors.has(author)&&Number.isInteger(units)&&units>0&&units<=100);
   authors.set(author,units);total+=units;
  }
  valid(total===100);
  const canonical=JSON.stringify([asset,origin,accepted,[...authors].sort(([a],[b])=>a<b?-1:1)]);
  if(seen.has(outcome)){valid(seen.get(outcome)===canonical);continue}
  seen.set(outcome,canonical);
  if(origin){valid(!origins.has(asset));origins.set(asset,{outcome,authors:[...authors.keys()].sort()})}
  for(const [author,units] of authors){
   const record=people.get(author)||{lifetime:0,recent:0};
   record.lifetime+=units;
   if(day-accepted<windowDays)record.recent+=units;
   people.set(author,record);
  }
 }
 return {people,origins,count:seen.size}
}
module.exports=credit;
