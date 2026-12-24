(()=>{
const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s)),data=window.records,by=Array.from(new Map(data.map(x=>[x.url,x])).values()),file=location.pathname.split('/').pop(),current=by.find(x=>x.url===file),key='archive-'+document.body.className
let state={saved:[],compare:[],zh:false}
try{Object.assign(state,JSON.parse(localStorage.getItem(key)||'{}'))}catch{}
function store(){try{localStorage.setItem(key,JSON.stringify(state))}catch{}}
function el(tag,txt,cls){const x=document.createElement(tag);if(txt)x.textContent=txt;if(cls)x.className=cls;return x}
function btn(t,fn,cls){const b=el('button',t,cls);b.type='button';b.onclick=fn;return b}
function link(t,u,cls){const a=el('a',t,cls);a.href=u;return a}
const cn=window.pageLang38==='zh-CN',tr=(en,zh)=>cn?zh:en
const modal=el('dialog');document.body.append(modal)
modal.addEventListener('close',()=>modal.replaceChildren())
function pop(title){const bar=el('div',null,'row');bar.append(el('b',title),btn('× '+tr('Close','关闭'),()=>modal.close()));modal.replaceChildren(bar);modal.showModal();return bar}
function preview(r){const bar=pop(r.name+' · '+r.lot);const a=link(tr('Open original ↗','打开原件 ↗'),r.pdf);a.target='_blank';a.rel='noopener';bar.prepend(a);let frame=el('iframe');frame.title=r.name;frame.referrerPolicy='no-referrer';frame.src=r.pdf;modal.append(el('p',tr('If the viewer is blocked, open the original PDF.','若预览受限，请打开原始 PDF。'),'muted'),frame)}
function toggle(k,r){let a=state[k];if(a.includes(r.url))a.splice(a.indexOf(r.url),1);else{if(k==='compare'&&a.length>=4){alert((window.translate38||(x=>x))(tr('Select up to four records. Remove one in My list first.','最多对比四项，请先从我的列表移除一项。')));return}a.push(r.url)}store();update()}
function action(b,k,r){b.dataset.key=k;b.dataset.url=r.url;b.onclick=()=>toggle(k,r)}
function update(){
 if($('#saved'))draw()
 for(let b of $$('button[data-key]')){let on=state[b.dataset.key].includes(b.dataset.url);b.textContent=b.dataset.key==='saved'?(on?tr('★ Saved','★ 已收藏'):tr('☆ Save','☆ 收藏')):(on?tr('✓ Comparing','✓ 已对比'):tr('+ Compare','+ 对比'));b.setAttribute('aria-pressed',on)}
}
function controls(r){let box=el('div',null,'controls');for(let k of ['saved','compare']){let b=btn('',null);action(b,k,r);box.append(b)}return box}
function draw(){
 let wrap=$('#saved');wrap.replaceChildren();let list=by.filter(r=>state.saved.includes(r.url)||state.compare.includes(r.url))
 const links=el('div',null,'actions')
 links.append(link(tr('View gallery','查看全部图片')+' · '+by.length,'gallery.html','btn'),link(tr('Catalog','产品目录')+' →','catalog.html'))
 wrap.append(links)
 const empty=!list.length
 if(empty)wrap.append(el('p',tr('No items saved or selected for comparison in this browser.','当前浏览器还没有收藏或加入对比的产品。'),'muted'),el('h2',tr('Featured records','精选产品')))
 const g=el('div',null,'grid')
 for(const r of (empty?by.slice(0,3):list)){
  const card=el('div',null,'card'),a=link('',r.url,'saved33'),img=el('img')
  img.alt=r.name;img.src=r.image;img.loading='lazy';img.decoding='async'
  a.append(img,el('b',r.name));card.append(a,controls(r));g.append(card)
 }
 wrap.append(g)
 let c=$('#comparison');c.replaceChildren();let selected=data.filter(r=>state.compare.includes(r.url));if(!selected.length)return
 c.append(el('h2',tr('Compare batches','批次对比')));let sc=el('div',null,'scroll'),table=el('table'),h=el('tr')
 for(let t of (cn?['品名','批号','日期','实验室','纯度字段','报告或样品号','文件']:['Name','Lot','Date','Lab','Purity field','Report / sample ID','File']))h.append(el('th',t));table.append(h)
 for(let r of selected){let row=el('tr');for(let v of [r.name,r.lot,r.date,r.lab,r.purity,r.id])row.append(el('td',v||'—'));let cell=el('td');cell.append(btn('PDF ↗',()=>preview(r)));row.append(cell);table.append(row)}sc.append(table);c.append(sc,el('p',tr('— means not indexed. Verify units, test methods and lots in the original documents.','— 表示未收录。请在原件核对单位、测试方法与批次。')))
}
const datalist=el('datalist');datalist.id='lookup';for(let v of new Set(data.flatMap(r=>[r.name,r.lot]))){let o=el('option');o.value=v;datalist.append(o)}document.body.append(datalist)
for(let input of $$('.tools input'))input.setAttribute('list','lookup')
if(current){action($('#save'),'saved',current);action($('#compare'),'compare',current)}
if(file==='catalog.html')for(let a of $$('a.card')){let r=by.find(x=>x.url===a.getAttribute('href'));if(!r)continue;let div=el('div');a.before(div);div.append(a,controls(r));div.hidden=a.hidden;new MutationObserver(()=>div.hidden=a.hidden).observe(a,{attributes:true,attributeFilter:['hidden']})}
for(let article of $$('article[data-lot]')){
 let r=data.find(x=>x.lot===article.dataset.lot&&x.pdf===article.querySelector('a:last-child').getAttribute('href'));if(!r)continue
 let ex=el('div',null,'reportsExtra');ex.append(btn(tr('Preview PDF','预览 PDF'),()=>preview(r)))
 if(r.lab)ex.append(el('span',r.lab))
 if(r.id)ex.append(el('span',r.id))
 if(r.purity)ex.append(el('span',tr('Source purity: ','来源纯度：')+r.purity))
 ex.append(el('span',r.match?tr('Lot text found · verify original','已找到批号文字 · 请核对原件'):tr('Lot requires manual review','批号需人工核对'),r.match?'':'flag'))
 if(r.lab==='BTLabs')ex.append(link(tr('Reading a COA','阅读检测报告'),'quality.html'))
 article.dataset.extra=[r.id,r.lab,r.lot].join(' ');article.append(ex)
}
if(document.querySelector('output'))document.querySelector('.tools input').dispatchEvent(new Event('input',{bubbles:true}));
const hero=$('.hero img'),picture=$('.product img')
function zoom(img){pop(img.alt);let area=el('div',null,'zoomarea'),photo=img.cloneNode();photo.onclick=()=>photo.classList.toggle('zoom');area.append(photo);modal.append(area)}
if(hero||picture){
 let img=hero||picture;img.tabIndex=0;img.setAttribute('role','button');img.onclick=()=>zoom(img);img.onkeydown=e=>{if(e.key==='Enter')zoom(img)}
 let list=hero?[img,...$$('.grid img')]:[img];let pos=0;const slides=list.map(x=>[x.src,x.alt])
 if(slides.length>1){const strip=el('div',null,'controls gallerynav'),counter=el('span','1 / '+slides.length);function move(i){pos=(pos+i+slides.length)%slides.length;[img.src,img.alt]=slides[pos];counter.textContent=(pos+1)+' / '+slides.length;img.style.objectFit=pos?'contain':''}
 strip.append(btn('←',()=>move(-1)),counter,btn('→',()=>move(1)));$('.hero').after(strip)}
}
if($('#faq'))$('#faq').oninput=e=>{let n=0;for(let x of $$('details')){x.hidden=!x.textContent.toLowerCase().includes(e.target.value.toLowerCase());if(!x.hidden)n++}$('#faqCount').textContent=n+' / '+$$('details').length}
if($('#mail'))$('#mail').onsubmit=e=>{e.preventDefault();let [topic,lot,msg]=e.target.elements;location.href='mailto:christinelee7147594168@gmail.com?subject='+encodeURIComponent(topic.value+' · '+location.hostname)+'&body='+encodeURIComponent(lot.value+'\n'+msg.value)}
const dock=el('div',null,'dock');for(let [t,u] of [['Home','index'],['Catalog','catalog'],['Gallery','gallery'],['COA','reports'],['My list','saved'],['Contact','contact']])dock.append(link(t,u+'.html'))
const talk=link('Let’s talk','contact.html#whatsapp','floatwa')
talk.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M21 11.5a9 9 0 0 1-13 8L3 21l1.4-5A9 9 0 1 1 21 11.5Z"/><path d="M7.5 11.5h1m3 0h1m3 0h1"/></svg>')
document.body.append(dock,talk)
if(window.ResizeObserver)new ResizeObserver(()=>document.documentElement.style.setProperty('--dock-height',dock.offsetHeight+'px')).observe(dock)
const copywa=$('#copywa')
if(copywa)copywa.onclick=async()=>{try{await navigator.clipboard.writeText('+15054034219');copywa.textContent=tr('Copied','已复制')}catch{copywa.textContent='+15054034219'}}

