;(()=>{
const opts=new URLSearchParams(location.search),supported=['de','nl','fr','es','it','fi','nb','sv','da','pt-PT','en-GB','en-US','zh-CN']
let saved={}
try{saved=JSON.parse(localStorage.getItem('archive-'+document.body.className)||'{}')||{}}catch{}
let lang=opts.get('lang')||saved.locale||(saved.zh?'zh-CN':'en-US')
lang=supported.find(s=>s.toLowerCase()===lang.toLowerCase())||'en-US'
window.pageLang38=lang
document.documentElement.lang=lang
if(lang!=='en-US'&&lang!=='zh-CN'){
 const canonical=document.querySelector('link[rel=canonical]')
 canonical.href=canonical.href+'?lang='+lang
 if(lang!=='en-GB'){
 const js=document.createElement('script')
 js.src='l10n-'+lang+'.js?v=41'
 js.onerror=()=>{document.documentElement.lang='en-US';document.documentElement.dataset.translated='error'}
 document.head.append(js)
 }
}
})()
