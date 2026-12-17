import {getStore} from '@netlify/blobs';
import {createHash} from 'node:crypto';
const reply=status=>Response.json({saved:status===201},{status,headers:{'Cache-Control':'no-store'}});
export default async function handler(request){
 if(request.method!=='POST')return reply(405);
 if(!['https://nupunjabjewelleryhouse.com','https://www.nupunjabjewelleryhouse.com'].includes(request.headers.get('origin'))||request.headers.get('x-studio')!=='1')return reply(403);
 if(Number(request.headers.get('content-length'))>5500000)return reply(413);
 let f;try{f=await request.formData()}catch{return reply(400)}
 const id=f.get('id'),details=f.get('details'),file=f.get('photo');
 if(!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(id)||f.get('consent')!=='yes'||typeof details!=='string'||!details.trim()||details.length>4000)return reply(400);
 const name=String(f.get('Name')||'').trim(),mobile=String(f.get('Mobile')||'').trim(),email=String(f.get('Email')||'').trim();
 if(!name||name.length>70||!/^\+?[0-9]{7,15}$/.test(mobile.replaceAll(' ',''))||email.length>120)return reply(400);
 try{
 const store=getStore('customer-enquiries'),createdAt=new Date().toISOString();
 let photo=null;
 if(file?.size){
 if(file.size>5242880)return reply(413);
 const bytes=Buffer.from(await file.arrayBuffer());
 const ext=bytes.subarray(0,3).toString('hex')==='ffd8ff'?'jpg':bytes.subarray(0,8).toString('hex')==='89504e470d0a1a0a'?'png':null;
 if(!ext)return reply(400);
 photo='references/'+id+'.'+ext;
 await store.set(photo,bytes,{onlyIfNew:true,metadata:{createdAt}});
 }
 const fingerprint=createHash('sha256').update(JSON.stringify([name,mobile,email,details,photo])).digest('hex');
 const key=id+'.json';
 await store.setJSON(key,{id,name,mobile,email,details,photo,createdAt,status:'New',source:'bespoke-studio',consent:{accepted:true,purpose:'Store enquiry and reference photo to reply'},fingerprint},{onlyIfNew:true,metadata:{createdAt}});
 const record=await store.get(key,{type:'json',consistency:'strong'});
 return reply(record?.fingerprint===fingerprint?201:409);
 }catch{return reply(503)}
}
export const config={rateLimit:{windowLimit:10,windowSize:60,aggregateBy:['ip','domain'],action:'rate_limit'}};