import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const folder=new URL('../public/demos/copper-city/',import.meta.url);
const read=name=>fs.readFileSync(new URL(name,folder),'utf8');
const source=read('assistant.js');
const sandbox={module:{exports:{}}};
vm.runInNewContext(source,sandbox);
const {resolve,classify,options}=sandbox.module.exports;
const context={serviceZips:['13440','13441','13442','13363'],snowAvailable:true,coverage:'unchecked'};
test('all preloaded options resolve to curated replies',()=>{
 for(const [id,label] of Object.entries(options))assert.ok(resolve(label,context,id),id);
});
test('three route personalities and their coverage illustrations',()=>{
 for(const [q,name] of [['Hawkins Corners Road','cheeto'],['Potter Road','cheech'],['Floyd Avenue','chong']]){
   const a=resolve(q,{...context,askRoute:true});assert.equal(a.speaker,name);assert.equal(a.coverage,'likely');assert.equal(a.maps[0],name);assert.match(a.text,/eligibility still needs confirmation/);assert.ok(fs.statSync(new URL(name+'-route.png',folder)).size>0);
 }
 const all=resolve(options.routes,context,'routes');assert.equal(all.maps.length,3);
});
test('shared coverage, known town, out-of-area and commercial checks',()=>{
 assert.equal(resolve('New Delta Terrace',context).intent,'overlap');
 assert.equal(resolve('Rome',context).coverage,'area');
 assert.equal(resolve('Lee Center',context).coverage,'area');
 assert.equal(resolve('Utica',context).coverage,'outside');
 assert.equal(resolve('13401',context).coverage,'outside');
 assert.equal(resolve('commercial property',context).intent,'nonresidential');
});
test('price gate and simulated lead handoff only after eligible area',()=>{
 assert.ok(!resolve(options.price,context,'price').action);
 assert.equal(resolve(options.price,{...context,coverage:'likely',speaker:'chong'},'price').action,'estimate');
 assert.equal(resolve(options.ready,{...context,coverage:'area'},'ready').action,'estimate');
 assert.equal(resolve('my account',context).action,'contact');
});
test('free text, personal details, and unknown wording are handled locally',()=>{
 assert.equal(classify('when are you on your way?',context),'arrival');
 assert.equal(classify('I own a snowblower',context),'diy');
 assert.equal(classify('demo@example.com',context),'private');
 assert.equal(classify('What happens upon conveyance of the residence?',context),null);
});
test('demo has no network, storage, analytics, or production inquiry targets',()=>{
 assert.doesNotMatch(source,/\bfetch\s*\(|localStorage|sessionStorage|XMLHttpRequest|analyticsEnabled|config\.endpoint|mailto:|https?:\/\//);
 assert.match(read('chat.html'),/connect-src 'none'/);
 assert.match(read('chat.html'),/form-action 'none'/);
 assert.match(read('index.html'),/connect-src 'none'/);
 assert.match(read('index.html'),/form-action 'none'/);
 assert.match(read('index.html'),/frame-src 'none'/);
 assert.match(read('index.html'),/data-ccl-chat data-open="true" data-standalone="true"/);
 assert.match(read('index.html'),/data-ccl-loading/);
 assert.doesNotMatch(read('index.html'),/<iframe\b/);
 assert.equal((read('index.html').match(/data-demo-question=/g)||[]).length,4);
 assert.doesNotMatch(read('index.html'),/allow-same-origin|allow-forms|allow-popups/);
});
