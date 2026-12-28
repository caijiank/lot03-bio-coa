'use strict';
(()=>{
 const $=id=>document.getElementById(id), forms=[...document.querySelectorAll('fieldset.offer')];
 const money=n=>new Intl.NumberFormat('en',{style:'currency',currency:$('currency').value,currencyDisplay:'code'}).format(n/100);
 function recalc(){
 const values=forms.map(f=>{
  const inputs=[...f.querySelectorAll('input')],out=f.querySelector('output');
  if(inputs.some(i=>!i.validity.valid)){out.textContent='Check the highlighted values. Use whole positive counts and nonnegative fees with up to two decimal places.';return}
  const missing=inputs.filter(i=>!i.value);
  if(missing.length){out.textContent='Pending · '+missing.map(i=>i.parentElement.firstChild.textContent).join(', ');return}
  const [boxes,per,...fees]=inputs.map(i=>i.valueAsNumber),total=fees.reduce((a,v)=>a+Math.round(v*100),0),unit=total/(boxes*per);
  out.textContent=money(total)+' total · '+money(total/boxes)+' per box · '+money(unit)+' per unit';
  return {total,unit}
 });
 const [a,b]=values;
 $('gap').textContent=!a||!b?'Complete both offers to compare unit costs.':(Math.round(Math.abs(a.unit-b.unit))===0?'Same unit cost to the nearest cent.':'Offer '+(a.unit<b.unit?'A':'B')+' costs '+money(Math.abs(a.unit-b.unit))+' less per unit.')+' Total spend differs by '+money(Math.abs(a.total-b.total))+'.';
 }
 const desk=$('budget');desk.addEventListener('input',recalc);desk.addEventListener('change',recalc);
 $('example').onclick=()=>{if(forms.some(f=>[...f.querySelectorAll('input')].some(i=>i.value))&&!confirm('Replace both offers with sample figures?'))return;
 forms.forEach((f,k)=>f.querySelectorAll('input').forEach((e,i)=>e.value=[[10,5,100,20,5,10,10,5],[8,8,120,16,6,10,8,0]][k][i]));recalc()};
 $('clear').onclick=()=>{forms.forEach(f=>f.querySelectorAll('input').forEach(e=>e.value=''));recalc()};
 $('print').onclick=()=>window.print();
 const list=$('parcels');
 function add(){
 const n=list.children.length+1,e=$('row').content.firstElementChild.cloneNode(true);
 e.querySelector('legend').textContent='Parcel '+n;
 list.append(e);return e}
 add();
 $('add').onclick=()=>add().querySelector('input').focus();
 $('remove').onclick=()=>{if(list.children.length>1){list.lastElementChild.remove();tally()}};
 function tally(){
 let awaiting=0,short=0,extra=0;
 for(const row of list.children){
 const [a,b]=row.querySelectorAll('input[type=number]');
 if(!a.value||!b.value||!a.validity.valid||!b.validity.valid){awaiting++;continue}
 const gap=a.valueAsNumber-b.valueAsNumber;
 short+=Math.max(0,gap);extra+=Math.max(0,-gap);
 }
 $('count').textContent='Boxes short '+short+' · Extra '+extra+' · Parcels awaiting counts '+awaiting;
 $('remove').disabled=list.children.length===1;
 }
 tally();list.addEventListener('input',tally);$('add').addEventListener('click',tally);recalc();
})();
