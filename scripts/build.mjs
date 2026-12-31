import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
const root=new URL("../",import.meta.url), out=new URL("_site/",root);
await mkdir(out,{recursive:true});
for(const path of ["index.html","assets","data/config.js","data/routes.js","data/status.js","data/routes.json","data/status.json"]){await cp(new URL(path,root),new URL(path,out),{recursive:true});}
const config=JSON.parse(await readFile(new URL("data/routes.json",root),"utf8")),status=JSON.parse(await readFile(new URL("data/status.json",root),"utf8"));
await writeFile(new URL("data/routes.js",out),`globalThis.SAKAY_ROUTES=${JSON.stringify(config)};\n`);
await writeFile(new URL("data/status.js",out),`globalThis.SAKAY_STATUS=${JSON.stringify(status)};\n`);
console.log(`Built ${config.routes.length} listed routes in ${out.pathname}`);
