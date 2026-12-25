import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const page=readFileSync(new URL('../app/launch/page.tsx',import.meta.url),'utf8');
const layout=readFileSync(new URL('../app/layout.tsx',import.meta.url),'utf8');
const literal=page.match(/const marketingTagManagerScript = (`[\s\S]*?`);/)[1];
const script=vm.runInNewContext(literal);
function setup(hostname='thematernitymethod.com',pathname='/launch'){
 const loaded=[],dataLayer=[{event:'existing-analytics'}];
 const context={location:{hostname,pathname},window:{dataLayer},document:{
  getElementById(id){return loaded.find(s=>s.id===id)||null},
  createElement(name){return {name}},head:{appendChild(s){loaded.push(s)}}
 }};
 return {loaded,dataLayer,run:()=>vm.runInNewContext(script,context)};
}
test('the marketing container loads exactly once with the supplied ID and preserves the data layer',()=>{
 const s=setup();s.run();s.run();
 assert.equal(s.loaded.length,1);
 assert.equal(s.loaded[0].src,'https://www.googletagmanager.com/gtm.js?id=GTM-KWR26NHN');
 assert.equal(s.loaded[0].async,true);
 assert.equal(s.dataLayer[0].event,'existing-analytics');
 assert.equal(s.dataLayer[1].event,'gtm.js');
 assert(Number.isFinite(s.dataLayer[1]['gtm.start']));
 const www=setup('www.thematernitymethod.com','/launch/');www.run();assert.equal(www.loaded.length,1);
});
test('the container is restricted to production public marketing and leaves existing analytics untouched',()=>{
 for(const [host,path] of [['thematernitymethod.com','/login'],['thematernitymethod.com','/video-lessons'],['thematernitymethod.com','/reset-password'],['thematernitymethod.com','/dashboard'],['preview.vercel.app','/launch']]){
  const s=setup(host,path);s.run();assert.equal(s.loaded.length,0);assert.equal(s.dataLayer.length,1);
 }
 assert.match(page,/process\.env\.NODE_ENV === 'production'/);
 assert.match(page,/strategy="afterInteractive"/);
 assert.doesNotMatch(layout,/GTM-KWR26NHN/);
 assert.match(layout,/G-T4LJK428NN/);
});