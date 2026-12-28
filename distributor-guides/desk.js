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

;(() => {
  const endpoint = 'https://certuspeptides.top/api/certus/whatsapp';
  const domain = location.hostname.toLowerCase().replace(/^www\./,'');
  if (location.protocol !== 'https:' || !["evolvebiopeptides.top", "peptidesonline.top", "pyxax.top"].includes(domain) || window.waClick96) return;
  window.waClick96 = true;
  const safe = v => /^[a-z0-9_.-]{1,70}$/i.test(v || '') ? v : '';
  function page(){
    const anchor = location.hash.split('?')[0];
    const base = /^\/(?!\/)[a-z0-9._/-]{0,165}$/i.test(location.pathname) ? location.pathname : '/';
    return base + (/^#(?:quote|contact|catalog|coa|home|saved|gallery|blog|resources|about|manufacturing|service-request)$/.test(anchor) ? anchor : '');
  }
  const query = new URL(location.href).searchParams;
  let referrer = '';
  try{
    const prior = new URL(document.referrer);
    if(prior.origin!==location.origin && /^https?:$/.test(prior.protocol))referrer=safe(prior.hostname);
  }catch{}
  let source = {entry:page(),referrer};
  for (const k of ['utm_source','utm_medium','utm_campaign'])source[k]=safe(query.get(k));
  source.clickPlatform = [['gclid','google'],['msclkid','bing'],['fbclid','meta'],['ttclid','tiktok'],['li_fat_id','linkedin']].find(([k])=>query.has(k))?.[1]||'';
  try{
    const key='wa-origin96',now=Date.now(),old=JSON.parse(sessionStorage.getItem(key)||'null');
    if(!referrer&&!source.utm_source&&!source.utm_medium&&!source.utm_campaign&&!source.clickPlatform&&old&&now-old.time<1800000&&old.source)source=old.source;
    sessionStorage.setItem(key,JSON.stringify({time:now,source}));
  }catch{}
  const hits=new Map();
  function onTap(e){
    if(!e.isTrusted||e.defaultPrevented||(e.type==='auxclick'&&e.button!==1))return;
    const path=e.composedPath();
    const link=path.find(el=>el.tagName==='A' && el.hostname==='wa.me');
    if(!link || !['/15054034219','/447344068989'].includes(link.pathname))return;
    const topic=path.find(el=>el.id==='quick-quote95')?.shadowRoot?.querySelector('select')?.value || '';
    const dest=link.pathname.slice(-4),here=page(),key=here+'|'+dest+'|'+topic;
    const now=Date.now();
    let hit=hits.get(key);
    if(!hit || now-hit.at>=30000){
      hit={at:now,code:crypto.randomUUID().replaceAll('-','').slice(0,16).toUpperCase()};
      hits.set(key,hit);
      const data={event:'wa',dest,code:hit.code,page:here,topic,entry:source.entry,referrer:source.referrer,
        utm_source:source.utm_source,utm_medium:source.utm_medium,utm_campaign:source.utm_campaign,
        clickPlatform:source.clickPlatform,automated:navigator.webdriver===true};
      fetch(endpoint,{method:'POST',mode:'cors',credentials:'omit',referrerPolicy:'no-referrer',
        body:JSON.stringify(data),keepalive:true}).catch(()=>{});
    }
    const url=new URL(link.href),message=(url.searchParams.get('text')||'').replace(/\s*Ref: WA-[0-9A-F]{16}$/,'');
    url.searchParams.set('text',(message+'\nRef: WA-'+hit.code).trim());
    link.href=url.href;
  }
  document.addEventListener('click',onTap,true);
  document.addEventListener('auxclick',onTap,true);
  const lang=document.documentElement.lang.split('-')[0];
  const notice={
    en:'WhatsApp clicks notify our team by email with the page, source, topic, time, estimated country and a removable reference. No chat content is included.',
    de:'Bei WhatsApp-Klicks erhält unser Team per E-Mail Seite, Quelle, Thema, Uhrzeit, geschätztes Land und eine entfernbare Referenz. Keine Chatinhalte.',
    fr:'Un clic WhatsApp signale par e-mail la page, la source, le sujet, l’heure, le pays estimé et une référence modifiable. Aucun contenu du chat.',
    es:'Al pulsar WhatsApp se avisa al equipo por correo con página, origen, tema, hora, país estimado y referencia editable. No incluye el chat.',
    it:'Un clic su WhatsApp segnala via email pagina, fonte, tema, ora, Paese stimato e riferimento modificabile. Nessun contenuto della chat.',
    pt:'O clique no WhatsApp envia por email a página, origem, tema, hora, país estimado e referência editável. Não inclui conversas.',
    nl:'Een WhatsApp-klik meldt per e-mail de pagina, bron, onderwerp, tijd, geschat land en een verwijderbare code aan ons team. Geen chatinhoud.',
    zh:'点击 WhatsApp 会通过邮件通知团队页面、来源、主题、时间、估计国家及可移除的编号，不含聊天内容。'
  };
  function explain(){
    const place=document.querySelector('body>footer,main+footer,body>article,footer');
    if(!place||document.getElementById('wa-notice96'))return;
    const el=document.createElement('small');
    el.id='wa-notice96';el.translate=false;
    el.textContent=notice[lang]||notice.en;
    el.style.cssText='display:block;grid-column:1/-1;flex:1 0 100%;font:normal 13px/1.55 system-ui;text-transform:none;letter-spacing:normal;max-width:76ch;margin:14px auto;padding:8px 12px 28px;overflow-wrap:anywhere;box-sizing:border-box';
    place.append(el);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',explain,{once:true});
  else explain();
})();

;(()=>{
if(window.__network95||location.protocol!=='https:'||/^\/(?:admin|editor)(?:[./]|$)/i.test(location.pathname))return;
window.__network95=true;
const needsChoice=['peptidesonline.top','evolvebiopeptides.top','pyxax.top'].includes(location.hostname);
const permitted=()=>{try{return !navigator.globalPrivacyControl&&navigator.doNotTrack!=='1'&&(!needsChoice||localStorage.getItem('trafficPreference')==='yes')}catch{return false}};
function start(){
if(!permitted()||window.__network95Started)return;
window.__network95Started=true;
const url=new URL(location.href), q=url.searchParams;
const valid=s=>/^[a-z0-9_.-]{1,70}$/i.test(s||'')?s:'';
const prior=(()=>{try{return new URL(document.referrer)}catch{return null}})();
const internal=prior&&prior.hostname.replace(/^www\./,'')===location.hostname.replace(/^www\./,'');
const referrer=prior&&!internal&&/^https?:$/.test(prior.protocol)?prior.hostname:'';
const tag=valid(q.get('utm_source'));
const platform=[['gclid','google'],['gbraid','google'],['wbraid','google'],['msclkid','bing'],['fbclid','meta'],['ttclid','tiktok'],['li_fat_id','linkedin']].find(([key])=>q.get(key));
let first=true;let info={referrer,entry:url.pathname,utm_source:tag,utm_medium:valid(q.get('utm_medium')),utm_campaign:valid(q.get('utm_campaign')),clickPlatform:platform?.[1]||''};
try {
 const key='library-ref-1',now=Date.now(),old=JSON.parse(sessionStorage.getItem(key)||'null');
 if(!referrer&&!tag&&!platform&&!info.utm_campaign&&!info.utm_medium&&old&&now-old.time<1800000){info=old.info;first=false;}
 sessionStorage.setItem(key,JSON.stringify({time:now,info}));
}catch{}

function emit(event,extra={}){
 if(!permitted())return;fetch('https://certuspeptides.top/api/certus/visit',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',headers:{'Content-Type':'text/plain'},body:JSON.stringify({...info,page:location.pathname,automated:navigator.webdriver===true,event,...extra}),keepalive:true}).catch(()=>{});
}
let shown=false, engaged=false;
function show(){
 if(!shown&&document.visibilityState==='visible'&&!document.prerendering){shown=true;emit('view',{first})}
}
show();
document.addEventListener('visibilitychange',show);
for(const name of ['pointerdown','keydown','wheel','touchstart'])document.addEventListener(name,e=>{
 if(!engaged&&e.isTrusted&&shown){engaged=true;emit('engaged')}
},{capture:true,passive:true});

}
if(needsChoice)window.addEventListener('traffic-choice',start);
start();
const notice=()=>{
 const f=document.querySelector('footer');
 if(!f||document.getElementById('traffic95-info'))return;
 const d=document.createElement('details'),t=document.createElement('summary'),b=document.createElement('p');
 d.id='traffic95-info';t.textContent='Traffic & WhatsApp privacy';
 b.textContent='For daily reporting, certuspeptides.top receives page paths, referral domains, campaign tags, interaction and WhatsApp click counts, and estimates country. The tab keeps referral data for 30 minutes of inactivity. A removable WA code can match a received message to its click for up to 31 days. No chat text is sent to analytics. Global Privacy Control and Do Not Track disable this reporting.';
 d.append(t,b);f.append(d)
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',notice);else notice();
})();
