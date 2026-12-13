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
if(copywa)copywa.onclick=async()=>{try{await navigator.clipboard.writeText('+447344068989');copywa.textContent=tr('Copied','已复制')}catch{copywa.textContent='+447344068989'}}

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
const picker=document.querySelector('#locale25'),menu=document.querySelector('.more27')
if(!picker)return
const key='archive-'+document.body.className
function read(){try{return JSON.parse(localStorage.getItem(key)||'{}')}catch{return {}}}
const state=read(),lang=new URLSearchParams(location.search).get('lang')||state.locale|| (state.zh?'zh-CN':'en-US')
picker.value=lang
picker.onchange=()=>{try{localStorage.setItem(key,JSON.stringify({...read(),locale:picker.value,zh:picker.value==='zh-CN'}));location.reload()}catch{location.search='?lang='+picker.value}}
const head=picker.closest('header')
picker.previousElementSibling.textContent=lang.startsWith('en')?(lang==='en-US'?'EN':'UK'):lang.split('-')[0].toUpperCase()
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
const moreLabels={de:'Mehr',fr:'Plus',it:'Altro',es:'Más',nl:'Meer',fi:'Lisää',sv:'Mer',da:'Mere',nb:'Mer','pt-PT':'Mais','zh-CN':'更多'}
if(moreLabels[lang])head.querySelector('.more27 summary').textContent=moreLabels[lang]
document.documentElement.lang=lang
if(lang==='zh-CN'||lang==='en-US')return
const data={
'en-US':'Home|Products|Manufacturing|COA library|Guides|Resources|Request a quote|Gallery|Partners|Contact|My list|About & FAQ|Find a COA|Custom peptide packaging|Shipping & delivery|Peptide wholesale in China|Retatrutide wholesale|Peptide pens & cartridges|Starting a pen business|Made-to-order manufacturing|Peptide nasal spray guide|Product gallery|All images|Featured|Search images|Product catalog|Catalog entries|Certificates|Laboratories|Explore|Company|Privacy|Terms|Blog|Vial line footage|Search by name or lot|View gallery|Contact this site|Back to top|Quality guide|Field notes|Search name or lot number|View product|Open email draft|Find reports|Reading a COA|View all entries|Featured records',
de:'Startseite|Produkte|Herstellung|COA-Archiv|Leitfäden|Ressourcen|Angebot anfragen|Galerie|Partner|Kontakt|Meine Liste|Über uns & FAQ|COA suchen|Individuelle Verpackung|Versand & Lieferung|Peptidgroßhandel in China|Retatrutid-Großhandel|Peptid-Pens & Patronen|Einstieg ins Pen-Geschäft|Auftragsfertigung|Nasenspray-Leitfaden|Produktgalerie|Alle Bilder|Auswahl|Bilder suchen|Produktkatalog|Katalogeinträge|Zertifikate|Labore|Entdecken|Unternehmen|Datenschutz|Bedingungen|Blog|Produktionsvideo|Nach Name oder Charge suchen|Galerie ansehen|Kontakt aufnehmen|Nach oben|Qualitätsleitfaden|Notizen|Name oder Charge suchen|Produkt ansehen|E-Mail-Entwurf öffnen|Berichte suchen|COA lesen|Alle Einträge|Ausgewählte Einträge',
fr:'Accueil|Produits|Fabrication|Bibliothèque COA|Guides|Ressources|Demander un devis|Galerie|Partenaires|Contact|Ma liste|À propos et FAQ|Trouver un COA|Emballage personnalisé|Expédition et livraison|Vente en gros en Chine|Rétatrutide en gros|Stylos et cartouches|Lancer une activité de stylos|Fabrication sur mesure|Guide du spray nasal|Galerie de produits|Toutes les images|Sélection|Rechercher des images|Catalogue de produits|Références|Certificats|Laboratoires|Explorer|Entreprise|Confidentialité|Conditions|Blog|Vidéo de production|Recherche par nom ou lot|Voir la galerie|Nous contacter|Haut de page|Guide qualité|Notes|Nom ou numéro de lot|Voir le produit|Ouvrir le brouillon|Trouver les rapports|Lire un COA|Tout voir|À la une',
es:'Inicio|Productos|Fabricación|Biblioteca COA|Guías|Recursos|Pedir presupuesto|Galería|Socios|Contacto|Mi lista|Información y preguntas|Buscar COA|Envases personalizados|Envío y entrega|Venta al por mayor en China|Retatrutida al por mayor|Plumas y cartuchos|Negocio de plumas|Fabricación a medida|Guía de aerosol nasal|Galería de productos|Todas las imágenes|Destacados|Buscar imágenes|Catálogo de productos|Referencias|Certificados|Laboratorios|Explorar|Empresa|Privacidad|Condiciones|Blog|Vídeo de producción|Buscar por nombre o lote|Ver galería|Contactar|Volver arriba|Guía de calidad|Notas|Nombre o lote|Ver producto|Abrir borrador|Buscar informes|Leer un COA|Ver todo|Registros destacados',
it:'Home|Prodotti|Produzione|Archivio COA|Guide|Risorse|Richiedi preventivo|Galleria|Partner|Contatti|La mia lista|Chi siamo e FAQ|Cerca COA|Confezioni personalizzate|Spedizione e consegna|Ingrosso in Cina|Retatrutide all’ingrosso|Penne e cartucce|Avviare un’attività di penne|Produzione su misura|Guida allo spray nasale|Galleria prodotti|Tutte le immagini|In evidenza|Cerca immagini|Catalogo prodotti|Voci|Certificati|Laboratori|Esplora|Azienda|Privacy|Condizioni|Blog|Video di produzione|Cerca per nome o lotto|Vedi galleria|Contattaci|Torna su|Guida alla qualità|Note|Nome o lotto|Vedi prodotto|Apri bozza|Cerca rapporti|Leggere un COA|Vedi tutto|Voci in evidenza',
nl:'Start|Producten|Productie|COA-bibliotheek|Gidsen|Bronnen|Offerte aanvragen|Galerij|Partners|Contact|Mijn lijst|Over ons en FAQ|COA zoeken|Verpakking op maat|Verzending en levering|Groothandel in China|Retatrutide groothandel|Pennen en patronen|Een penbedrijf starten|Productie op maat|Neusspraygids|Productgalerij|Alle afbeeldingen|Uitgelicht|Afbeeldingen zoeken|Productcatalogus|Vermeldingen|Certificaten|Laboratoria|Verkennen|Bedrijf|Privacy|Voorwaarden|Blog|Productievideo|Zoeken op naam of batch|Galerij bekijken|Contact opnemen|Naar boven|Kwaliteitsgids|Notities|Naam of batchnummer|Product bekijken|E-mail opstellen|Rapporten zoeken|Een COA lezen|Alles bekijken|Uitgelichte items',
fi:'Etusivu|Tuotteet|Valmistus|COA-kirjasto|Oppaat|Resurssit|Pyydä tarjous|Galleria|Kumppanit|Yhteystiedot|Oma lista|Tietoa ja UKK|Hae COA|Yksilölliset pakkaukset|Kuljetus ja toimitus|Tukkukauppa Kiinassa|Retatrutidin tukkumyynti|Kynät ja säiliöt|Kynäliiketoiminnan aloitus|Tilausvalmistus|Nenäsumuteopas|Tuotegalleria|Kaikki kuvat|Poiminnat|Hae kuvia|Tuoteluettelo|Tuotteita|Todistukset|Laboratoriot|Tutustu|Yritys|Tietosuoja|Ehdot|Blogi|Tuotantovideo|Hae nimellä tai erällä|Näytä galleria|Ota yhteyttä|Takaisin ylös|Laatuopas|Muistiinpanot|Nimi tai eränumero|Näytä tuote|Avaa sähköpostiluonnos|Hae raportteja|COA:n lukeminen|Näytä kaikki|Poimintoja',
nb:'Hjem|Produkter|Produksjon|COA-bibliotek|Veiledninger|Ressurser|Be om tilbud|Galleri|Partnere|Kontakt|Min liste|Om oss og FAQ|Finn COA|Tilpasset emballasje|Frakt og levering|Engroshandel i Kina|Retatrutid i engros|Penner og patroner|Starte en pennvirksomhet|Produksjon på bestilling|Nesesprayguide|Produktgalleri|Alle bilder|Utvalgte|Søk etter bilder|Produktkatalog|Oppføringer|Sertifikater|Laboratorier|Utforsk|Selskap|Personvern|Vilkår|Blogg|Produksjonsvideo|Søk på navn eller parti|Vis galleri|Kontakt oss|Til toppen|Kvalitetsguide|Notater|Navn eller partinummer|Vis produkt|Åpne e-postutkast|Finn rapporter|Lese et COA|Vis alle|Utvalgte oppføringer',
sv:'Hem|Produkter|Tillverkning|COA-bibliotek|Guider|Resurser|Begär offert|Galleri|Partner|Kontakt|Min lista|Om oss och frågor|Hitta COA|Anpassad förpackning|Frakt och leverans|Partihandel i Kina|Retatrutid i parti|Pennor och patroner|Starta pennföretag|Beställningstillverkning|Guide till nässpray|Produktgalleri|Alla bilder|Utvalda|Sök bilder|Produktkatalog|Poster|Intyg|Laboratorier|Utforska|Företag|Integritet|Villkor|Blogg|Produktionsvideo|Sök på namn eller parti|Visa galleri|Kontakta oss|Till toppen|Kvalitetsguide|Anteckningar|Namn eller partinummer|Visa produkt|Öppna utkast|Hitta rapporter|Läsa ett COA|Visa alla|Utvalda poster',
da:'Forside|Produkter|Produktion|COA-bibliotek|Vejledninger|Ressourcer|Få et tilbud|Galleri|Partnere|Kontakt|Min liste|Om os og FAQ|Find COA|Tilpasset emballage|Fragt og levering|Engroshandel i Kina|Retatrutid i engros|Penne og patroner|Start en pennevirksomhed|Specialproduktion|Næsesprayguide|Produktgalleri|Alle billeder|Udvalgte|Søg billeder|Produktkatalog|Poster|Certifikater|Laboratorier|Udforsk|Virksomhed|Privatliv|Vilkår|Blog|Produktionsvideo|Søg efter navn eller parti|Vis galleri|Kontakt os|Til toppen|Kvalitetsguide|Noter|Navn eller partinummer|Vis produkt|Åbn mailkladde|Find rapporter|Læs et COA|Vis alle|Udvalgte poster',
'pt-PT':'Início|Produtos|Fabrico|Biblioteca COA|Guias|Recursos|Pedir orçamento|Galeria|Parceiros|Contacto|A minha lista|Sobre nós e FAQ|Encontrar COA|Embalagem personalizada|Envio e entrega|Comércio por grosso na China|Retatrutida por grosso|Canetas e cartuchos|Criar um negócio de canetas|Fabrico por encomenda|Guia de spray nasal|Galeria de produtos|Todas as imagens|Destaques|Pesquisar imagens|Catálogo de produtos|Registos|Certificados|Laboratórios|Explorar|Empresa|Privacidade|Termos|Blogue|Vídeo de produção|Pesquisar por nome ou lote|Ver galeria|Contacte-nos|Voltar ao topo|Guia de qualidade|Notas|Nome ou lote|Ver produto|Abrir rascunho|Procurar relatórios|Ler um COA|Ver tudo|Registos em destaque'}
const lead={
de:['Produkte und Prüfberichte','Vergleichen Sie Produkte, prüfen Sie Chargen und lesen Sie die zugehörigen Laborberichte.'],
nl:['Producten en testrapporten','Vergelijk producten, controleer batchnummers en bekijk de bijbehorende laboratoriumrapporten.'],
fr:['Produits et rapports d’analyse','Comparez les produits, vérifiez les lots et consultez les rapports de laboratoire associés.'],
it:['Prodotti e rapporti di analisi','Confronta i prodotti, verifica i lotti e consulta i rapporti di laboratorio.'],
fi:['Tuotteet ja analyysiraportit','Vertaile tuotteita, tarkista eränumerot ja tutustu laboratorioraportteihin.'],
nb:['Produkter og analyserapporter','Sammenlign produkter, sjekk partinumre og les laboratorierapportene.'],
sv:['Produkter och analysrapporter','Jämför produkter, kontrollera partinummer och läs laboratorierapporterna.'],
da:['Produkter og analyserapporter','Sammenlign produkter, kontrollér partinumre og læs laboratorierapporterne.'],
es:['Productos e informes de análisis','Compara productos, comprueba los lotes y consulta los informes de laboratorio.'],
'pt-PT':['Produtos e relatórios de análise','Compare produtos, confirme os lotes e consulte os relatórios laboratoriais.']}
if(lang==='en-GB'){
 const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
 while(w.nextNode())if(!w.currentNode.parentElement.closest('script,style,select,code'))w.currentNode.nodeValue=w.currentNode.nodeValue.replace(/fulfillment/g,'fulfilment').replace(/organization/g,'organisation').replace(/catalog/g,'catalogue').replace(/Catalog/g,'Catalogue')
 return
}
if(!lead[lang])return
const en=data['en-US'].split('|'),local=data[lang].split('|'),dict=Object.fromEntries(en.map((x,i)=>[x,local[i]]))
Object.assign(dict,{Catalog:local[1],COA:local[3],Reports:local[3],'Image gallery':local[21],'Certificate library':local[3],'Manufacturing records':local[2],'Packaging & labels':local[13]})
dict['Catalog materials are for laboratory research only. Not for human consumption.']={
 de:'Nur für die Laborforschung. Nicht für den menschlichen Verzehr bestimmt.',
 nl:'Uitsluitend voor laboratoriumonderzoek. Niet voor menselijke consumptie.',
 fr:'Réservé à la recherche en laboratoire. Ne pas consommer.',
 es:'Solo para investigación de laboratorio. No apto para consumo humano.',
 it:'Solo per ricerca di laboratorio. Non destinato al consumo umano.',
 fi:'Vain laboratoriotutkimukseen. Ei ihmisravinnoksi.',
 nb:'Kun til laboratorieforskning. Ikke til konsum.',
 sv:'Endast för laboratorieforskning. Ej för konsumtion.',
 da:'Kun til laboratorieforskning. Ikke til indtagelse.',
 'pt-PT':'Apenas para investigação laboratorial. Não se destina ao consumo humano.'}[lang]
