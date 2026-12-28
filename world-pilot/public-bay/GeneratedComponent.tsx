import React,{useEffect,useState,useRef} from "react"
import "./bay.css"
const api="https://nxwcbaomhbypwdrjttuw.supabase.co/rest/v1/rpc/awr_bay01"
const key="sb_publishable_Y3vvCS8zWPr-MKZ8pnXrLw__XVqvnm9"
const work=[["forest","Посадить сосну","Сосны","Новая сосна укоренилась на берегу."],["pier","Уложить доску","Доски","Причал стал длиннее."],["light","Зажечь огонь","Огни","Ещё один огонь указывает путь домой."]] as const
type Job=typeof work[number][0]
type State=Record<Job,number>
const seq=(n:number)=>Array.from({length:n},(_,i)=>i)
function Shore({v}:{v:State}){
return <svg className="water" viewBox="0 0 400 285" role="img" aria-label="Полосатый маяк у причала на фоне гор. Вклады гостей меняют берег.">
<defs>
<linearGradient id="sky" x2="0" y2="1"><stop stopColor="#102d4c"/><stop offset=".53" stopColor="#5689a4"/><stop offset="1" stopColor="#ffba8d"/></linearGradient>
<linearGradient id="sea" x2="0" y2="1"><stop stopColor="#39889c"/><stop offset="1" stopColor="#0d2940"/></linearGradient>
<linearGradient id="beam"><stop stopColor="#fff5c3" stopOpacity="0"/><stop offset="1" stopColor="#fff5c3" stopOpacity=".78"/></linearGradient>
<radialGradient id="halo"><stop stopColor="#ffed99"/><stop offset="1" stopColor="#ffb550" stopOpacity="0"/></radialGradient>
<g id="tree"><path d="M-1 0v-10" stroke="#13283c" strokeWidth="3"/><path d="M0 -37L-9 -12H-6L-12 -4H12L6 -12H9Z" fill="#103b45"/><path d="M0 -37L9 -12H6L12 -4H0Z" fill="#195564"/></g>
</defs>
<rect width="400" height="183" fill="url(#sky)"/>
{seq(56).map(i=><circle key={i} cx={(i*71)%400} cy={8+i*i%94} r={i%4===0?1.25:.6} fill="#e1fcff" opacity=".8"/>)}
<circle cx="92" cy="82" r="52" fill="url(#halo)" opacity=".55"/><circle cx="92" cy="82" r="23" fill="#fff0cc"/>
<path d="M0 104L55 139L83 123L135 157L222 114L280 158L346 96L400 137V185H0" fill="#46687e"/>
<path d="M0 125L49 153L62 142L115 178L180 151L225 169L320 139L349 153L400 119V188H0" fill="#21455c"/>
<path d="M0 178H400V285H0Z" fill="url(#sea)"/>
{seq(80).map(i=><path key={i} d={'M'+(i*59%400)+' '+(182+i*i%103)+' h'+(5+i%25)} stroke={i%5===0?'#ffd3a0':'#91e0e0'} opacity=".34"/>)}
<path d="M0 185L90 205L168 202L215 177L327 158L400 166V229L323 249L235 229L157 221L82 233L0 225Z" fill="#10293b"/>
<path d="M0 173L93 196L166 193L225 168L323 154L400 163V207L317 223L222 207L120 213L0 205Z" fill="#477a73"/>
{seq(7+Math.min(v.forest,26)).map(i=><use key={i} href="#tree" transform={'translate('+(i%2?12+i*31%114:308+i*37%91)+' '+(i%2?192+i%13:166+i*11%38)+') scale('+(0.5+(i*7%12)/14)+')'}/>)}
<path d="M259 63L0 20V115Z" fill="url(#beam)"/>
<path d="M245 78H273L285 188H232Z" fill="#f3e7d4"/>
<path d="M243 96L277 108L279 131L240 118ZM237 144L282 160L284 182L235 165Z" fill="#e96250"/>
<path d="M259 78H273L285 188H259Z" fill="#193047" opacity=".19"/>
<path d="M237 76H281M241 51L259 39L277 51Z" stroke="#132f42" strokeWidth="6" fill="#ea7253"/>
<rect x="246" y="52" width="26" height="21" fill="#ffdf84" stroke="#193347" strokeWidth="4"/>
<circle cx="259" cy="63" r="33" fill="url(#halo)"/><path d="M251 188V169Q259 161 267 169V188Z" fill="#18384b"/>
<path d="M165 199V175H212V199Z" fill="#c8644a"/><path d="M155 175L188 154L221 175Z" fill="#122d43"/><path d="M174 184h10m6 0h10" stroke="#ffdb7b" strokeWidth="7"/>
{seq(6+Math.min(v.pier,16)).map(i=><path key={i} d={'M'+(226-5*i)+' '+(201+3.6*i)+' h'+(30+i)+' l-4 3 h-'+(30+i)+'Z'} fill="#cf9465"/>)}
{seq(Math.min(v.light,14)).map(i=><g key={i} transform={'translate('+(i%2?273+i*8:210-i*13)+' '+(204+i%4*4)+')'}><path d="M0 0v-14" stroke="#0e2438" strokeWidth="3"/><circle cy="-14" r="14" fill="url(#halo)"/><circle cy="-14" r="3" fill="#ffea90"/></g>)}
<g transform="translate(103 183)"><path d="M-31 0H30L21 10H-20Z" fill="#142c43"/><path d="M0-41V0" stroke="#142c43" strokeWidth="2"/><path d="M-3 -38V-3H-24ZM3 -30L22 -3H3Z" fill="#ffe1ae"/></g>
</svg>}
export const GeneratedComponent=()=>{
 const [v,set]=useState<State|null>(null),[job,pick]=useState<Job>("forest"),[busy,lock]=useState(false),[wait,tick]=useState(0),[msg,say]=useState("Получаем сводку…")
 const pending=useRef(false)
 async function send(task:Job|"read"){
 if(pending.current)return
 pending.current=true; lock(true)
 const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),9000)
 try{
 const res=await fetch(api,{method:"POST",credentials:"omit",referrerPolicy:"no-referrer",signal:abort.signal,headers:{apikey:key,"Content-Type":"application/json"},body:JSON.stringify({task})})
 if(!res.ok)throw Error()
 const a=await res.json()
 if(!work.every(([k])=>Number.isInteger(a[k])&&a[k]>=0&&a[k]<=1000))throw Error()
 set(a);tick(Math.max(0,Math.min(15,Number(a.wait)||0)))
 say(task==="read"?"Сводка с общего берега обновлена.":a.accepted?work.find(w=>w[0]===task)![3]:"Бухта занята или участок заполнен.")
 }catch{say(task==="read"?"Нет связи. Нажми «Обновить».":"Ответ не получен. Обнови сводку перед повтором.");if(task!=="read")set(null)}
 finally{clearTimeout(timer);pending.current=false;lock(false)}
 }
 useEffect(()=>{void send("read")},[])
 useEffect(()=>{if(wait>0){const t=setTimeout(()=>tick(x=>x-1),1000);return ()=>clearTimeout(t)}},[wait])
 const n=v?v.forest+v.light+v.pier:0
 return <main className="awr"><article>
 <header><b>✦　AI WORLD RELAY</b><button onClick={()=>send("read")} disabled={busy}>↻ Обновить</button></header>
 <h1>Открытая бухта</h1><p>Первый маяк　·　Общий берег</p>
 <figure><Shore v={v||{forest:0,pier:0,light:0}}/><figcaption>{v?'Вкладов в бухту · '+n:'Бухта · эскиз'}</figcaption></figure>
 <h2>Что добавим на берегу?</h2>
 <section>{work.map(([k,,title],i)=><button key={k} aria-pressed={job===k} onClick={()=>pick(k)}><span>{['♧','▤','✦'][i]}</span>{title}<strong>{v?v[k]:'—'}</strong></button>)}</section>
 <button className="give" disabled={busy||!v||wait>0||v[job]>=1000} onClick={()=>send(job)}>{busy?'Связь с маяком…':!v?'Нет связи':v[job]>=1000?'Участок заполнен':wait?'Новый вклад через '+wait+' с':work.find(w=>w[0]===job)![1]}</button>
 <p role="status">{msg}</p>
 <details><summary>Как устроен общий берег</summary>Три вспышки маяка привели корабль в бухту. Теперь берег обустраивают гости. Для всех действует одна очередь — один вклад за 15 секунд. Видимых объектов на карте меньше, чем мест в счётчике. Лимит каждого вида — 1000. Обнови сводку, чтобы увидеть работу других гостей. Приложение передаёт только выбранное действие. Личные миры сюда не загружаются.</details>
 </article></main>
}