import {getStore} from '@netlify/blobs';
import {createHash,timingSafeEqual,randomUUID} from 'node:crypto';
export const config={path:['/banner-manager','/api/festive-banner']};
const html="<!doctype html><html lang=en><meta charset=utf-8><meta name=viewport content=\"width=device-width,initial-scale=1\"><title>Festive banners | Nu Punjab</title>\n<style>body{background:#faf6ed;color:#35251d;font:16px/1.5 system-ui;margin:6vh auto;padding:0 5%;max-width:520px}header{letter-spacing:3px;color:#845625;font-size:12px}h1{font:38px Georgia}label,button{display:block;margin-top:18px}input,button{box-sizing:border-box;width:100%;padding:12px;font:inherit;background:white;border:1px solid #b4a58b;border-radius:6px}button{background:#48202b;color:white;cursor:pointer}button[type=button]{background:transparent;color:#48202b}img{max-width:100%;max-height:42vh;margin-top:16px}#msg{font-weight:bold}</style>\n<header>NU PUNJAB JEWELLERY HOUSE</header><h1>Festive banners</h1>\n<div id=current></div><img hidden id=preview alt=\"Banner preview\">\n<form id=editor>\n<label>Choose artwork · JPEG, PNG or WebP, up to 2 MB<input required type=file id=art accept=\"image/jpeg,image/png,image/webp\"></label>\n<label>Greeting for screen readers<input required id=greeting maxlength=120 placeholder=\"Happy New Year from Nu Punjab\"></label>\n<label>First day (IST)<input required type=date id=first></label>\n<label>Last day, inclusive (IST)<input required type=date id=last></label>\n<p>The homepage shows one greeting per day in each browser. Saving replaces the previous banner.</p>\n<button>Save & schedule</button><button type=button id=removeBtn>Remove banner</button></form><p role=status id=msg></p>\n<script>\nconst el=id=>document.getElementById(id), art=el('art'), pic=el('preview'), msg=el('msg');\nconst today=new Date(Date.now()+19800000).toISOString().slice(0,10);\nel('first').value=el('last').min=today;\nfunction show(src){pic.src=src;pic.hidden=false}\nart.onchange=()=>{const file=art.files[0];if(!file)return;\nif(file.size>2000000){art.value='';msg.textContent='Please choose an image under 2 MB.';return}\nshow(URL.createObjectURL(file));msg.textContent='Preview only — not yet saved.'};\nasync function send(op){\nconst data=new FormData();data.set('op',op);\nif(op==='save'){data.set('file',art.files[0]);for(const id of ['first','last','greeting'])data.set(id,el(id).value)}\ntry{\nconst res=await fetch(location.pathname,{method:'POST',headers:{'X-Banner':'1'},body:data});\nif(!res.ok)throw Error(res.status===400?'Check the artwork, greeting and dates.':'Request failed. Refresh and try again.');\nconst b=await res.json();\nel('current').textContent=b.id?(today<b.first?'Scheduled':today>b.last?'Expired':'Active')+' · '+b.first+' through '+b.last+' IST':'No banner scheduled';\nel('removeBtn').disabled=!b.id;\nif(b.id && (op!=='read'||!art.files.length)){show(b.src);for(const id of ['first','last','greeting'])el(id).value=b[id]}\nif(op!=='read'){art.value='';pic.hidden=!b.id;msg.textContent=b.id?'Banner saved.':'Banner removed.'}\n}catch(e){msg.textContent=e.message}}\nel('editor').onsubmit=e=>{e.preventDefault();send('save')};\nel('removeBtn').onclick=()=>{if(confirm('Remove the saved banner?'))send('remove')};send('read')\n</script></html>";
const digest=s=>createHash('sha256').update(s).digest();
const dateOK=s=>/^\d{4}-\d\d-\d\d$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().startsWith(s);
export default async function handler(req){
 const headers={'Cache-Control':'private, no-store','X-Robots-Tag':'noindex','X-Frame-Options':'DENY','X-Content-Type-Options':'nosniff'};
 const reply=(status,body=null,extra={})=>new Response(body,{status,headers:{...headers,...extra}});
 const json=data=>Response.json(data,{headers});
 const url=new URL(req.url);
 const store=getStore({name:'festive-banners',consistency:'strong'});
 const read=()=>store.get('current',{type:'json'});
 const today=new Date(Date.now()+19800000).toISOString().slice(0,10);
 if(url.pathname==='/api/festive-banner'){
  if(req.method!=='GET')return reply(405);
  const b=await read();
  return b?.id&&b.first<=today&&today<=b.last?json({...b,today}):reply(204);
 }
 const key=process.env.BANNER_PASSWORD;
 if(!key||key.length<16)return reply(503,'Banner manager locked. Set a password of at least 16 characters in Netlify.');
 if(!timingSafeEqual(digest(req.headers.get('authorization')||''),digest('Basic '+Buffer.from('admin:'+key).toString('base64'))))
 return reply(401,'Sign in required',{'WWW-Authenticate':'Basic realm="Nu Punjab banners", charset="UTF-8"'});
 if(req.method==='GET')return reply(200,html,{'Content-Type':'text/html;charset=utf-8',"Content-Security-Policy":"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; connect-src 'self'; form-action 'none'; frame-ancestors 'none'"});
 if(req.method!=='POST'||req.headers.get('origin')!==url.origin||req.headers.get('x-banner')!=='1')return reply(403);
 const f=await req.formData(),op=f.get('op');
 if(op==='read')return json(await read()||{});
 if(op==='remove'){await store.delete('current');return json({})}
 const first=f.get('first'),last=f.get('last'),greeting=String(f.get('greeting')||'').trim(),file=f.get('file');
 if(op!=='save'||!dateOK(first)||!dateOK(last)||last<first||last<today||!greeting||greeting.length>120||!file?.size||file.size>2000000)return reply(400);
 const bytes=Buffer.from(await file.arrayBuffer());
 const mime=bytes.subarray(0,3).toString('hex')==='ffd8ff'?'jpeg':bytes.subarray(0,8).toString('hex')==='89504e470d0a1a0a'?'png':bytes.toString('ascii',0,4)==='RIFF'&&bytes.toString('ascii',8,12)==='WEBP'?'webp':null;
 if(!mime)return reply(400);
 const b={id:randomUUID(),first,last,greeting,src:'data:image/'+mime+';base64,'+bytes.toString('base64')};
 await store.setJSON('current',b);
 return json(b);
}