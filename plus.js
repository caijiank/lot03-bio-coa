(()=>{
const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s)),data=window.records,by=Array.from(new Map(data.map(x=>[x.url,x])).values()),file=location.pathname.split('/').pop(),current=by.find(x=>x.url===file),key='archive-'+document.body.className
let state={saved:[],compare:[],zh:false}
try{Object.assign(state,JSON.parse(localStorage.getItem(key)||'{}'))}catch{}
function store(){try{localStorage.setItem(key,JSON.stringify(state))}catch{}}
function el(tag,txt,cls){const x=document.createElement(tag);if(txt)x.textContent=txt;if(cls)x.className=cls;return x}
function btn(t,fn,cls){const b=el('button',t,cls);b.type='button';b.onclick=fn;return b}
function link(t,u,cls){const a=el('a',t,cls);a.href=u;return a}
const cn=state.zh,tr=(en,zh)=>cn?zh:en
const modal=el('dialog');document.body.append(modal)
modal.addEventListener('close',()=>modal.replaceChildren())
function pop(title){const bar=el('div',null,'row');bar.append(el('b',title),btn('× '+tr('Close','关闭'),()=>modal.close()));modal.replaceChildren(bar);modal.showModal();return bar}
function preview(r){const bar=pop(r.name+' · '+r.lot);const a=link(tr('Open original ↗','打开原件 ↗'),r.pdf);a.target='_blank';a.rel='noopener';bar.prepend(a);let frame=el('iframe');frame.title=r.name;frame.referrerPolicy='no-referrer';frame.src=r.pdf;modal.append(el('p',tr('If the viewer is blocked, open the original PDF.','若预览受限，请打开原始 PDF。'),'muted'),frame)}
function toggle(k,r){let a=state[k];if(a.includes(r.url))a.splice(a.indexOf(r.url),1);else{if(k==='compare'&&a.length>=4){alert(tr('Select up to four records. Remove one in My list first.','最多对比四项，请先从我的列表移除一项。'));return}a.push(r.url)}store();update()}
function action(b,k,r){b.dataset.key=k;b.dataset.url=r.url;b.onclick=()=>toggle(k,r)}
function update(){
 if($('#saved'))draw()
 for(let b of $$('button[data-key]')){let on=state[b.dataset.key].includes(b.dataset.url);b.textContent=b.dataset.key==='saved'?(on?tr('★ Saved','★ 已收藏'):tr('☆ Save','☆ 收藏')):(on?tr('✓ Comparing','✓ 已对比'):tr('+ Compare','+ 对比'));b.setAttribute('aria-pressed',on)}
}
function controls(r){let box=el('div',null,'controls');for(let k of ['saved','compare']){let b=btn('',null);action(b,k,r);box.append(b)}return box}
function draw(){
 let wrap=$('#saved');wrap.replaceChildren();let list=by.filter(r=>state.saved.includes(r.url)||state.compare.includes(r.url))
 if(!list.length)wrap.append(link(tr('Browse the catalog to add a record →','浏览目录并添加条目 →'),'catalog.html','btn'))
 const g=el('div',null,'grid');for(let r of list){let card=el('div',null,'card');card.append(link(r.name,r.url),controls(r));g.append(card)}wrap.append(g)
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
document.body.append(dock,link('WhatsApp','contact.html#whatsapp','floatwa'))
const copywa=$('#copywa')
if(copywa)copywa.onclick=async()=>{try{await navigator.clipboard.writeText('+447344068989');copywa.textContent=tr('Copied','已复制')}catch{copywa.textContent='+447344068989'}}
$('header nav').append(btn(cn?'English':'简体中文',()=>{state.zh=!cn;store();location.reload()},'lang'))
update()
if(cn){document.documentElement.lang='zh-CN';const dictionary=window.translations||{};let walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let node;while(node=walker.nextNode()){if(['SCRIPT','STYLE'].includes(node.parentElement.tagName))continue;let v=node.nodeValue.trim();if(node.parentElement.tagName==='OPTION')continue;let key=v.replace(/^[←] | [→↗↓]$/g,'');if(Object.hasOwn(dictionary,key))node.nodeValue=node.nodeValue.replace(key,dictionary[key]);else node.nodeValue=node.nodeValue.replace('Reference site · No sales','资料站 · 不销售').replace('Original site:','原站：').replace('Independent archive','独立资料库').replace(' enquiries ·',' 咨询 ·').replace('Documents:','报告数：').replace('Distinct lots:','批次数：').replace(/(\d+) reports?/,'$1 份报告')}for(let a of $$('input[placeholder]'))a.placeholder=a.id==='faq'?'搜索常见问题':'搜索产品名称或批号';for(let sel of $$('select'))if(sel.closest('.tools'))sel.options[0].textContent='全部分类'}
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
