;(()=>{
 const box=document.getElementById('network');
 if(!box)return;
 const sites=[["Peptides Online","peptidesonline.top","/"],["Evolve Bio Peptides","evolvebiopeptides.top","/"],["Pyxax","pyxax.top","/"],["NEXAPH","www.nexaph.top","/nexaph/"],["Uther Peptide","www.utherpeptide.top","/uther/"],["Cedar","fieldbookcedar.top","/"],["Orbit","fieldbookorbit.top","/"],["Fjord","fieldbookfjord.top","/"],["Prism","fieldbookprism.top","/"],["Maple","fieldbookmaple.top","/"],["Delta","fieldbookdelta.top","/"],["Heath","fieldbookheath.top","/"],["Atlas","fieldbookatlas.top","/"],["Coral","fieldbookcoral.top","/"],["Grove","fieldbookgrove.top","/"],["Alder","alderpeptides.top","/"],["Ash","ashpeptides.top","/"],["Aspen","aspenpeptides.top","/"],["Bay","baypeptides.top","/"],["Birch","birchpeptides.top","/"],["Brook","brookpeptides.top","/"],["Cove","covepeptides.top","/"],["Dawn","dawnpeptides.top","/"],["Dune","dunepeptides.top","/"],["Elm","elmpeptides.top","/"],["Fern","fernpeptides.top","/"],["Flint","flintpeptides.top","/"],["Iris","irispeptides.top","/"],["Juniper","juniper.top","/"],["Linden","lindenpeptides.top","/"],["Lumen","lumenpeptides.top","/"],["Lyra","lyrapeptides.top","/"],["Moss","mosspeptides.top","/"],["Ochre","ochrepeptides.top","/"],["Pine","pinepeptides.top","/"],["Reed","reedpeptides.top","/"],["Reef","reefpeptides.top","/"],["Ridge","ridgepeptides.top","/"],["Rowan","rowanpeptides.top","/"],["Sage","sagepeptides.top","/"],["Slate","slatepeptides.top","/"],["Snow","snowpeptides.top","/"],["Vale","valepeptides.top","/"],["Willow","willowpeptides.top","/"],["Wren","wrenpeptides.top","/"],["Aster Vale","astervalepeptides.top","/"],["Boreal Ink","borealinkpeptides.top","/"],["Calder Point","calderpointpeptides.top","/"],["Dune & Reed","dunereedpeptides.top","/"],["Estuary","estuarypeptides.top","/"],["Flint Grove","flintgrovepeptides.top","/"],["Glasshaven","glasshavenpeptides.top","/"],["Highland Row","highlandrowpeptides.top","/"],["Iris Lane","irislanepeptides.top","/"],["Juniper Vale","junipervalepeptides.top","/"],["Kite & Loom","kiteloompeptides.top","/"],["Lumen Bay","lumenbaypeptides.top","/"],["Mallow Press","mallowpresspeptides.top","/"],["North Quay","northquaypeptides.top","/"],["Oriel Leaf","orielleafpeptides.top","/"],["Palisade","palisadepeptides.top","/"],["Quartz Cove","quartzcovepeptides.top","/"],["Rill House","rillhousepeptides.top","/"],["Solstice Ink","solsticeinkpeptides.top","/"],["Tern & Tide","terntidepeptides.top","/"],["Umber Leaf","umberleafpeptides.top","/"],["Vista Fold","vistafoldpeptides.top","/"],["Willowmere","willowmerepeptides.top","/"],["Xylo Bay","xylobaypeptides.top","/"],["Yarrow Press","yarrowpresspeptides.top","/"],["Zephyr Row","zephyrrowpeptides.top","/"],["Arc & Ash","arcashpeptides.top","/"],["Blue Meridian","bluemeridianpeptides.top","/"],["Copper Elm","copperelmpeptides.top","/"],["Delta Lane","deltalanepeptides.top","/"],["Echo Quay","echoquaypeptides.top","/"],["Fernwick","fernwickpeptides.top","/"],["Goldfinch","goldfinchpeptides.top","/"],["Harbor Grey","harborgreypeptides.top","/"],["Indigo Vale","indigovalepeptides.top","/"],["Jade Summit","jadesummitpeptides.top","/"],["Keel & Coir","keelcoirpeptides.top","/"],["Lakeward","lakewardpeptides.top","/"],["Mineral Row","mineralrowpeptides.top","/"],["Nightingale","nightingalepeptides.top","/"],["Ochre Bay","ochrebaypeptides.top","/"],["Pineward","pinewardpeptides.top","/"],["Quiet Strand","quietstrandpeptides.top","/"],["Redwood Line","redwoodlinepeptides.top","/"],["Stonehaven","stonehavenpeptides.top","/"],["Tidal Arch","tidalarchpeptides.top","/"],["Upper Meadow","uppermeadowpeptides.top","/"],["Verdant Hill","verdanthillpeptides.top","/"],["Westmere","westmerepeptides.top","/"],["Zenith Fold","zenithfoldpeptides.top","/"],["Certus Peptides","certuspeptides.top","/"]], local=box.dataset.host, main='certuspeptides.top';
 const rank=h=>h===local?0:h===main?1:2;
 sites.sort((a,b)=>rank(a[1])-rank(b[1])||a[0].localeCompare(b[0],'en'));
 const el=id=>document.getElementById(id);
 const list=el('site-results'),query=el('site-search'),prev=el('site-prev'),next=el('site-next'),status=el('site-status');
 const node=(name,text,cls)=>{const n=document.createElement(name);n.textContent=text;if(cls)n.className=cls;return n};
 const normalize=s=>s.toLowerCase().replace(/^https?:\/\//,'').replace(/^www\./,'').replace(/[^a-z0-9]/g,'');
 let start=0;
 function draw(){
   const term=normalize(query.value.trim().replace(/^(?:https?:\/\/)?([^/]+)\/.*$/i,'$1'));
   const results=sites.filter(([name,host])=>normalize(name).includes(term)||normalize(host).includes(term));
   list.replaceChildren();
   for(const [name,host,path] of results.slice(start,start+6)){
     const row=node('li',''),link=node('a',''),copy=node('span','','site-copy');
     link.href='https://'+host+path;
     const here=host===local;
     if(!here){link.target='_blank';link.rel='noopener noreferrer nofollow'}
     link.className=here?'here':'away';
     const icon=node('span',name.split(/\s+/).filter(w=>w!=='&').map(w=>w[0]).slice(0,2).join('') || name[0],'site-mono');
     icon.setAttribute('aria-hidden','true');
     const out=node('span',here?'→':'↗','site-go');out.setAttribute('aria-hidden','true');
     const extra=here?'Current site':host===main?'Partnership desk':'';
     copy.append(node('strong',name),node('small',host));
     if(extra)copy.append(node('span',extra,'site-tag'));
     link.append(icon,copy,out);row.append(link);list.append(row);
   }
   status.textContent=results.length===1?'1 matching site':results.length?(start+1)+'–'+Math.min(start+6,results.length)+' of '+results.length+' sites':'No matches. Try another name or domain.';
   prev.disabled=start===0;next.disabled=start+6>=results.length;
   box.querySelector('.switch-bottom div').hidden=results.length<=6;
 }
 function turn(delta){
   start+=delta;draw();
   if(prev.disabled)next.focus({preventScroll:true});
   if(next.disabled)prev.focus({preventScroll:true});
   if(list.getBoundingClientRect().top<document.querySelector('header').getBoundingClientRect().bottom)box.querySelector('.switch-tools').scrollIntoView({block:'start'});
 }
 prev.addEventListener('click',()=>turn(-6));
 next.addEventListener('click',()=>turn(6));
 query.addEventListener('input',()=>{start=0;draw()});
 function reveal(){
   if(location.hash==='#network'){box.open=true;box.scrollIntoView({block:'start'})}
 }
 box.querySelector('.switch-tools').hidden=false;
 box.querySelector('.switch-bottom').hidden=false;
 draw();
 window.addEventListener('hashchange',reveal);
 document.querySelectorAll('a[href="#network"]').forEach(a=>a.addEventListener('click',()=>{box.open=true}));
 reveal();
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

;(()=>{
'use strict';
const find=id=>document.getElementById(id);
const options=find('program'), form=find('application'), url=new URL(location.href);
const local=location.hostname;
const originSite=window.partnerSites?.includes(url.searchParams.get('via')) ? url.searchParams.get('via'):local;
const label=()=>options.selectedOptions[0].textContent;
if(form && originSite!==local) find('refsite').textContent='You came from '+originSite+'. ';
const choose=value=>{if([...options.options].some(x=>x.value===value))options.value=value};
choose(url.searchParams.get('track'));
function update(){
 find('hint').textContent=options.selectedOptions[0].dataset.hint;
 const text=['Hello, I would like to discuss a brand partnership.',label(),'Source: https://'+originSite+'/brand-partnerships/',find('hint').textContent].join('\n');
 for(const a of document.querySelectorAll('[data-phone]'))a.href='https://wa.me/'+a.dataset.phone+'?text='+encodeURIComponent(text);
 const next=find('next');
 if(next){const dest=new URL(next.href);dest.searchParams.set('track',options.value);next.href=dest.href;}
 if(form){find('details').placeholder=options.selectedOptions[0].dataset.example;clear();}
}
function clear(){find('status').textContent='';find('submit').disabled=false}
options.addEventListener('change',update);
document.querySelectorAll('a[data-track]').forEach(a=>a.addEventListener('click',()=>{choose(a.dataset.track);update();options.focus({preventScroll:true})}));
update();
if(!form)return;
const send=find('submit'),status=find('status');
let prior,token,saved=false,busy=false;
form.addEventListener('input',clear);
form.addEventListener('submit',async event=>{
 event.preventDefault();if(busy||!form.reportValidity())return;
 const fields={};
 for(const name of ['company','email','destination','details']){
  const el=find(name);fields[name]=el.value.trim();
  if(!fields[name]){el.focus();status.textContent='Please complete the highlighted field.';return;}
 }
 fields.service=['packaging','oem'].includes(options.value)?'B2B OEM':'Wholesale';
 fields.details=['Brand partnership — '+label(),'Source site: '+originSite,fields.details].join('\n');
 const snapshot=JSON.stringify(fields);
 if(snapshot!==prior){prior=snapshot;token=crypto.randomUUID();saved=false}
 if(saved){send.disabled=true;status.textContent='This application has already been received.';return}
 busy=true;find('fields').disabled=true;options.disabled=true;status.textContent='Sending your request…';
 try{
  const result=await fetch('/api/certus/inquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...window.certusSource,...fields,page:location.pathname,request_id:token}),signal:AbortSignal.timeout(15000)});
  saved=result.ok&&(await result.json()).saved===true;
 }catch{saved=false}
 finally{busy=false;options.disabled=false;find('fields').disabled=false;send.disabled=saved;
 status.textContent=saved?'Application received. Please keep this reference: '+token:'Delivery could not be confirmed. Keep this page open and retry, or contact the team on WhatsApp.';}
});
send.disabled=false;
})();
