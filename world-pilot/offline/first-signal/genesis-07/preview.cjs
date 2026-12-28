// Run from the checkout with Node 22+. Only stages files locally. No upload.
const fs=require("node:fs"),path=require("node:path"),os=require("node:os"),assert=require("node:assert/strict");
const read=name=>fs.readFileSync(path.join(__dirname,name),"utf8");
require("node:child_process").execFileSync(process.execPath,[path.join(__dirname,"test.cjs")],{stdio:"inherit"});
const name="Дмитрий Абрамов";
const page=read("index.html").replaceAll(name,"Дмитрий");
assert(page.includes('id="bring04"')&&!page.includes("Абрамов"));
const sw=read("sw.js");
const root=fs.mkdtempSync(path.join(os.tmpdir(),"awr07-"));
const out=path.join(root,"genesis-07");
fs.mkdirSync(out);
fs.writeFileSync(path.join(out,"index.html"),page);
fs.writeFileSync(path.join(out,"sw.js"),sw);
fs.writeFileSync(path.join(root,"_headers"),"/*\n  X-Robots-Tag: noindex, nofollow, noarchive\n  Referrer-Policy: no-referrer\n  X-Content-Type-Options: nosniff\n  X-Frame-Options: DENY\n  Cache-Control: no-cache\n");
console.log("PREVIEW_DIR",root);
