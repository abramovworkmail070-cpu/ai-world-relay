// Cache only this world shell, never credentials, API calls or snapshots.
const scope=self.registration.scope;
const page=new URL("index.html",scope).href;
const name="awr.genesis.005.shell-v1:"+scope;
self.addEventListener("install",event=>event.waitUntil((async()=>{
 const response=await fetch(page,{cache:"no-store",redirect:"error",credentials:"omit"});
 if(!response.ok||!response.headers.get("content-type")?.includes("text/html")||!(await response.clone().text()).includes('<title>Genesis 05 · Вахта у маяка</title>'))throw Error("Invalid world shell");
 await (await caches.open(name)).put(page,response)
})()));
self.addEventListener("fetch",event=>{
 if(event.request.method!=="GET"||![page,scope].includes(event.request.url))return;
 event.respondWith((async()=> (await (await caches.open(name)).match(page))||fetch(event.request))())
});
