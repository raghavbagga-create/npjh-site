import {build} from 'esbuild';
import {buildStudio} from './build-studio.mjs';
import postcss from 'postcss';
import tailwindcss from '@tailwindcss/postcss';
import {readFile,writeFile,mkdir,copyFile} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import {createHash} from 'node:crypto';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');process.chdir(root);
const hash=s=>createHash('sha256').update(s).digest('hex').slice(0,12);
await mkdir('.build',{recursive:true});await mkdir('dist/assets',{recursive:true});await mkdir('dist/images',{recursive:true});
for(const name of ['hero-necklace.jpeg','gold-heirlooms.jpeg','diamond-earring.png','gold-jewellery.png','logo-mark.png','favicon.png'])await copyFile('images/'+name,'dist/images/'+name);
for(const name of ['robots.txt','sitemap.xml'])await copyFile(name,'dist/'+name);
await mkdir('dist/enquiry-studio',{recursive:true});
for(const name of ['index.html','styles.css','app.js','controller.js','integrations.js','model.mjs'])await copyFile('source/enquiry-studio/'+name,'dist/enquiry-studio/'+name);
const combinedCss=await readFile("source/bespoke.css","utf8");
await mkdir("dist/files",{recursive:true});
const assets={
  "concept-0.webp": "003418040b599fe749362617cce49a751b366fc52500cc6e3a84b97a5cd84782",
  "concept-1.webp": "df10d7d0a93e28e4687ec5e23bd1224c4561b307abd52734b65397d73fdab2ab",
  "concept-2.webp": "cf3461232e37980ed6b8e87bd4da86e43c948abd6ba4227ee8f38cdad7cccf15",
  "concept-3.webp": "6d87f1cb83abc091c093c2ed557230989a83ef3cfb40e86a4cde078d0676f9b2",
  "concept-4.webp": "98afc076abc70f12831aaa47683bc24a74d4efe14fe1b85c208351f60c6d5adf",
  "npjh-logo-header.png": "e686cd2868ec261288d35ba75bff7d684ae4b700ae1d85cbeaa2dd69a7a1e07e",
  "hero-necklace.jpeg": "0a063398a7c5278fc54f0ab28d13fbd726e70d12ab74ad7b838183ce51086d39",
  "gold-choker.jpeg": "c95499fe0b56a52542bfa4c4b5a6a87495b141903241feaf03d26a91975f309a",
  "diamond-earring.png": "d475e53af0ffa0b12500c61bb5333c6cb8a0366f07aceaf6480ef2c6a8309bb3",
  "gold-jewellery.png": "0cee761116717efd1ce0142cb3c77a3f12778bd0edbd770379cd36b6f91b95f9",
  "files/cormorant-garamond-latin-500-italic.woff2": "4fb55a7a6d564d428061fe12c82c896264bcc8b7f0b52840bf88e0db5b91256f",
  "files/cormorant-garamond-latin-500-normal.woff2": "8197bf53615ddc8c423f444c7f0eec63b7fa0ba093fcfbec60dfdd28429b0fc8",
  "LICENSE": "732f37009943e7f4378cf37113c9bcc4716af002a8583511aa91ed5d37683e73"
};
await Promise.all(Object.entries(assets).map(async ([file,digest])=>{
 const response=await fetch("https://nu-punjab-bespoke-studio.raghavbagga774535.chatgpt.site/"+file,{signal:AbortSignal.timeout(30000)});
 const bytes=Buffer.from(await response.arrayBuffer());
 if(!response.ok||createHash("sha256").update(bytes).digest("hex")!==digest)throw Error("Check studio asset: "+file);
 await writeFile("dist/"+file,bytes);
}));
const cssName=`jewellery-${hash(combinedCss)}.css`;await writeFile('dist/assets/'+cssName,combinedCss);
const js=await build({stdin:{contents:"import React from 'react';import {hydrateRoot} from 'react-dom/client';import Page from './bespoke';hydrateRoot(document.getElementById('app'),<Page/>);",loader:'tsx',resolveDir:resolve('source')},bundle:true,write:false,format:'esm',platform:'browser',minify:true,jsx:'automatic',tsconfig:'tsconfig.json',target:['es2020'],define:{'process.env.NODE_ENV':'"production"'}});
const jsBytes=js.outputFiles[0].contents,jsName=`jewellery-${hash(jsBytes)}.js`;await writeFile('dist/assets/'+jsName,jsBytes);
await build({entryPoints:['source/bespoke.tsx'],bundle:true,outfile:'.build/render.cjs',platform:'node',format:'cjs',packages:'external',jsx:'automatic',tsconfig:'tsconfig.json'});
const require=createRequire(import.meta.url),React=require('react'),{renderToString}=require('react-dom/server'),Home=require(resolve('.build/render.cjs')).default;
const content=renderToString(React.createElement(Home)),head=await readFile('source/head.html','utf8');
await writeFile('dist/index.html',`<!doctype html><html lang="en"><head>${head}<link rel="stylesheet" href="/assets/${cssName}"></head><body><div id="app">${content}</div><script type="module" src="/assets/${jsName}"></script></body></html>`);
await build({entryPoints:['source/functions/site-gold-rates.ts'],outfile:'netlify/functions/site-gold-rates.js',bundle:true,platform:'node',format:'cjs',external:['./gold-rate.js'],target:'node22',tsconfig:'tsconfig.json'});
console.log(JSON.stringify({status:'built',html:'dist/index.html',css:'dist/assets/'+cssName,js:'dist/assets/'+jsName}));
await build({entryPoints:['source/functions/save-enquiry.mjs'],outfile:'netlify/functions/save-enquiry.mjs',bundle:true,platform:'node',format:'esm',target:'node22'});

await mkdir('dist/bridal-jewellery',{recursive:true});
await copyFile('source/bridal.html','dist/bridal-jewellery/index.html');