update()
if(cn){document.documentElement.lang='zh-CN';const dictionary=window.translations||{};let walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let node;while(node=walker.nextNode()){if(['SCRIPT','STYLE'].includes(node.parentElement.tagName))continue;let v=node.nodeValue.trim();if(node.parentElement.tagName==='OPTION')continue;let key=v.replace(/^[←] | [→↗↓]$/g,'');if(Object.hasOwn(dictionary,key))node.nodeValue=node.nodeValue.replace(key,dictionary[key]);else node.nodeValue=node.nodeValue.replace('Independent archive','独立资料库').replace(' enquiries ·',' 咨询 ·').replace('Documents:','报告数：').replace('Distinct lots:','批次数：').replace(/(\d+) reports?/,'$1 份报告')}for(let a of $$('input[placeholder]'))a.placeholder=a.id==='faq'?'搜索常见问题':'搜索产品名称或批号';for(let sel of $$('select'))if(sel.closest('.tools'))sel.options[0].textContent='全部分类'}
})()
;(()=>{
const grid=document.querySelector('#media')
if(!grid)return
const cn=document.documentElement.lang==='zh-CN',input=grid.querySelector('input'),buttons=[...grid.querySelectorAll('[data-view]')],tiles=[...grid.querySelectorAll('.tile')],viewer=document.querySelector('dialog')
let visible=tiles,pos=0,kind='All'
if(cn)input.placeholder='按品名或英文关键词搜索图片'
function filter(){
 let match=input.value.trim().toLowerCase()
 visible=tiles.filter(x=>{x.hidden=!(kind==='All'||x.dataset.kind===kind)||!(x.innerText+' '+x.querySelector('img').alt).toLowerCase().includes(match);return !x.hidden})
 document.querySelector('#found').textContent=visible.length?visible.length+' / '+tiles.length:(cn?'无匹配图片，请更换关键词或分类。':'No matches. Try another keyword or category.')
}
buttons.forEach(b=>b.onclick=()=>{kind=b.dataset.view;buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));filter()})
input.oninput=filter
function paint(delta){
 pos=(pos+delta+visible.length)%visible.length
 const source=visible[pos].querySelector('img'),photo=viewer.querySelector('img')
 photo.classList.remove('zoom');photo.src=source.src;photo.alt=source.alt
 viewer.querySelector('b').textContent=visible[pos].querySelector('b').textContent
 viewer.querySelector('small').textContent=grid.dataset.site+' · '+(pos+1)+' / '+visible.length
 viewer.querySelector('.open21').href=visible[pos].dataset.record
 viewer.querySelector('.zoomarea').scrollTop=0
}
for(const x of tiles)x.onclick=()=>{
 pos=visible.indexOf(x)
 viewer.innerHTML='<div class="row"><b></b><button type="button">×</button></div><div class="zoomarea"><img alt=""></div><div class="row"><button type="button">←</button><small></small><button type="button">→</button></div>'
 const detail=document.createElement("a");detail.className="btn open21";detail.textContent=cn?"查看产品详情 →":"View product →";viewer.append(detail)
 const [close,left,right]=viewer.querySelectorAll('button')
 close.ariaLabel=cn?'关闭':'Close';left.ariaLabel=cn?'上一张':'Previous';right.ariaLabel=cn?'下一张':'Next'
 close.onclick=()=>viewer.close();left.onclick=()=>paint(-1);right.onclick=()=>paint(1)
 viewer.querySelector('img').onclick=e=>e.target.classList.toggle('zoom')
 viewer.onkeydown=e=>{if(e.key==='ArrowLeft')paint(-1);if(e.key==='ArrowRight')paint(1)}
 paint(0);viewer.showModal()
}
})()
;(()=>{
const v=document.querySelector('.film18 video'),b=document.querySelector('#play18')
if(!v)return
const zh=document.documentElement.lang==='zh-CN'
function paint(){b.textContent=v.paused?'▶':'Ⅱ';b.setAttribute('aria-label',v.paused?(zh?'播放视频':'Play video'):(zh?'暂停视频':'Pause video'))}
function play(){v.muted=true;v.play().catch(paint)}
b.onclick=()=>v.paused?play():v.pause()
v.onplay=v.onpause=paint;paint()
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)play()
})()
;(()=>{
const bar=document.querySelector('.sticky32')
if(!bar)return
const measure=()=>document.documentElement.style.setProperty('--head32',bar.offsetHeight+'px')
measure()
if(window.ResizeObserver)new ResizeObserver(measure).observe(bar)
else window.addEventListener('resize',measure)
})()
;(()=>{
const input=document.querySelector('#search34')
if(!input)return
const rows=[...document.querySelectorAll('.rows34 li')],more=document.querySelector('#more34'),count=document.querySelector('#count34')
let limit=8
function render(){
 const term=input.value.trim().toLowerCase()
 let matches=0
 for(const row of rows)row.hidden=!row.textContent.toLowerCase().includes(term)||++matches>limit
 more.hidden=matches<=limit
 count.textContent=Math.min(matches,limit)+' / '+matches
}
input.oninput=()=>{limit=8;render()};more.onclick=()=>{limit+=12;render()};render()
})()
;(()=>{
const f=document.querySelector('#briefForm34')
if(!f)return
f.onsubmit=e=>{
 e.preventDefault()
 const body=[...f.querySelectorAll('label')].map(l=>{const x=l.querySelector('input,textarea');return x.type==='checkbox'?l.innerText.trim():l.querySelector('span').textContent+': '+x.value.trim()}).join('\n')
 location.href='mailto:christinelee7147594168@gmail.com?subject='+encodeURIComponent(location.hostname+' | Quote')+'&body='+encodeURIComponent(body)
}
})()
;(()=>{
 const input=document.querySelector('#filter37')
 if(!input)return
 const entries=[...document.querySelectorAll('.spec37 section')]
 const clean=s=>s.toLowerCase().replace(/[\s-]/g,'')
 function update(){
 const key=clean(input.value)
 let count=0
 for(const item of entries){item.hidden=!clean(item.textContent).includes(key);if(!item.hidden)count++}
 input.nextElementSibling.textContent=count+' / '+entries.length
 }
 input.addEventListener('input',update);update()
})()
;(()=>{
 const input=document.querySelector('#name39'),type=document.querySelector('#type39')
 if(!input)return
 const cards=[...document.querySelectorAll('.org39')]
 function run(){
  const q=input.value.toLowerCase().trim()
  let n=0
  for(const c of cards){
   c.hidden=!(c.dataset.name.toLowerCase().includes(q)&&(type.value==='4'||c.dataset.type===type.value))
   if(!c.hidden)n++
  }
  document.querySelector('#count39').textContent=n+' / '+cards.length
  document.querySelector('#none39').hidden=n!==0
 }
 input.oninput=type.onchange=run;run()
})()

