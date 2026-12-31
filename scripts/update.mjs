import { readFile, writeFile } from "node:fs/promises";
const root=new URL("../",import.meta.url), config=JSON.parse(await readFile(new URL("data/routes.json",root),"utf8")), now=new Date().toISOString();
const checks=[
  {id:"bataanTransit",url:"https://www.bataantransitph.com/destinations",needles:["Balanga - Cubao","Mariveles - Avenida","Mariveles - La Union"]},
  {id:"genesis",url:"https://www.genesistransportserviceinc.com/",needles:["Balanga, Bataan - Avenida","Balanga, Bataan - PITX","Mariveles, Bataan - Cubao"]}
];
const sources={};
for(const source of checks){try{const response=await fetch(source.url,{headers:{accept:"text/html","user-agent":"Sakay-Bataan/1.0 (public route directory)"},signal:AbortSignal.timeout(25000)});if(!response.ok)throw new Error(`HTTP ${response.status}`);const html=await response.text();const missing=source.needles.filter(needle=>!html.includes(needle));sources[source.id]={status:missing.length?"unknown":"ok",checkedAt:now,missing,sourceUrl:source.url};console.log(`${source.id}: ${missing.length?"route text needs review":"expected route text found"}`)}catch(error){sources[source.id]={status:"unknown",checkedAt:now,missing:source.needles,error:String(error?.message||error).slice(0,180),sourceUrl:source.url};console.error(`${source.id}: ${sources[source.id].error}`)}}
await writeFile(new URL("data/status.json",root),JSON.stringify({checkedAt:now,sources},null,2)+"\n");
await writeFile(new URL("data/routes.js",root),`globalThis.SAKAY_ROUTES=${JSON.stringify(config)};\n`);
await writeFile(new URL("data/status.js",root),`globalThis.SAKAY_STATUS=${JSON.stringify({checkedAt:now,sources})};\n`);
if(Object.values(sources).some(source=>source.status!=="ok"))process.exitCode=1;
