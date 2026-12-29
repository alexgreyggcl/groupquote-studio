import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {createHash} from 'node:crypto';import {runInNewContext} from 'node:vm';
const read=()=>readFileSync('dist/index.html','utf8'),script=html=>html.match(/<script>([\s\S]*?)<\/script>/)[1];
test('built file contains valid CSP script and style hash',()=>{let h=read();for(const body of [script(h),h.match(/<style>([\s\S]*?)<\/style>/)[1]])assert.ok(h.includes('sha256-'+createHash('sha256').update(body).digest('base64')));assert.ok(h.includes("connect-src 'none'"));assert.doesNotMatch(h,/<script[^>]+src=|<link[^>]+href=/i)});
test('app binds form, updates totals, rejects invalid values, translates',()=>{
 const elements=new Map(),make=()=>({value:'',checked:false,textContent:'',className:'',disabled:false,dataset:{},events:{},children:[],addEventListener(k,fn){this.events[k]=fn},setAttribute(k,v){this[k]=v},append(...args){this.children.push(...args)},click(){}});
 for(const [,id] of read().matchAll(/ id="([^"]+)"/g))elements.set(id,make());
 const doc={documentElement:{lang:'en'},createElement:()=>make(),getElementById:id=>elements.get(id),querySelectorAll:()=>[]};
 // Track IDs from dynamically appended size inputs exactly as a normal browser does.
 elements.get('sizeGrid').append=function(l){elements.set(l.children[0].id,l.children[0]);this.children.push(l)};
 runInNewContext(script(read()),{document:doc,Intl,Blob,URL,navigator:{clipboard:{writeText:async()=>{}}},setTimeout});
 assert.equal(elements.get('qty').textContent,25);assert.equal(elements.get('subtotal').textContent,'$736.25');assert.equal(elements.get('download').disabled,false);
 elements.get('eventDays').value='1';elements.get('quoteForm').events.input();assert.match(elements.get('deadlineFlag').textContent,/risk/);
 elements.get('unit').value='-1';elements.get('quoteForm').events.input();assert.equal(elements.get('download').disabled,true);assert.ok(elements.get('error').textContent);
 elements.get('reset').events.click();assert.equal(elements.get('download').disabled,false);
 elements.get('lang').events.click();assert.equal(doc.documentElement.lang,'es');assert.match(elements.get('brief').textContent,/BORRADOR/);
});
