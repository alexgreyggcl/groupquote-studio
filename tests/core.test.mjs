import test from 'node:test';import assert from 'node:assert/strict';import {calculate,brief,sample} from '../src/core.mjs';
const cas=(name,p,check)=>test(name,()=>check(calculate({...sample,...p})));
cas('sample math: 25 garments, integer cents, margin',{},r=>{assert.equal(r.quantity,25);assert.equal(r.base,53000);assert.equal(r.each,2945);assert.equal(r.subtotal,73625);assert.equal(r.paymentFee,2209);assert.equal(r.contribution,18416);assert.ok(r.actualMargin>=25)});
cas('budget shortfall',{budget:10},r=>assert.ok(r.budgetGap<0));
cas('deadline risk',{eventDays:5},r=>assert.equal(r.deadline,'risk'));
cas('tight deadline',{eventDays:13},r=>assert.equal(r.deadline,'tight'));
cas('real buffer',{eventDays:20},r=>assert.equal(r.deadline,'buffer'));
cas('confirmations do not bypass budget',{art:true,rights:true,confirmed:true,budget:1},r=>assert.equal(r.ready,false));
cas('all checks and budget',{art:true,rights:true,confirmed:true},r=>assert.equal(r.ready,true));
cas('no false readiness',{art:true,rights:true,confirmed:false},r=>assert.equal(r.ready,false));
cas('round-up protects target',{sizes:[1,0,0,0,0,0,0,0,0],unit:0.01,setup:0,shipping:0},r=>assert.ok(r.actualMargin>=25));
for(const [name,p] of [['negative quantity',{sizes:[-1,0,0,0,0,0,0,0,0]}],['empty',{sizes:Array(9).fill(0)}],['fractional',{sizes:[0.5,0,0,0,0,0,0,0,0]}],['invalid cost',{unit:-1}],['NaN',{unit:'abc'}],['missing',{shipping:''}],['bad duration',{leadMin:20,leadMax:10}],['fee invalid',{fee:100}],['too many',{sizes:Array(9).fill(1000)}]])test(name,()=>assert.throws(()=>calculate({...sample,...p})));
test('customer brief omits internal costs and margin',()=>{const s=brief(sample,calculate(sample));assert.match(s,/DRAFT QUOTE/);assert.doesNotMatch(s,/530\.00|25%|setup|margin/i);assert.match(s,/not an order/i)});
test('Spanish quote safe no commitments',()=>assert.match(brief(sample,calculate(sample),'es'),/No es pedido/));

test('all-zero cost has no NaN margin',()=>assert.equal(calculate({...sample,unit:0,setup:0,shipping:0}).actualMargin,0));