;(()=>{
const picker=document.querySelector('#locale25'),head=picker.closest('header'),menu=head.querySelector('.more27')
const url=new URL(location.href),lang=window.pageLang38
picker.value=lang
picker.previousElementSibling.textContent=lang.startsWith('en')?(lang==='en-US'?'EN':'UK'):lang.split('-')[0].toUpperCase()
picker.onchange=()=>{
 const locale=picker.value,key='archive-'+document.body.className
 try{const data=JSON.parse(localStorage.getItem(key)||'{}');localStorage.setItem(key,JSON.stringify({...data,locale,zh:locale==='zh-CN'}))}catch{}
 url.searchParams.set('lang',locale)
 location.assign(url.href)
}
function compact(){
 head.classList.remove('stack29')
 if(innerWidth<=1210||head.scrollWidth>head.clientWidth+1)head.classList.add('stack29')
}
document.addEventListener('click',e=>{if(!menu.contains(e.target)||e.target.closest('a'))menu.open=false})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}})
head.addEventListener('focusout',e=>{if(e.relatedTarget&&!head.contains(e.relatedTarget))menu.open=false})
let lastWidth=innerWidth
window.addEventListener('resize',()=>{if(innerWidth!==lastWidth){lastWidth=innerWidth;compact()}})
compact();requestAnimationFrame(compact)
function links(root){
 if(lang==='en-US'&&!url.searchParams.has('lang'))return
 const list=root.matches('a[href]')?[root]:root.querySelectorAll('a[href]')
 for(const a of list){
 const href=a.getAttribute('href')
 if(!/^[a-z0-9-]+\.html(?:$|[?#])/i.test(href))continue
 const u=new URL(href,location.href)
 u.searchParams.set('lang',lang)
 a.setAttribute('href',u.pathname.split('/').pop()+u.search+u.hash)
 }
}
links(document.body)
if(lang==='zh-CN')menu.querySelector('summary').textContent='更多'
if(lang==='en-US'||lang==='zh-CN')return
function apply(dict){
 const uk=lang==='en-GB',own=k=>Object.hasOwn(dict,k)
 function translate(v){
 const raw=v.trim().replace(/\s+/g,' '),key=raw.replace(/(^[←★☆×→ ]+|[→↗↓↑ *]+$)/g,'')
 if(!key)return v
 if(uk)return v.replace(/[A-Za-z]+/g,w=>{const x={"catalog":"catalogue","catalogs":"catalogues","color":"colour","colors":"colours","center":"centre","fulfillment":"fulfilment","organization":"organisation","organizations":"organisations","organize":"organise","organizes":"organises","labeled":"labelled","labeling":"labelling","authorizes":"authorises","lyophilized":"lyophilised","customized":"customised","analyze":"analyse","analyzed":"analysed","analyzing":"analysing","license":"licence"}[w.toLowerCase()];return typeof x!=='string'?w:w[0]===w[0].toUpperCase()?x[0].toUpperCase()+x.slice(1):x})
 let value=own(key)?dict[key]:null
 if(!value){
 if(/^\d{1,2} [A-Za-z]{3,9} \d{4}$/.test(key)){
 const date=new Date(key+' 12:00:00 UTC')
 if(Number.isFinite(date.valueOf()))value=date.toLocaleDateString(lang,{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'})
 }
 let m=key.match(/^(\d+) of (\d+) results$/)
 if(m)value=m[1]+' / '+m[2]+' · '+dict.results
 for(const prefix of ['Source purity:','PDF for','View batch identifiers and original certificates for','View gallery ·']){
 if(key.startsWith(prefix+' '))value=(dict[prefix.replace(/ for$| ·$/,'')]||dict[prefix])+ ' '+key.slice(prefix.length+1)
 }
 if(key.startsWith('PDF for '))value='PDF · '+key.slice(8)
 if(key.startsWith('QR for '))value='QR · '+key.slice(7)
 if(key.includes(' · ')&&own(key.split(' · ').at(-1)))value=key.slice(0,key.lastIndexOf(' · ')+3)+dict[key.split(' · ').at(-1)]
 if(key.endsWith(' / Resources'))value=key.replace('Resources',dict.Resources)
 if(key.endsWith(' · Product image'))value=key.replace('Product image',dict['Product image'])
 }
 return value&&value!==key?v.replace(v.trim(),()=>raw.replace(key,()=>value)):v
 }
 window.translate38=translate
 function convert(node){
 if(!node.parentElement||node.parentElement.closest('script,style,svg,#locale25,code,[translate=no],textarea,datalist'))return
 const v=translate(node.nodeValue)
 if(v!==node.nodeValue)node.nodeValue=v
 }
 const attrs=['placeholder','aria-label','title','alt']
 function attr(el){for(const k of attrs)if(el.hasAttribute(k)){
 const a=el.getAttribute(k),v=translate(a)
 if(a!==v)el.setAttribute(k,v)
 }}
 function walk(root){
 if(root.nodeType===3)return convert(root)
 if(root.nodeType!==1)return
 links(root)
 for(const el of root.querySelectorAll('select:not(#locale25) option:not([value])'))el.value=el.textContent
 attr(root)
 for(const el of root.querySelectorAll('[placeholder],[aria-label],[title],[alt]'))attr(el)
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
 while(w.nextNode())convert(w.currentNode)
 }
 walk(document.body)
 const title=document.title.split(' | ')
 document.title=title.map(translate).join(' | ')
 document.querySelector('[property="og:title"]').content=document.title
 const meta=document.querySelector('meta[name=description]')
 meta.content=translate(meta.content)
 new MutationObserver(ms=>{for(const m of ms){
 if(m.type==='attributes')attr(m.target)
 else for(const el of m.addedNodes)walk(el)
 }}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:attrs})
 requestAnimationFrame(compact)
 document.documentElement.dataset.translated=lang
}
if(lang==='en-GB')apply({})
else if(window.words38)apply(window.words38)
else window.onwords38=apply
})()

;(()=>{
const lab=document.querySelector('#size26'),calc=document.querySelector('#calc26')
const cn=document.documentElement.lang==='zh-CN',fmt=n=>Number(n.toPrecision(8)).toString()
if(lab){
 const [w,h]=lab.querySelectorAll('input'),unit=lab.querySelector('select'),link=lab.querySelector('#save26'),art=lab.querySelector('#art26'),message=lab.querySelector('p'),presets=[...lab.querySelectorAll('button')]
 let x=40,y=20,href=''
 const scale=()=>unit.value==='mm'?1:25.4
 function draw(){
 if(href)URL.revokeObjectURL(href)
 for(const b of presets)b.setAttribute('aria-pressed',String(x===+b.dataset.w&&y===+b.dataset.h))
 if(![x,y].every(t=>t>=3&&t<=1000)){message.textContent=cn?'尺寸范围为 3 至 1000 毫米。':'Use 3–1000 mm per side.';art.replaceChildren();link.removeAttribute('href');link.hidden=true;return}
 link.hidden=false
 const xml='<svg xmlns="http://www.w3.org/2000/svg" width="'+x+'mm" height="'+y+'mm" viewBox="0 0 '+x+' '+y+'"><rect id="trim" width="'+x+'" height="'+y+'" fill="none" stroke="#17372b" stroke-width=".25"/><rect id="inset" x="1" y="1" width="'+(x-2)+'" height="'+(y-2)+'" fill="none" stroke="#b97329" stroke-width=".14" stroke-dasharray=".8 .5"/></svg>'
 art.innerHTML=xml;message.textContent=fmt(x/scale())+' × '+fmt(y/scale())+' '+unit.value
 href=URL.createObjectURL(new Blob([xml],{type:'image/svg+xml'}));link.href=href;link.download=location.hostname+'-label-'+x+'x'+y+'mm.svg'
 }
 function fields(){w.value=x?fmt(x/scale()):'';h.value=y?fmt(y/scale()):'';draw()}
 for(const b of presets)b.onclick=()=>{x=+b.dataset.w;y=+b.dataset.h;fields()}
 unit.onchange=fields
 w.oninput=()=>{x=Number((+w.value*scale()).toFixed(5));draw()}
 h.oninput=()=>{y=Number((+h.value*scale()).toFixed(5));draw()}
 fields()
}
if(calc){
 const [m,v]=calc.querySelectorAll('input'),[mu,vu]=calc.querySelectorAll('select'),result=calc.querySelector('h2'),note=calc.querySelector('p')
 function compute(){
 const c=(m.valueAsNumber*+mu.value)/(v.valueAsNumber*+vu.value)
 if(!m.value||!v.value||m.valueAsNumber<0||v.valueAsNumber<=0||!Number.isFinite(c*1000)){result.textContent='—';note.textContent=cn?'输入非负质量和大于零的体积。':'Enter a nonnegative mass and a positive volume.';return}
 result.textContent=fmt(c)+' mg/mL';note.textContent=fmt(c)+' g/L · '+fmt(c*1000)+' µg/mL'
 }
 calc.oninput=calc.onchange=compute;calc.querySelector('button').onclick=()=>{m.value=v.value='';mu.selectedIndex=vu.selectedIndex=0;compute();m.focus()};compute()
}
})()
;(() => {
 'use strict';
 if (document.getElementById('wa95')) return;
 const labels={
 en:['Business','Assistant','Close','Let’s talk','Archive editors only. For product support, contact the original publisher.'],
 zh:['企业号','助理','关闭','我们谈谈吧','仅联系资料库编辑，产品问题请联系原发布方。'],
 de:['Geschäftskontakt','Assistenz','Schließen','Kontakt','Nur für die Archivredaktion. Bei Produktfragen wenden Sie sich an den Herausgeber.'],
 fr:['Entreprise','Assistance','Fermer','Parlons-en','Équipe des archives. Pour les produits, contactez l’éditeur d’origine.'],
 es:['Empresa','Asistente','Cerrar','Hablemos','Equipo del archivo. Para consultas sobre productos, contacta con el editor original.'],
 it:['Azienda','Assistente','Chiudi','Parliamone','Redazione dell’archivio. Per i prodotti, contatta l’editore originale.'],
 nl:['Zakelijk','Assistent','Sluiten','Neem contact op','Archiefredactie. Neem bij productvragen contact op met de oorspronkelijke uitgever.'],
 pt:['Empresa','Assistente','Fechar','Vamos falar','Equipa do arquivo. Para dúvidas sobre produtos, contacte o editor original.'],
 sv:['Företag','Assistent','Stäng','Kontakta oss','Arkivredaktionen. Kontakta den ursprungliga utgivaren för produktfrågor.'],
 da:['Virksomhed','Assistent','Luk','Kontakt os','Arkivredaktionen. Kontakt den oprindelige udgiver ved produktspørgsmål.'],
 no:['Bedrift','Assistent','Lukk','Kontakt oss','Arkivredaksjonen. Kontakt den opprinnelige utgiveren ved produktspørsmål.'],
 fi:['Yritys','Avustaja','Sulje','Ota yhteyttä','Arkiston toimitus. Tuotekysymyksissä ota yhteyttä alkuperäiseen julkaisijaan.']
 };
 const nums=['15054034219','447344068989'],display=['+1 505 403 4219','+44 7344 068989'];
 const host=document.createElement('div');
 host.id='wa95';
 const phone='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M3.3 17.1A10 10 0 1 1 7 20.6L2 22Z"/><path d="M8 7q-1 7 9 10m-8-11 1 4-1 1m9 5-4-2-1 1"/></svg>';
 const row=n=>'<a class="wa-row" target="_blank" rel="noopener noreferrer" data-chat="'+n+'">'+phone+'<span><b></b><small dir="ltr">'+display[n]+'</small></span><i aria-hidden="true">↗</i></a>';
 host.innerHTML='<div class="wa-bar"><a data-chat="0" target="_blank" rel="noopener noreferrer">'+phone+'<b></b></a><button type="button" aria-expanded="false" aria-controls="wa-options"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 11l6-6 6 6"/></svg></button></div><div id="wa-options" role="region" hidden><div class="wa-head"><strong>WhatsApp</strong><button type="button">×</button></div><p></p>'+row(0)+row(1)+'</div>';
 const el=s=>host.querySelector(s),panel=el('#wa-options'),toggle=el('.wa-bar button'),close=el('.wa-head button');
 const prior=document.querySelector('a.talk[href^="https://wa.me/"]');
 const context=prior&&new URL(prior.href).searchParams.get('text');
 function update(){
   const key=document.documentElement.lang.toLowerCase().split('-')[0],l=labels[key==='nb'?'no':key]||labels.en;
   const desc=document.querySelector('#fb-purpose,#chat p');
   el('p').textContent=desc?.textContent||l[4];
   const contact='WhatsApp · '+l[0];
   el('.wa-bar b').textContent=l[3];
   el('.wa-bar a').setAttribute('aria-label',contact+' '+display[0]);
   toggle.setAttribute('aria-label','WhatsApp · '+l[0]+' / '+l[1]);
   panel.setAttribute('aria-label','WhatsApp');
   close.setAttribute('aria-label',l[2]);
   const source=location.origin+location.pathname;
   const intro=context||'Hello, I would like to contact the archive editors.';
   const href=nums.map(n=>'https://wa.me/'+n+'?text='+encodeURIComponent(intro+'\nSource: '+source));
   host.querySelectorAll('[data-chat]').forEach(a=>{
     const i=+a.dataset.chat;a.href=href[i];
     if(a.matches('.wa-row'))a.querySelector('b').textContent=l[i];
   });
   document.querySelectorAll('[data-editor-wa]').forEach(a=>{
     const i=+a.dataset.editorWa;
     a.textContent='WhatsApp '+l[i]+' · '+display[i]; a.href=href[i];
   });
   const old=document.querySelector('#fb-window a');
   if(old){old.href=href[0];document.querySelector('#fb-window strong').textContent=display[0]}
   document.querySelectorAll('a.btn[href^="https://wa.me/15054034219"]:not(#chat a):not([data-editor-wa])').forEach(a=>{
     a.href=href[0];a.textContent=contact+' · '+display[0];a.dataset.editorWa='0';
     const b=a.cloneNode(false);b.href=href[1];b.dataset.editorWa='1';b.textContent='WhatsApp '+l[1]+' · '+display[1];a.after(document.createTextNode(' '),b);
   });
 }
 document.body.append(host);
 update();
 document.documentElement.classList.add('wa95-ready');
 const key='archive-wa-dismiss-v1';
 let timer,opener=toggle;
 function show(open,auto=false){
   clearTimeout(timer);
   panel.hidden=!open;toggle.setAttribute('aria-expanded',String(open));
   if(!auto)try{sessionStorage.setItem(key,'1')}catch{}
 }
 function dismiss(){show(false);if(opener.isConnected)opener.focus({preventScroll:true})}
 toggle.onclick=()=>{opener=toggle;show(panel.hidden)};
 close.onclick=dismiss;
 host.addEventListener('click',e=>{if(e.target.closest('a'))show(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)dismiss()});
 document.addEventListener('click',e=>{
   const b=e.target.closest('fb-editor-contact button');
   if(b){e.preventDefault();e.stopPropagation();opener=b;show(true);el('.wa-row').focus({preventScroll:true});return}
   if(!panel.hidden&&!host.contains(e.target))show(false);
 },true);
 document.addEventListener('focusin',e=>{if(!panel.hidden&&!host.contains(e.target))show(false)});
 new MutationObserver(()=>queueMicrotask(update)).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 addEventListener('hashchange',()=>{show(false);update()});
 let seen=false;
 try{seen=!!sessionStorage.getItem(key)}catch{}
 if(!seen)timer=setTimeout(()=>{if(!document.querySelector('dialog[open],input:focus,textarea:focus,select:focus'))show(true,true)},2200);
})();


;(() => {
  const base = '/social96';
  const locale = {
    en:['Follow the archive editors','Can you spot the lot number mix-up?', 'Watch on Instagram'],
    de:['Der Archivredaktion folgen','Finden Sie den Fehler in der Chargennummer?', 'Auf Instagram ansehen'],
    fr:['Suivez la rédaction des archives','Repérez-vous l’erreur dans le numéro de lot ?', 'Voir sur Instagram'],
    it:['Segui la redazione dell’archivio','Noti l’errore nel numero di lotto?', 'Guarda su Instagram'],
    nl:['Volg de archiefredactie','Zie je de fout in het lotnummer?', 'Bekijk op Instagram'],
    pt:['Siga a equipa do arquivo','Consegue detetar o erro no número de lote?', 'Ver no Instagram'],
    es:['Sigue al equipo del archivo','¿Ves el error en el número de lote?', 'Ver en Instagram'],
    zh:['关注资料库编辑团队','你发现批号里的两位数字颠倒了吗？','在 Instagram 观看'],
    sv:['Följ arkivredaktionen','Ser du felet i batchnumret?', 'Se på Instagram'],
    da:['Følg arkivets redaktion','Kan du finde fejlen i batchnummeret?', 'Se på Instagram'],
    fi:['Seuraa arkiston toimitusta','Huomaatko virheen eränumerossa?', 'Katso Instagramissa'],
    no:['Følg arkivredaksjonen','Ser du feilen i partinummeret?', 'Se på Instagram']
  };
  function mount() {
    if (document.getElementById('editor-social96') || /^\/(admin|editor)(?:[./]|$)/.test(location.pathname)) return;
    const footer = document.querySelector('body > footer') || document.querySelector('footer');
    const contact = document.querySelector('body > article');
    if (!footer && !contact) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = base + '/social.css';
    document.head.append(link);
    const section = document.createElement('section');
    section.id = 'editor-social96';
    section.translate = false;
    section.setAttribute('aria-labelledby', 'editor-social-title');
    const [heading, question, watch] = locale.en;
      const instagram = 'https://www.instagram.com/hsuchiting/';
  const linkedin = 'https://www.linkedin.com/in/christine-lee-26392b425/';
  const linkedinIcon = '<svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="4.5" cy="4.2" r="2.25"/><path d="M2.5 8.2h4V21h-4zM9.3 8.2h3.9v1.75C14 8.55 15.4 7.9 17 7.9c3.8 0 4.8 2.4 4.8 5.9V21h-4v-6.4c0-1.65-.1-3.18-2.1-3.18-2.1 0-2.4 1.62-2.4 3.2V21h-4z"/></svg>';
  const instagramIcon = '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.8" r="1.2" fill="currentColor" stroke="none"/></svg>';
  const arrow = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.6"><path d="M3 13 13 3M4 3h9v9"/></svg>';

    section.innerHTML = `<h2 id="editor-social-title">${heading}</h2>
        <a class="social-profile" href="${instagram}" target="_blank" rel="noopener noreferrer">
      <span class="social-symbol social-ig">${instagramIcon}</span>
      <span>Instagram<small>@hsuchiting</small></span>${arrow}
    </a>
    <a class="social-profile" href="${linkedin}" target="_blank" rel="noopener noreferrer">
      <span class="social-symbol social-in">${linkedinIcon}</span>
      <span>LinkedIn<small>Christine Lee</small></span>${arrow}
    </a>
    <a class="social-profile" href="https://www.tiktok.com/@christinehsu74" target="_blank" rel="noopener noreferrer">
      <span class="social-symbol social-tiktok"><svg viewBox="0 0 24 24" width="23" height="23" aria-hidden="true"><path fill="#25F4EE" d="M13 3h3a5 5 0 0 0 5 5v3a8 8 0 0 1-5-1.8V16a6 6 0 1 1-6-6v3a3 3 0 1 0 3 3Z"/></svg></span>
      <span>TikTok<small>@christinehsu74</small></span>${arrow}
    </a>
    <a class="social-reel" href="${instagram}reel/DhTG1AmydjO/" target="_blank" rel="noopener noreferrer">
      <img src="${base}/lot-check.png" width="720" height="1280" loading="lazy" decoding="async" alt="A017 / A071">
      <span>${question}<small>${watch} ↗</small></span>
    </a>`;

    const update = () => {
      const lang = document.documentElement.lang.split('-')[0];
      const copy = locale[lang] || locale.en;
      section.querySelector('h2').textContent = copy[0];
      const caption = section.querySelector('.social-reel > span');
      caption.firstChild.nodeValue = copy[1];
      caption.querySelector('small').textContent = copy[2] + ' ↗';
    };
    update();
    new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    if (footer) footer.before(section);
    else contact.after(section);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, {once:true});
  else mount();
})();