const tools26={de:['Etikettenmaße & SVG','Konzentrationsrechner'],fr:['Dimensions et modèle SVG','Calculateur de concentration'],es:['Tamaño de etiqueta y SVG','Calculadora de concentración'],it:['Dimensioni etichette e SVG','Calcolatore di concentrazione'],nl:['Etiketformaat en SVG','Concentratiecalculator'],da:['Etiketstørrelse og SVG','Koncentrationsberegner'],sv:['Etikettstorlek och SVG','Koncentrationsräknare'],nb:['Etikettstørrelse og SVG','Konsentrasjonskalkulator'],fi:['Etikettikoko ja SVG','Pitoisuuslaskuri'],'pt-PT':['Tamanho da etiqueta e SVG','Calculadora de concentração']}
dict['Label size & SVG tool']=tools26[lang][0]
dict['Lab concentration calculator']=tools26[lang][1]
dict['Let’s talk']={de:'Sprechen wir',nl:'Neem contact op',fr:'Parlons-en',it:'Parliamone',es:'Hablemos',fi:'Jutellaan',nb:'La oss snakke',sv:'Vi pratar',da:'Lad os tale','pt-PT':'Vamos conversar'}[lang]
function translate(node){
 if(!node.parentElement||node.parentElement.closest('script,style,#locale25,code'))return
 const key=node.nodeValue.trim().replace(/^[←] | [→↗↓↑]$/g,'')
 if(Object.hasOwn(dict,key))node.nodeValue=node.nodeValue.replace(key,dict[key])
}
function walk(root){
 if(root.nodeType===3)return translate(root)
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
 while(w.nextNode())translate(w.currentNode)
}
walk(document.body)
const film=document.querySelector('.film18')
if(film){film.querySelector('h1').textContent=lead[lang][0];film.querySelector('p').textContent=lead[lang][1]}
for(const input of document.querySelectorAll('input[placeholder]'))if(dict[input.placeholder])input.placeholder=dict[input.placeholder]
new MutationObserver(changes=>{for(const r of changes)for(const el of r.addedNodes)walk(el)}).observe(document.body,{childList:true,subtree:true})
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
