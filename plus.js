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
 host.innerHTML='<div class="wa-bar"><button class="wa-action" type="button" aria-controls="wa-options" aria-expanded="false">'+phone+'WhatsApp</button></div><div id="wa-options" role="region" hidden><div class="wa-head"><strong>WhatsApp</strong><button type="button">×</button></div><p></p>'+row(0)+row(1)+'</div>';
 const el=s=>host.querySelector(s),panel=el('#wa-options'),toggle=el('.wa-bar button'),close=el('.wa-head button');
 const prior=document.querySelector('a.talk[href^="https://wa.me/"]');
 const tgText = {
   en:['Join the group','Private support'],zh:['加入群组','客服私聊'],
   de:['Gruppe beitreten','Privater Support'],fr:['Rejoindre le groupe','Assistance en privé'],
   es:['Unirse al grupo','Asistencia privada'],it:['Entra nel gruppo','Assistenza privata'],
   nl:['Word lid van de groep','Privéchat'],pt:['Entrar no grupo','Apoio por mensagem privada'],
   sv:['Gå med i gruppen','Privat support'],da:['Deltag i gruppen','Privat support'],
   no:['Bli med i gruppen','Privat støtte'],fi:['Liity ryhmään','Yksityinen tuki']
 };
 const tgButton=document.createElement('button');
 tgButton.type='button';
 tgButton.className='tg-action';
 tgButton.setAttribute('aria-controls','wa-options');
 tgButton.setAttribute('aria-expanded','false');
 tgButton.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M21.6 3.3 2 10.9c-1.3.5-1.3 1.2-.2 1.6l5.1 1.6L18.3 7c.5-.3.9-.1.5.3l-9.2 8.3-.4 5 3-2.9 5.2 3.9c.9.5 1.5.3 1.7-.8L23 4.6c.3-1.3-.5-1.9-1.4-1.3Z"/></svg><b>Telegram</b>';
 host.prepend(tgButton);
 const community=document.createElement('a');
 community.className='wa-row wa-join';
 community.href='https://chat.whatsapp.com/K17vRZOsp03FWNHS41x58D';
 community.target='_blank';community.rel='noopener noreferrer';
 community.innerHTML=phone+'<span><b></b><small>Certus Peptides Community</small></span><i aria-hidden="true">↗</i>';
 panel.querySelector('[data-chat]').before(community);
 const tgRows=['https://t.me/+uhzLPbHU1wBlM2Y1','https://t.me/CertusPeptidesSupport'].map((url,i)=>{
   const link=document.createElement('a');
   link.href=url;link.className='wa-row tg-row';link.target='_blank';link.rel='noopener noreferrer';link.hidden=true;
   link.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M21.6 3.3 2 10.9c-1.3.5-1.3 1.2-.2 1.6l5.1 1.6L18.3 7c.5-.3.9-.1.5.3l-9.2 8.3-.4 5 3-2.9 5.2 3.9c.9.5 1.5.3 1.7-.8L23 4.6c.3-1.3-.5-1.9-1.4-1.3Z"/></svg><span><b></b><small dir="ltr">'+(i?'@CertusPeptidesSupport':'Certus Peptides Community')+'</small></span><i aria-hidden="true">↗</i>';
   panel.append(link);return link;
 });
 function switchChannel(telegram){
   const service=telegram?'Telegram':'WhatsApp';
   panel.setAttribute('aria-label',service);
   el('.wa-head strong').textContent=service;
   panel.querySelectorAll('p,.wa-join,[data-chat]').forEach(node=>node.hidden=telegram);
   tgRows.forEach(node=>node.hidden=!telegram);
   tgButton.setAttribute('aria-expanded',String(telegram));
 }
 tgButton.onclick=()=>{
   const open=tgButton.getAttribute('aria-expanded')!=='true';
   opener=tgButton;show(open,open);
   if(open)tgRows[0].focus({preventScroll:true});
 };
 const context=prior&&new URL(prior.href).searchParams.get('text');
 function update(){
   const key=document.documentElement.lang.toLowerCase().split('-')[0],l=labels[key==='nb'?'no':key]||labels.en;
   const desc=document.querySelector('#fb-purpose,#chat p');
   el('p').textContent=desc?.textContent||l[4];
   const contact='WhatsApp · '+l[0];
   const names=tgText[key==='nb'?'no':key]||tgText.en;tgRows.forEach((node,i)=>node.querySelector('b').textContent=names[i]);
   community.querySelector('b').textContent=names[0];
   toggle.setAttribute('aria-label','WhatsApp');
   close.setAttribute('aria-label',l[2]);
   const source=location.origin+location.pathname;
   const intro=context||'Hello, I would like to contact the archive editors.';
   const href=nums.map(n=>'https://wa.me/'+n+'?text='+encodeURIComponent(intro+'\nSource: '+source));
   host.querySelectorAll('[data-chat]').forEach(a=>{
     const i=+a.dataset.chat;a.href=href[i];
     if(a.matches('.wa-row'))a.querySelector('b').textContent=i?l[i]:names[1];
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
 let opener=toggle;
 function show(open,telegram=false){
   switchChannel(open&&telegram);
   panel.hidden=!open;panel.scrollTop=0;toggle.setAttribute('aria-expanded',String(open&&!telegram));
 }
 function dismiss(){show(false);if(opener.isConnected)opener.focus({preventScroll:true})}
 toggle.onclick=()=>{opener=toggle;show(panel.hidden||!tgRows[0].hidden);if(!panel.hidden)community.focus({preventScroll:true})};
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
})();


;(() => {
  // Public profiles. Keep the accessible names available even in the icon-only layout.
  function mountIcons() {
    if (document.getElementById('social-icons96') || /^\/(admin|editor)(?:[./]|$)/.test(location.pathname)) return;
    const footer = document.querySelector('body > footer') || document.querySelector('footer');
    const contact = !footer && document.querySelector('body > article');
    if (!footer && !contact) return;
    const sheet = document.createElement('link');
    sheet.rel = 'stylesheet';
    sheet.href = '/social96/social.css?v=icons1';
    document.head.append(sheet);
    const group = document.createElement('div');
    group.id = 'social-icons96';
    group.translate = false;
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', 'Archive editors');
    group.innerHTML = `<a href="https://t.me/+uhzLPbHU1wBlM2Y1" target="_blank" rel="noopener noreferrer" aria-label="Telegram · Certus Peptides Community" title="Telegram · Certus Peptides Community"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M21.6 3.3 2 10.9c-1.3.5-1.3 1.2-.2 1.6l5.1 1.6L18.3 7c.5-.3.9-.1.5.3l-9.2 8.3-.4 5 3-2.9 5.2 3.9c.9.5 1.5.3 1.7-.8L23 4.6c.3-1.3-.5-1.9-1.4-1.3Z"/></svg></a>
      <a aria-label="Instagram" href="https://www.instagram.com/hsuchiting/" target="_blank" rel="noopener noreferrer">
        <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.8"/><circle cx="12" cy="12" r="4.6"/><circle cx="18" cy="6.2" r="1.25" fill="currentColor" stroke="none"/>
        </svg>
      </a>
      <a aria-label="LinkedIn" href="https://www.linkedin.com/in/christine-lee-26392b425/" target="_blank" rel="noopener noreferrer">
        <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
          <path fill-rule="evenodd" d="M3.5 1h17A2.5 2.5 0 0 1 23 3.5v17a2.5 2.5 0 0 1-2.5 2.5h-17A2.5 2.5 0 0 1 1 20.5v-17A2.5 2.5 0 0 1 3.5 1ZM4.4 9.3v10.1h3.2V9.3ZM6 4.1a1.85 1.85 0 1 0 0 3.7 1.85 1.85 0 0 0 0-3.7Zm4 5.2v10.1h3.1v-5.1c0-1.34.25-2.52 1.87-2.52 1.56 0 1.63 1.28 1.63 2.58v5.04h3.16v-5.7c0-2.75-.6-4.65-3.73-4.65-1.36 0-2.48.7-3 1.62V9.3Z"/>
        </svg>
      </a>
      <a data-line-private aria-label="LINE private support" title="LINE private support" href="https://line.me/ti/p/PkGPNpH-2f" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><path fill-rule="evenodd" d="M12 1.7C5.7 1.7.6 5.8.6 11c0 4.4 3.9 8.2 9.2 9 .9.2 1 .5.8 1.6l-.16 1c-.1.7.3.82 1.15.48C18 20.15 23.4 15.54 23.4 11 23.4 5.8 18.3 1.7 12 1.7ZM4.1 8.2v5.3h3.5v-1.2H5.35V8.2ZM8.27 8.2v5.3h1.22V8.2ZM10.43 8.2v5.3h1.2v-3.1l2.22 3.1h1.17V8.2h-1.2v3.14L11.6 8.2ZM16 8.2v5.3h3.77v-1.14H17.2v-.98h2.33v-1.1H17.2v-.95h2.57V8.2Z"/></svg></a>
      <a aria-label="Facebook" href="https://www.facebook.com/people/Jiankangshop/61591750444875/" target="_blank" rel="noopener noreferrer">
        <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
          <path d="M23 12a11 11 0 1 0-12.72 10.87v-7.69H7.49V12h2.79V9.57c0-2.77 1.64-4.3 4.15-4.3 1.21 0 2.47.22 2.47.22v2.7h-1.39c-1.37 0-1.79.85-1.79 1.72V12h3.05l-.49 3.18h-2.56v7.69A11 11 0 0 0 23 12Z"/>
        </svg>
      </a>
      <a aria-label="TikTok" href="https://www.tiktok.com/@christinehsu74" target="_blank" rel="noopener noreferrer">
        <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
          <path d="M13.1 1.1h3.66a5.8 5.8 0 0 0 5.5 5.7v3.8a9.48 9.48 0 0 1-5.5-1.83V16A7 7 0 1 1 9.7 9.04l.89.05v3.86a3.17 3.17 0 1 0 2.51 3.1Z"/>
        </svg>
      </a>
      <a aria-label="X" href="https://x.com/ChristineTHsu" target="_blank" rel="noopener noreferrer">
        <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M2.1 2h5.95l5.05 6.68L18.9 2h2.25l-7 8.05L22.3 22h-5.92l-5.65-7.74L4 22H1.74l7.92-9.1L2.1 2Zm3.12 1.55 11.98 16.9h2.02L7.25 3.55Z" fill-rule="evenodd"/></svg>
      </a>
      <a aria-label="YouTube" href="https://www.youtube.com/channel/UCQnA2F4hgcD6C4utUcFkxgw" target="_blank" rel="noopener noreferrer">
        <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M12 4C9 4 4.5 4.1 3.2 4.5a3 3 0 0 0-2.1 2.1C.7 8 .65 10 .65 12s.05 4 .45 5.4a3 3 0 0 0 2.1 2.1C4.5 19.9 9 20 12 20s7.5-.1 8.8-.5a3 3 0 0 0 2.1-2.1c.4-1.4.45-3.4.45-5.4s-.05-4-.45-5.4a3 3 0 0 0-2.1-2.1C19.5 4.1 15 4 12 4ZM9.75 8.45v7.1L16 12Z"/></svg>
      </a>
      <a aria-label="Email" href="mailto:christinelee7147594168@gmail.com">
        <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><rect x="1.9" y="4.4" width="20.2" height="15.2" rx="2.7"/><path d="m2.7 6 8.2 6.4q1.1.9 2.2 0L21.3 6"/></g></svg>
      </a>`;
    const brand = footer?.querySelector('.company-footer-grid > div:first-child, .foot21 > div:first-child');
    const head = footer?.querySelector('.fb-foot-head, .footbrand');
    if (brand) brand.append(group);
    else if (head) head.after(group);
    else (footer || contact).append(group);
    // LINE chat belongs to the social row. Keep the shared invitation in Contact paths.
    const linePrivate=group.querySelector('[data-line-private]');
    const lang=(document.documentElement.lang||'en').split('-')[0].toLowerCase();
    const captions={
      en:['Contact paths','LINE private support','Join the LINE group'],
      de:['Kontakt','LINE-Privatchat','Der LINE-Gruppe beitreten'],
      fr:['Contact','Assistance privée sur LINE','Rejoindre le groupe LINE'],
      es:['Contacto','Asistencia privada por LINE','Unirse al grupo de LINE'],
      it:['Contatti','Assistenza privata su LINE','Entra nel gruppo LINE'],
      pt:['Contato','Atendimento privado no LINE','Entrar no grupo do LINE'],
      nl:['Contact','Privéchat via LINE','Word lid van de LINE-groep']
    };
    const [title,privateLabel,joinLabel]=captions[lang]||captions.en;
    linePrivate.title=privateLabel;
    linePrivate.setAttribute('aria-label',privateLabel);
    group.style.flexWrap='wrap';
    if(group.closest('.company-footer-grid')){
      const cell=group.parentElement;
      const arrange=()=>{
        const width=cell.clientWidth,coarse=window.matchMedia('(pointer:coarse)').matches;
        const n=group.children.length,cols=width >= n*(coarse?40:30)+2*(n-1)?n:Math.ceil(n/2);
        const size=Math.max(26,Math.min(coarse?44:40,Math.floor((width-2*(cols-1))/cols)));
        group.style.width=(cols*(size+2)-2)+'px';
        for(const item of group.children)item.style.width=size+'px';
      };
      arrange();
      if('ResizeObserver' in window)new ResizeObserver(arrange).observe(cell);
    }
    const join=document.createElement('a');
    join.dataset.lineGroup='';join.href="https://line.me/ti/g/7KdgyEFj8N";
    join.target='_blank';join.rel='noopener noreferrer';
    join.textContent=joinLabel;
    const list=footer?.querySelector('[aria-labelledby="footer-contact"] ul, #footer-contact + nav ul');
    if(list){
      const item=document.createElement('li');item.append(join);
      const anchor=list.querySelector('a[href^="https://chat.whatsapp.com/"]')||list.querySelector('a[href^="https://t.me/+"]');
      if(anchor?.closest('li'))anchor.closest('li').after(item);
      else list.append(item);
    }else{
      const paths=document.createElement('div'),heading=document.createElement('strong');
      paths.className='line-contact-paths';
      paths.setAttribute('role','group');paths.setAttribute('aria-label',title);
      paths.style.cssText='display:flex;align-items:center;flex-wrap:wrap;gap:4px 16px;grid-column:1 / -1;max-width:100%;margin:8px 0 16px;font:inherit;color:inherit';
      heading.textContent=title;
      heading.style.cssText='display:inline;margin:0;font-size:15px;font-weight:700;letter-spacing:normal;color:inherit';
      join.style.cssText='display:inline-flex;align-items:center;min-height:36px;margin:0;font-size:14px;color:inherit;text-decoration:underline;text-underline-offset:4px';
      paths.append(heading,join);group.after(paths);
    }

  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountIcons, {once:true});
  else mountIcons();
})();

;(() => {
  const path = location.pathname.replace(/\/index\.html$/, '/');
  if (!/^\/(?:(?:en|zh|de|fr|es|it|pt|nl|nexaph|uther)\/)?(?:contact(?:\.html|\/)?)?$/.test(path)) return;
  const files = '/social96/';
  const translations = {"en": "<section id=\"luna\" aria-labelledby=\"luna-name\" translate=\"no\">\n  <img src=\"/social96/chatx-luna.webp\" width=\"420\" height=\"420\" alt=\"\" loading=\"lazy\" decoding=\"async\">\n  <div class=\"luna-copy\">\n    <div><div class=\"luna-role\">Community assistant</div><h2 id=\"luna-name\">ChatX Luna</h2></div>\n    <p>Looking for a batch report or a discussion in our Telegram group? Luna can help you find the right post. For private order or delivery questions, contact <a class=\"luna-support\" href=\"https://t.me/CertusPeptidesSupport\" target=\"_blank\" rel=\"noopener noreferrer\">our support team</a>.</p>\n    <p translate=\"no\"><strong>Certus Peptides Community</strong><br><a class=\"luna-support community28\" href=\"https://chat.whatsapp.com/K17vRZOsp03FWNHS41x58D\" target=\"_blank\" rel=\"noopener noreferrer\">Join the WhatsApp group ↗</a><br><a class=\"luna-support community28\" href=\"https://t.me/+uhzLPbHU1wBlM2Y1\" target=\"_blank\" rel=\"noopener noreferrer\">Join the Telegram group ↗</a></p>\n  </div>\n  <a class=\"luna-chat\" href=\"https://t.me/CertusPeptidesLuna\" target=\"_blank\" rel=\"noopener noreferrer\">\n    <svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M21.88 3.37c-.3-.24-.82-.2-1.38.02L2.42 10.43c-1.24.49-1.21 1.16-.16 1.49l4.6 1.44L17.5 6.68c.47-.28.84-.13.54.16l-8.62 7.79-.33 4.75c.47 0 .67-.2.93-.46l2.23-2.16 4.64 3.42c.86.47 1.47.22 1.69-.8l3.48-14.87c.1-.49.06-.94-.18-1.14Z\"/></svg>\n    <span>Message Luna<small>Telegram · @CertusPeptidesLuna</small></span>\n  </a>\n</section>", "de": "<section id=\"luna\" aria-labelledby=\"luna-name\" translate=\"no\">\n  <img src=\"/social96/chatx-luna.webp\" width=\"420\" height=\"420\" alt=\"\" loading=\"lazy\" decoding=\"async\">\n  <div class=\"luna-copy\">\n    <div><div class=\"luna-role\">Community-Assistentin</div><h2 id=\"luna-name\">ChatX Luna</h2></div>\n    <p>Sie suchen einen Chargenbericht oder einen Beitrag in unserer Telegram-Gruppe? Luna hilft Ihnen bei der Suche. Bei persönlichen Fragen zu Bestellung oder Lieferung wenden Sie sich bitte an <a class=\"luna-support\" href=\"https://t.me/CertusPeptidesSupport\" target=\"_blank\" rel=\"noopener noreferrer\">unser Support-Team</a>.</p>\n    <p translate=\"no\"><strong>Certus Peptides Community</strong><br><a class=\"luna-support community28\" href=\"https://chat.whatsapp.com/K17vRZOsp03FWNHS41x58D\" target=\"_blank\" rel=\"noopener noreferrer\">Der WhatsApp-Gruppe beitreten ↗</a><br><a class=\"luna-support community28\" href=\"https://t.me/+uhzLPbHU1wBlM2Y1\" target=\"_blank\" rel=\"noopener noreferrer\">Der Telegram-Gruppe beitreten ↗</a></p>\n  </div>\n  <a class=\"luna-chat\" href=\"https://t.me/CertusPeptidesLuna\" target=\"_blank\" rel=\"noopener noreferrer\">\n    <svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M21.88 3.37c-.3-.24-.82-.2-1.38.02L2.42 10.43c-1.24.49-1.21 1.16-.16 1.49l4.6 1.44L17.5 6.68c.47-.28.84-.13.54.16l-8.62 7.79-.33 4.75c.47 0 .67-.2.93-.46l2.23-2.16 4.64 3.42c.86.47 1.47.22 1.69-.8l3.48-14.87c.1-.49.06-.94-.18-1.14Z\"/></svg>\n    <span>Luna schreiben<small>Telegram · @CertusPeptidesLuna</small></span>\n  </a>\n</section>", "fr": "<section id=\"luna\" aria-labelledby=\"luna-name\" translate=\"no\">\n  <img src=\"/social96/chatx-luna.webp\" width=\"420\" height=\"420\" alt=\"\" loading=\"lazy\" decoding=\"async\">\n  <div class=\"luna-copy\">\n    <div><div class=\"luna-role\">Assistante de la communauté</div><h2 id=\"luna-name\">ChatX Luna</h2></div>\n    <p>Vous cherchez un rapport de lot ou une discussion dans notre groupe Telegram ? Luna vous aide à les retrouver. Pour toute question privée sur une commande ou une livraison, contactez <a class=\"luna-support\" href=\"https://t.me/CertusPeptidesSupport\" target=\"_blank\" rel=\"noopener noreferrer\">notre équipe d’assistance</a>.</p>\n    <p translate=\"no\"><strong>Certus Peptides Community</strong><br><a class=\"luna-support community28\" href=\"https://chat.whatsapp.com/K17vRZOsp03FWNHS41x58D\" target=\"_blank\" rel=\"noopener noreferrer\">Rejoindre le groupe WhatsApp ↗</a><br><a class=\"luna-support community28\" href=\"https://t.me/+uhzLPbHU1wBlM2Y1\" target=\"_blank\" rel=\"noopener noreferrer\">Rejoindre le groupe Telegram ↗</a></p>\n  </div>\n  <a class=\"luna-chat\" href=\"https://t.me/CertusPeptidesLuna\" target=\"_blank\" rel=\"noopener noreferrer\">\n    <svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M21.88 3.37c-.3-.24-.82-.2-1.38.02L2.42 10.43c-1.24.49-1.21 1.16-.16 1.49l4.6 1.44L17.5 6.68c.47-.28.84-.13.54.16l-8.62 7.79-.33 4.75c.47 0 .67-.2.93-.46l2.23-2.16 4.64 3.42c.86.47 1.47.22 1.69-.8l3.48-14.87c.1-.49.06-.94-.18-1.14Z\"/></svg>\n    <span>Écrire à Luna<small>Telegram · @CertusPeptidesLuna</small></span>\n  </a>\n</section>", "es": "<section id=\"luna\" aria-labelledby=\"luna-name\" translate=\"no\">\n  <img src=\"/social96/chatx-luna.webp\" width=\"420\" height=\"420\" alt=\"\" loading=\"lazy\" decoding=\"async\">\n  <div class=\"luna-copy\">\n    <div><div class=\"luna-role\">Asistente de la comunidad</div><h2 id=\"luna-name\">ChatX Luna</h2></div>\n    <p>¿Buscas un informe de lote o una conversación en nuestro grupo de Telegram? Luna te ayuda a encontrarlo. Para consultas privadas sobre pedidos o envíos, escribe al <a class=\"luna-support\" href=\"https://t.me/CertusPeptidesSupport\" target=\"_blank\" rel=\"noopener noreferrer\">equipo de atención al cliente</a>.</p>\n    <p translate=\"no\"><strong>Certus Peptides Community</strong><br><a class=\"luna-support community28\" href=\"https://chat.whatsapp.com/K17vRZOsp03FWNHS41x58D\" target=\"_blank\" rel=\"noopener noreferrer\">Unirse al grupo de WhatsApp ↗</a><br><a class=\"luna-support community28\" href=\"https://t.me/+uhzLPbHU1wBlM2Y1\" target=\"_blank\" rel=\"noopener noreferrer\">Unirse al grupo de Telegram ↗</a></p>\n  </div>\n  <a class=\"luna-chat\" href=\"https://t.me/CertusPeptidesLuna\" target=\"_blank\" rel=\"noopener noreferrer\">\n    <svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M21.88 3.37c-.3-.24-.82-.2-1.38.02L2.42 10.43c-1.24.49-1.21 1.16-.16 1.49l4.6 1.44L17.5 6.68c.47-.28.84-.13.54.16l-8.62 7.79-.33 4.75c.47 0 .67-.2.93-.46l2.23-2.16 4.64 3.42c.86.47 1.47.22 1.69-.8l3.48-14.87c.1-.49.06-.94-.18-1.14Z\"/></svg>\n    <span>Escribir a Luna<small>Telegram · @CertusPeptidesLuna</small></span>\n  </a>\n</section>", "it": "<section id=\"luna\" aria-labelledby=\"luna-name\" translate=\"no\">\n  <img src=\"/social96/chatx-luna.webp\" width=\"420\" height=\"420\" alt=\"\" loading=\"lazy\" decoding=\"async\">\n  <div class=\"luna-copy\">\n    <div><div class=\"luna-role\">Assistente della community</div><h2 id=\"luna-name\">ChatX Luna</h2></div>\n    <p>Cerchi un rapporto di lotto o una discussione nel nostro gruppo Telegram? Luna ti aiuta nella ricerca. Per domande private su ordini o consegne, contatta <a class=\"luna-support\" href=\"https://t.me/CertusPeptidesSupport\" target=\"_blank\" rel=\"noopener noreferrer\">il servizio clienti</a>.</p>\n    <p translate=\"no\"><strong>Certus Peptides Community</strong><br><a class=\"luna-support community28\" href=\"https://chat.whatsapp.com/K17vRZOsp03FWNHS41x58D\" target=\"_blank\" rel=\"noopener noreferrer\">Entra nel gruppo WhatsApp ↗</a><br><a class=\"luna-support community28\" href=\"https://t.me/+uhzLPbHU1wBlM2Y1\" target=\"_blank\" rel=\"noopener noreferrer\">Entra nel gruppo Telegram ↗</a></p>\n  </div>\n  <a class=\"luna-chat\" href=\"https://t.me/CertusPeptidesLuna\" target=\"_blank\" rel=\"noopener noreferrer\">\n    <svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M21.88 3.37c-.3-.24-.82-.2-1.38.02L2.42 10.43c-1.24.49-1.21 1.16-.16 1.49l4.6 1.44L17.5 6.68c.47-.28.84-.13.54.16l-8.62 7.79-.33 4.75c.47 0 .67-.2.93-.46l2.23-2.16 4.64 3.42c.86.47 1.47.22 1.69-.8l3.48-14.87c.1-.49.06-.94-.18-1.14Z\"/></svg>\n    <span>Scrivi a Luna<small>Telegram · @CertusPeptidesLuna</small></span>\n  </a>\n</section>", "nl": "<section id=\"luna\" aria-labelledby=\"luna-name\" translate=\"no\">\n  <img src=\"/social96/chatx-luna.webp\" width=\"420\" height=\"420\" alt=\"\" loading=\"lazy\" decoding=\"async\">\n  <div class=\"luna-copy\">\n    <div><div class=\"luna-role\">Communityassistent</div><h2 id=\"luna-name\">ChatX Luna</h2></div>\n    <p>Zoekt u een batchrapport of een gesprek in onze Telegram-groep? Luna helpt u het juiste bericht te vinden. Neem voor persoonlijke vragen over bestellingen of leveringen contact op met <a class=\"luna-support\" href=\"https://t.me/CertusPeptidesSupport\" target=\"_blank\" rel=\"noopener noreferrer\">onze klantenservice</a>.</p>\n    <p translate=\"no\"><strong>Certus Peptides Community</strong><br><a class=\"luna-support community28\" href=\"https://chat.whatsapp.com/K17vRZOsp03FWNHS41x58D\" target=\"_blank\" rel=\"noopener noreferrer\">Word lid van de WhatsApp-groep ↗</a><br><a class=\"luna-support community28\" href=\"https://t.me/+uhzLPbHU1wBlM2Y1\" target=\"_blank\" rel=\"noopener noreferrer\">Word lid van de Telegram-groep ↗</a></p>\n  </div>\n  <a class=\"luna-chat\" href=\"https://t.me/CertusPeptidesLuna\" target=\"_blank\" rel=\"noopener noreferrer\">\n    <svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M21.88 3.37c-.3-.24-.82-.2-1.38.02L2.42 10.43c-1.24.49-1.21 1.16-.16 1.49l4.6 1.44L17.5 6.68c.47-.28.84-.13.54.16l-8.62 7.79-.33 4.75c.47 0 .67-.2.93-.46l2.23-2.16 4.64 3.42c.86.47 1.47.22 1.69-.8l3.48-14.87c.1-.49.06-.94-.18-1.14Z\"/></svg>\n    <span>Bericht aan Luna<small>Telegram · @CertusPeptidesLuna</small></span>\n  </a>\n</section>", "pt": "<section id=\"luna\" aria-labelledby=\"luna-name\" translate=\"no\">\n  <img src=\"/social96/chatx-luna.webp\" width=\"420\" height=\"420\" alt=\"\" loading=\"lazy\" decoding=\"async\">\n  <div class=\"luna-copy\">\n    <div><div class=\"luna-role\">Assistente da comunidade</div><h2 id=\"luna-name\">ChatX Luna</h2></div>\n    <p>Procura um relatório de lote ou uma conversa no nosso grupo do Telegram? A Luna ajuda a encontrar a publicação certa. Para questões privadas sobre encomendas ou entregas, contacte <a class=\"luna-support\" href=\"https://t.me/CertusPeptidesSupport\" target=\"_blank\" rel=\"noopener noreferrer\">a equipa de apoio</a>.</p>\n    <p translate=\"no\"><strong>Certus Peptides Community</strong><br><a class=\"luna-support community28\" href=\"https://chat.whatsapp.com/K17vRZOsp03FWNHS41x58D\" target=\"_blank\" rel=\"noopener noreferrer\">Entrar no grupo de WhatsApp ↗</a><br><a class=\"luna-support community28\" href=\"https://t.me/+uhzLPbHU1wBlM2Y1\" target=\"_blank\" rel=\"noopener noreferrer\">Entrar no grupo de Telegram ↗</a></p>\n  </div>\n  <a class=\"luna-chat\" href=\"https://t.me/CertusPeptidesLuna\" target=\"_blank\" rel=\"noopener noreferrer\">\n    <svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M21.88 3.37c-.3-.24-.82-.2-1.38.02L2.42 10.43c-1.24.49-1.21 1.16-.16 1.49l4.6 1.44L17.5 6.68c.47-.28.84-.13.54.16l-8.62 7.79-.33 4.75c.47 0 .67-.2.93-.46l2.23-2.16 4.64 3.42c.86.47 1.47.22 1.69-.8l3.48-14.87c.1-.49.06-.94-.18-1.14Z\"/></svg>\n    <span>Escrever à Luna<small>Telegram · @CertusPeptidesLuna</small></span>\n  </a>\n</section>"};
  const init = () => {
    if (document.getElementById('luna')) return;
    const footer = document.querySelector('footer');
    const article = document.querySelector('body > article');
    if (!footer && !article) return;
    const sheet = document.createElement('link');
    sheet.rel = 'stylesheet';
    sheet.href = files + 'luna-v1.css?v=2';
    document.head.append(sheet);
    let current;
    function update() {
      const lang = (document.documentElement.lang || 'en').toLowerCase().split('-')[0];
      const key = Object.prototype.hasOwnProperty.call(translations, lang) ? lang : 'en';
      if (current && current.lang === key && current.isConnected) return;
      const template = document.createElement('template');
      template.innerHTML = translations[key];
      const card = template.content.firstElementChild;
      card.lang = key;
      if (current && current.isConnected) current.replaceWith(card);
      else if (footer) footer.before(card);
      else article.after(card);
      current = card;
    }
    update();
    new MutationObserver(update).observe(document.documentElement, {attributes:true,attributeFilter:['lang']});
    if (location.hash === '#luna') {
      const reveal = () => current.scrollIntoView({block:'center'});
      sheet.addEventListener('load', reveal, {once:true});
      requestAnimationFrame(reveal);
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();

;(() => {
  const words = {"en": ["Prefer WhatsApp?", "Ask our independent B2B team for a quote and current availability. Your draft includes this page and your topic.", "For support from the original publisher, use its own contact details.", "Chat with procurement", "WhatsApp assistant", "Use the detailed form", "Inquiry type", "Wholesale quote", "Testing", "Custom packaging", "Restocking", "Hello! Could you confirm availability and send me a quote?", "Prepare a detailed inquiry", "Item and specification", "Quantity and unit", "Destination", "Documents needed"], "de": ["Lieber per WhatsApp?", "Fragen Sie unser unabhängiges B2B-Team nach einem Angebot und der Verfügbarkeit. Der Entwurf enthält diese Seite und Ihr Thema.", "Für Hilfe vom Originalanbieter wenden Sie sich direkt an ihn.", "Einkauf kontaktieren", "WhatsApp-Assistenz", "Zum Anfrageformular", "Anliegen", "Großhandelsangebot", "Prüfung", "Individuelle Verpackung", "Nachbestellung", "Guten Tag! Können Sie die Verfügbarkeit bestätigen und ein Angebot senden?", "Detaillierte Anfrage vorbereiten", "Artikel und Spezifikation", "Menge und Einheit", "Zielort", "Benötigte Unterlagen"], "fr": ["Vous préférez WhatsApp ?", "Demandez un devis et les disponibilités à notre équipe B2B indépendante. Le brouillon indique cette page et votre demande.", "Pour obtenir l’aide de l’éditeur d’origine, contactez-le directement.", "Contacter le service achats", "Assistance WhatsApp", "Ouvrir le formulaire détaillé", "Objet", "Devis de gros", "Analyses", "Emballage personnalisé", "Réapprovisionnement", "Bonjour, pourriez-vous confirmer les disponibilités et me transmettre un devis ?", "Préparer une demande détaillée", "Article et spécification", "Quantité et unité", "Destination", "Documents requis"], "es": ["¿Prefiere WhatsApp?", "Pida presupuesto y consulte la disponibilidad con nuestro equipo B2B independiente. El borrador incluye esta página y el tema.", "Para obtener asistencia del editor original, contacte directamente con él.", "Hablar con compras", "Asistente de WhatsApp", "Usar el formulario detallado", "Consulta", "Presupuesto mayorista", "Análisis", "Envase personalizado", "Reposición", "Hola, ¿podrían confirmar la disponibilidad y enviarme un presupuesto?", "Preparar una consulta detallada", "Artículo y especificación", "Cantidad y unidad", "Destino", "Documentos necesarios"], "it": ["Preferisci WhatsApp?", "Chiedi un preventivo e verifica la disponibilità con il nostro team B2B indipendente. La bozza include questa pagina e l’argomento.", "Per assistenza dall’editore originale, contattalo direttamente.", "Contatta l’ufficio acquisti", "Assistente WhatsApp", "Apri il modulo dettagliato", "Richiesta", "Preventivo all’ingrosso", "Analisi", "Confezione personalizzata", "Riassortimento", "Buongiorno, potete confermare la disponibilità e inviarmi un preventivo?", "Prepara una richiesta dettagliata", "Articolo e specifiche", "Quantità e unità", "Destinazione", "Documenti richiesti"], "pt": ["Prefere o WhatsApp?", "Peça um orçamento e consulte a disponibilidade junto da nossa equipa B2B independente. O rascunho inclui esta página e o assunto.", "Para obter apoio do editor original, contacte-o diretamente.", "Falar com a equipa de compras", "Assistente do WhatsApp", "Usar o formulário detalhado", "Assunto", "Orçamento grossista", "Análises", "Embalagem personalizada", "Reposição", "Olá! Podem confirmar a disponibilidade e enviar-me um orçamento?", "Preparar um pedido detalhado", "Artigo e especificação", "Quantidade e unidade", "Destino", "Documentos necessários"], "nl": ["Liever via WhatsApp?", "Vraag ons onafhankelijke B2B-team om een offerte en controleer de beschikbaarheid. Het concept bevat deze pagina en je onderwerp.", "Neem voor hulp van de oorspronkelijke uitgever rechtstreeks contact met hen op.", "Chat met het inkoopteam", "WhatsApp-assistent", "Open het aanvraagformulier", "Onderwerp", "Groothandelsofferte", "Analyse", "Verpakking op maat", "Nabestelling", "Goedendag, kunt u de beschikbaarheid bevestigen en een offerte sturen?", "Uitgebreide aanvraag voorbereiden", "Artikel en specificatie", "Aantal en eenheid", "Bestemming", "Vereiste documenten"], "sv": ["Föredrar du WhatsApp?", "Be vårt oberoende B2B-team om en offert och aktuell tillgänglighet. Utkastet innehåller denna sida och ditt ämne.", "Kontakta den ursprungliga utgivaren direkt för support.", "Kontakta inköp", "WhatsApp-assistent", "Öppna formuläret", "Ämne", "Grossistoffert", "Analys", "Anpassad förpackning", "Påfyllning", "Hej! Kan ni bekräfta tillgängligheten och skicka en offert?", "Förbered en detaljerad förfrågan", "Artikel och specifikation", "Antal och enhet", "Destination", "Dokument som behövs"], "da": ["Foretrækker du WhatsApp?", "Bed vores uafhængige B2B-team om et tilbud og aktuel tilgængelighed. Udkastet indeholder denne side og dit emne.", "Kontakt den oprindelige udgiver direkte for support.", "Kontakt indkøb", "WhatsApp-assistent", "Åbn formularen", "Emne", "Engrostilbud", "Analyse", "Tilpasset emballage", "Genbestilling", "Hej! Kan I bekræfte tilgængeligheden og sende et tilbud?", "Forbered en detaljeret forespørgsel", "Vare og specifikation", "Antal og enhed", "Destination", "Nødvendige dokumenter"], "nb": ["Foretrekker du WhatsApp?", "Be vårt uavhengige B2B-team om tilbud og tilgjengelighet. Utkastet inneholder denne siden og emnet ditt.", "Kontakt den opprinnelige utgiveren direkte for hjelp.", "Kontakt innkjøp", "WhatsApp-assistent", "Åpne skjemaet", "Emne", "Grossisttilbud", "Analyse", "Tilpasset emballasje", "Etterbestilling", "Hei! Kan dere bekrefte tilgjengelighet og sende et tilbud?", "Forbered en detaljert forespørsel", "Vare og spesifikasjon", "Antall og enhet", "Destinasjon", "Nødvendige dokumenter"], "fi": ["Käytätkö mieluummin WhatsAppia?", "Pyydä riippumattomalta B2B-tiimiltämme tarjous ja saatavuustiedot. Luonnos sisältää tämän sivun ja aiheesi.", "Saat julkaisijan tukea ottamalla suoraan yhteyttä alkuperäiseen julkaisijaan.", "Ota yhteyttä hankintaan", "WhatsApp-avustaja", "Avaa lomake", "Aihe", "Tukkutarjous", "Testaus", "Räätälöity pakkaus", "Täydennystilaus", "Hei! Voitteko vahvistaa saatavuuden ja lähettää tarjouksen?", "Valmistele yksityiskohtainen kysely", "Tuote ja tekniset tiedot", "Määrä ja yksikkö", "Määränpää", "Tarvittavat asiakirjat"], "zh": ["更喜欢使用 WhatsApp？", "向独立 B2B 团队咨询报价和供货情况。消息草稿会注明本页网址及咨询类型。", "如需原发布方支持，请直接联系原发布方。", "联系采购团队", "WhatsApp 助理", "填写详细询价表", "咨询类型", "批发询价", "检测", "包装定制", "补货", "您好，请问当前有货吗？请提供报价。", "准备详细询价", "产品及规格", "数量及单位", "目的地", "所需文件"]};
  const mode = 'git';
  const routes = {git:/\/(quote|contact)\.html$/, fifty:/\/contact\/?$/, direct:/\/contact\/?$/, library:/^#(quote|contact)(?:\?|$)/};
  const selected = ['wholesale','testing','oem','storage'];
  let lastRoute = '', topic = Math.max(0,selected.indexOf(new URLSearchParams(location.search).get('service')));
  function mount() {
    const spa = mode === 'library';
    const url = spa ? location.hash : location.pathname;
    const match = routes[mode].exec(url);
    if (!match) return;
    const article = mode === 'direct' ? document.querySelector('body>article') : document.querySelector('main');
    const before = spa ? article?.querySelector('.head') : article?.querySelector('h1');
    if (!before || (spa && !article.querySelector('.tool78'))) return;
    const lang = (document.documentElement.lang||'en').toLowerCase().split('-')[0];
    const l = words[lang] || words.en;
    const source = location.origin + location.pathname + (spa ? '#' + match[1] : '');
    const key = lang + source;
    const current = document.getElementById('quick-quote95');
    if (key === lastRoute && current) return;
    current?.remove();
    lastRoute = key;
    const card = document.createElement('div');
    card.id = 'quick-quote95';
    card.setAttribute('translate','no');
    card.style.cssText = 'display:block;grid-column:1/-1;max-width:100%;min-width:0;width:100%;margin:1.2rem 0;clear:both;box-sizing:border-box;container-type:inline-size';
    const root = card.attachShadow({mode:'open'});
    root.innerHTML = `<style>
    *{box-sizing:border-box}
    section{background:linear-gradient(120deg,#edf9f4,#f8fbfc);color:#153d43;border:1px solid #b8ddd2;border-radius:18px;padding:clamp(16px,3cqw,30px);font:400 16px/1.5 system-ui,sans-serif;text-transform:none;letter-spacing:normal;text-align:left;overflow-wrap:anywhere;display:grid;align-items:center;gap:18px 32px}
    h2{color:#143c43;font-size:clamp(23px,4cqw,32px);line-height:1.14;margin:6px 0 10px;letter-spacing:-.035em}
    p{margin:0;max-width:58ch;color:#315663}small{display:block;margin:.55rem 0 0;color:#435d66;font-size:.85rem}
    strong{color:#096246;font-size:.8rem;font-weight:750;text-transform:uppercase;letter-spacing:.07em}
    .options{display:grid;gap:9px;min-width:0}
    a,select{font:inherit;width:100%;border-radius:11px;border:1px solid #8fbab0;background:white;color:#105644;min-height:46px;min-width:0;text-decoration:none}
    a{padding:11px 10px;text-align:center;font-weight:650;font-size:15px;line-height:1.4;display:flex;align-items:center;justify-content:center;gap:8px}
    .primary,a:hover{background:#096347;color:white;border-color:#096347}
    .primary:hover{background:#074a37}
    select{display:block;padding:7px 9px;color:#163d43;margin-top:4px;max-width:100%;text-overflow:ellipsis}
    label{font-weight:600;font-size:.88rem}select{font-size:16px;font-weight:450}
    svg{flex:none}a:focus-visible,select:focus-visible{outline:3px solid #115879;outline-offset:2px}
    a.more{font-size:.91rem;min-height:0;display:inline-flex;justify-content:start;text-align:left;width:auto;border:0;background:none;padding:0;margin-top:.85rem;color:#125e52;text-decoration:underline;text-underline-offset:3px}
    @container (min-width:680px){section{grid-template-columns:minmax(0,1fr) minmax(250px,34%)}}
    </style><section aria-labelledby="qtitle"><div><strong>B2B · WhatsApp</strong><h2 id="qtitle">${l[0]}</h2><p>${l[1]}</p>${mode==='git'?'':'<small>'+l[2]+'</small>'}</div>
    <div class="options"><label>${l[6]}<select></select></label><a class="primary" rel="noopener noreferrer" target="_blank"><svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 17a10 10 0 1 1 3.7 3.8L2 22l1.5-5Z"/><path d="M8 7c-1.6 1.4-.7 4.5 2 7s5.7 3.4 7 1.5l-2.8-2-1.2 1a10 10 0 0 1-3.7-3.9l.9-1.2L8.8 7Z"/></svg><span>${l[3]} ↗</span></a><a class="assistant" rel="noopener noreferrer" target="_blank">${l[4]} ↗</a></div></section>`;
    const select = root.querySelector('select');
    selected.forEach((v,i)=>select.add(new Option(l[7+i],v)));
    select.selectedIndex = topic;
    const detail = document.createElement('a');
    detail.className = 'more';
    detail.textContent = l[12] + ' ↗';
    root.querySelector('section>div').append(detail);
    if (mode==='git') {
      detail.href = 'quote.html#briefForm34';
      detail.textContent = l[5] + (match[1]==='quote'?' ↓':' ↗');
    } else {
      detail.target = '_blank';
      detail.rel = 'noopener noreferrer';
    }
    function update() {
      topic = select.selectedIndex;
      const text = [l[11], 'B2B · ' + l[topic+7], 'Source: ' + source];
      const href = (number,kind,extra=[]) => 'https://wa.me/' + number + '?text=' + encodeURIComponent([...text,kind,...extra].join('\n'));
      root.querySelector('.primary').href = href('15054034219','Quick quote · Business');
      root.querySelector('.assistant').href = href('447344068989','Quick quote · Assistant');
      if (mode!=='git') detail.href = href('15054034219','Detailed quote · Business',['',...l.slice(13).map(item=>item+'  ____')]);
    }
    select.addEventListener('change',update);
    update();
    before.after(card);
  }
  function start(){
    if(mode==='library'){
      const main = document.querySelector('main');
      if(main)new MutationObserver(mount).observe(main,{childList:true});
      window.addEventListener('hashchange',mount);
    }
    new MutationObserver(mount).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    mount();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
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
