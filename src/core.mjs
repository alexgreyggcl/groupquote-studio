export const SIZES=['XS','S','M','L','XL','2XL','3XL','4XL','5XL'];
export const sample={project:'Community team',product:'Team jersey',color:'#173e53',sizes:[0,4,8,8,4,1,0,0,0],unit:18,setup:35,shipping:45,fee:3,margin:25,budget:800,leadMin:7,leadMax:12,eventDays:15,art:false,rights:false,confirmed:false};
const n=(v,min,max,label,whole=false)=>{if(v===''||v===null||v===undefined||!Number.isFinite(Number(v)))throw Error(label);const x=Number(v);if(x<min||x>max||(whole&&!Number.isInteger(x)))throw Error(label);return x};
export const dollars=x=>Math.round(n(x,0,100000,'Invalid amount')*100);
export function calculate(p){
 if(!p||!Array.isArray(p.sizes)||p.sizes.length!==SIZES.length)throw Error('Size counts required');
 const sizes=p.sizes.map(v=>n(v,0,1000,'Invalid quantity',true)),quantity=sizes.reduce((a,b)=>a+b,0);
 if(!quantity||quantity>5000)throw Error('Enter 1–5,000 garments');
 const unit=dollars(p.unit),setup=dollars(p.setup),shipping=dollars(p.shipping),fee=Math.round(n(p.fee,0,20,'Fee must be between 0 and 20')*100),margin=Math.round(n(p.margin,0,70,'Margin must be between 0 and 70')*100),budget=dollars(p.budget);
 if(fee+margin>=10000)throw Error('Fee and margin cannot total 100%');
 const leadMin=n(p.leadMin,0,365,'Invalid lead time',true),leadMax=n(p.leadMax,leadMin,365,'Maximum lead time must be ≥ minimum',true),eventDays=n(p.eventDays,0,365,'Invalid event date',true);
 const base=unit*quantity+setup+shipping;
 // Margin is contribution/quoted subtotal, after the editable percentage fee. Taxes and other overhead excluded.
 const floor=Math.ceil(base*10000/(10000-fee-margin));
 // Price in cents per garment; rounding upward protects target contribution.
 let each=Math.ceil(floor/quantity),subtotal=each*quantity,paymentFee=Math.ceil(subtotal*fee/10000),contribution=subtotal-base-paymentFee;
 while(contribution*10000<subtotal*margin){each++;subtotal=each*quantity;paymentFee=Math.ceil(subtotal*fee/10000);contribution=subtotal-base-paymentFee}
 const budgetGap=budget-subtotal, daysGap=eventDays-leadMax;
 return {sizes,quantity,base,each,subtotal,paymentFee,contribution,actualMargin:subtotal===0?0:100*contribution/subtotal,budgetGap,daysGap,deadline:daysGap<0?'risk':daysGap<3?'tight':'buffer',ready:!!p.art&&!!p.rights&&!!p.confirmed&&budgetGap>=0&&daysGap>=0};
}
export function brief(p,r,lang='en'){
 const es=lang==='es',clean=v=>String(v??'').replace(/[\u0000-\u001f]/g,' ').trim().slice(0,80);
 return [(es?'BORRADOR DE COTIZACIÓN':'DRAFT QUOTE'),clean(p.project)||'—',clean(p.product)||'—',
 (es?'Cantidad':'Quantity')+': '+r.quantity,
 SIZES.map((s,i)=>r.sizes[i]?s+': '+r.sizes[i]:null).filter(Boolean).join(' · '),
 (es?'Precio ilustrativo por unidad':'Illustrative price per unit')+': $'+(r.each/100).toFixed(2),
 (es?'Subtotal antes de impuestos':'Subtotal before tax')+': $'+(r.subtotal/100).toFixed(2),
 (es?'Plazo estimado en días (no garantizado)':'Estimated days (not guaranteed)')+': '+p.leadMin+'–'+p.leadMax,
 es?'No es pedido, factura ni reserva. Sujeto a disponibilidad, arte aprobado, impuesto y confirmación del proveedor.':'Not an order, invoice or reservation. Subject to availability, approved artwork, tax and supplier confirmation.'].join('\n')
}
