import {mkdir,writeFile} from 'node:fs/promises';
const dir='public/assets/fonts';await mkdir(dir,{recursive:true});
const response=await fetch('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=DM+Sans:wght@400;500;600&display=swap',{headers:{'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'},signal:AbortSignal.timeout(25000)});if(!response.ok)throw Error(response.status);const css=await response.text();
await writeFile('.gravitas/sessions/portfolio-v7-mineral/google-fonts-original.css',css);
const blocks=[...css.matchAll(/(?:\/\* ([^*]+) \*\/\s*)?@font-face\s*\{([^}]+)\}/g)].filter(m=>!m[1]||m[1].trim()==='latin');
let local='/* Self-hosted, unmodified Google Fonts. Licenses are included beside these files. */\n';
const downloads=new Map();
for(const [, ,body]of blocks){const family=body.match(/font-family:\s*'([^']+)'/)[1],weight=body.match(/font-weight:\s*([^;]+)/)[1];const url=body.match(/url\(([^)]+)\)/)[1];const extension=url.includes('.woff2')?'woff2':'ttf';const name=downloads.get(url)||family.toLowerCase().replaceAll(' ','-')+'-'+weight+'.'+extension;if(!downloads.has(url)){const res=await fetch(url,{signal:AbortSignal.timeout(25000)});if(!res.ok)throw Error(res.status);const bytes=new Uint8Array(await res.arrayBuffer());await writeFile(dir+'/'+name,bytes);downloads.set(url,name);console.log(name,bytes.length);}local+='@font-face {\n'+body.replace(url,'./'+name)+'}\n';}
await writeFile(dir+'/fonts.css',local);
for(const family of ['barlowcondensed','dmsans']){const r=await fetch(`https://raw.githubusercontent.com/google/fonts/main/ofl/${family}/OFL.txt`,{signal:AbortSignal.timeout(25000)});if(!r.ok)throw Error(r.status);await writeFile(`${dir}/${family}-OFL.txt`,await r.text());}
