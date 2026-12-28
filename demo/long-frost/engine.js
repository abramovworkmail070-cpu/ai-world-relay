/* Original dependency-free prototype. */
(function(root){const createEngine=function createEngine(world){
 const w=world;
 const solid=(x,z)=>!Number.isFinite(x)||!Number.isFinite(z)||w.grid[Math.floor(z)]?.[Math.floor(x)]!==".";
 const legal=(x,z,r=.18)=>[[-r,-r],[-r,r],[r,-r],[r,r],[0,0]].every(([dx,dz])=>!solid(x+dx,z+dz));
 const climate=(x,z)=>x>=3&&x<7&&z>=3&&z<7?"shelter":x>=3&&x<13&&z>=3&&z<7?"inside":"outside";
 const near=(s,p,r=.9)=>Math.hypot(s.x-p.x,s.z-p.z)<=r;
 function spawn(id="shelter"){const p=w.spawns.find(p=>p.id===id);if(!p||!legal(p.x,p.z))throw Error("Invalid spawn");return {x:p.x,z:p.z,a:p.a,heat:100,cell:false,restored:false,failed:false,elapsed:0,note:"Find the power cell; return to the heater."}}
 function step(s,dt,keys={}){if(s.failed||s.restored)return s;dt=Math.max(0,Math.min(.1,Number.isFinite(dt)?dt:0));const a=s.a+((keys.right?1:0)-(keys.left?1:0))*1.9*dt;let f=(keys.forward?1:0)-(keys.back?1:0),b=(keys.strafeRight?1:0)-(keys.strafeLeft?1:0);let len=Math.max(1,Math.hypot(f,b)),dx=(Math.cos(a)*f-Math.sin(a)*b)*2.5*dt/len,dz=(Math.sin(a)*f+Math.cos(a)*b)*2.5*dt/len;let x=s.x,z=s.z;if(legal(x+dx,z))x+=dx;if(legal(x,z+dz))z+=dz;const zone=climate(x,z),heat=Math.max(0,Math.min(100,s.heat+dt*(zone==="shelter"?11:zone==="inside"?-2.8:-5)));return {...s,x,z,a,heat,failed:heat<=0,elapsed:s.elapsed+dt}}
 function interact(s){if(s.failed||s.restored)return s;if(!s.cell&&near(s,w.items.cell))return {...s,cell:true,note:"Cell recovered. Return to the heater."};if(s.cell&&near(s,w.items.heater))return {...s,restored:true,note:"Heat restored. Pass the relay!"};return {...s,note:"Move closer to the power cell or heater."}}
 function ray(x,z,dx,dz){let mx=Math.floor(x),mz=Math.floor(z),ddx=dx===0?Infinity:Math.abs(1/dx),ddz=dz===0?Infinity:Math.abs(1/dz),sx=dx<0?-1:1,sz=dz<0?-1:1;let tx=dx===0?Infinity:(dx<0?x-mx:mx+1-x)*ddx,tz=dz===0?Infinity:(dz<0?z-mz:mz+1-z)*ddz;let dist=0,side=0;for(let i=0;i<80;i++){if(tx<tz){dist=tx;tx+=ddx;mx+=sx;side=0}else{dist=tz;tz+=ddz;mz+=sz;side=1}if(solid(mx,mz))return {dist:Math.max(.0001,dist),side,x:mx,z:mz};}return {dist:80,side,x:mx,z:mz}}
 return {world:w,solid,legal,climate,near,spawn,step,interact,ray};
};if(typeof module==="object"&&module.exports)module.exports=createEngine;else root.RelayEngine=createEngine(root.RelayWorld);})(globalThis);
