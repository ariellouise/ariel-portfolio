'use strict';
const prices = {routine:75, deep:135, move:185};
const extrasPrices={oven:25,fridge:30,windows:35};
const discounts={once:0,biweekly:.1,weekly:.15};
const form=document.querySelector('#quote-form'), review=document.querySelector('#review');
const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);
function quote(){
 const d=new FormData(form), service=d.get('service'), freq=service==='routine'?d.get('frequency'):'once';
 const extras=d.getAll('extras'), base=prices[service]+Number(d.get('beds'))*20+Number(d.get('baths'))*20;
 const discount=Math.round(base*discounts[freq]), addons=extras.reduce((n,k)=>n+extrasPrices[k],0);
 return {service,freq,beds:d.get('beds'),baths:d.get('baths'),extras,base,discount,addons,total:base-discount+addons};
}
function update(){
 const routine=form.elements.service.value==='routine'; 
 if(!routine) form.elements.frequency.value='once';
 for(const el of form.querySelectorAll('[name=frequency]')) el.disabled=!routine&&el.value!=='once';
 document.querySelector('#frequency-note').hidden=routine;
 const q=quote();document.querySelector('#total').value=money(q.total);
 document.querySelector('#breakdown').textContent=[money(q.base)+' base',q.discount?'−'+money(q.discount)+' recurring':null,q.addons?'+'+money(q.addons)+' extras':null].filter(Boolean).join(' · ');
}
function edit(){review.hidden=true;form.hidden=false;update();form.querySelector('input').focus();}
form.addEventListener('change',update);form.addEventListener('reset',()=>queueMicrotask(update));
for(const link of document.querySelectorAll('[data-service]')) link.addEventListener('click',()=>{review.hidden=true;form.hidden=false;form.elements.service.value=link.dataset.service;update();});
form.addEventListener('submit',e=>{e.preventDefault();const q=quote(), rows=[['Cleaning',({routine:'Routine',deep:'Deep',move:'Move in / out'})[q.service]],['Home',q.beds==='0'?'Studio, '+q.baths+' bath(s)':q.beds+' bed(s), '+q.baths+' bath(s)'],['Frequency',({once:'One time',biweekly:'Every two weeks',weekly:'Weekly'})[q.freq]],['Extras',q.extras.map(k=>({oven:'Inside oven',fridge:'Inside fridge',windows:'Interior windows'})[k]).join(', ')||'None'],['Estimated per visit',money(q.total)]];const dl=document.querySelector('#summary');dl.replaceChildren();for(const [label,value] of rows){const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=value;dl.append(dt,dd);}form.hidden=true;review.hidden=false;review.focus();});
document.querySelector('#edit').addEventListener('click',edit);update();
