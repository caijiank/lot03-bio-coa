(()=>{
if(location.protocol!=='https:')return
const host=location.hostname
const id={'peptidesonline.top':'G-JBBQNVQX0P','evolvebiopeptides.top':'G-C6JT5FD5KN','pyxax.top':'G-P3F5BB2KGJ'}[host]
if(!id)return
const key='trafficPreference',cn=document.documentElement.lang==='zh-CN'
const t=(a,b)=>cn?b:a
const read=()=>{try{return localStorage.getItem(key)}catch{return null}}
const panel=document.createElement('aside')
panel.className='consent';panel.hidden=true
panel.innerHTML='<b></b><p></p><div class="controls"><button></button><button></button></div>'
panel.querySelector('b').textContent=t('Optional analytics','可选访问统计')
panel.querySelector('p').textContent=t('Allow Google Analytics cookies for site traffic? We group product views and omit search terms. You can change this choice in the footer.','是否允许 Google Analytics 使用 Cookie 统计流量？产品页按类别汇总，不发送搜索词。可在页脚更改选择。')
const [no,yes]=panel.querySelectorAll('button')
no.textContent=t('Decline','拒绝');yes.textContent=t('Allow','允许')
const footer=document.querySelector('footer .row'),settings=document.createElement('button')
settings.className='light';settings.textContent=t('Analytics settings','统计设置')
footer.append(settings);document.body.append(panel)
settings.onclick=()=>{panel.hidden=!panel.hidden}
function enable(){
 if(document.getElementById('stats-tag'))return
 const path=location.pathname,group=path.startsWith('/record-')?'/records/':path==='/saved.html'?'/lists/':path
 window.dataLayer=window.dataLayer||[]
 function gtag(){window.dataLayer.push(arguments)}
 gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'})
 gtag('js',new Date())
 gtag('config',id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+group,page_title:group,page_referrer:''})
 gtag('event','page_view',{page_location:location.origin+group,page_title:group,page_referrer:''})
 const s=document.createElement('script');s.id='stats-tag';s.async=true;s.referrerPolicy='no-referrer';s.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.append(s)
}
function choose(value){
 try{localStorage.setItem(key,value)}catch{}
 panel.hidden=true
 if(value==='yes'){window['ga-disable-'+id]=false;enable()}
 else{
 window['ga-disable-'+id]=true
 for(const x of document.cookie.split(';')){const name=x.trim().split('=')[0];if(/^_ga($|_)/.test(name))for(const domain of ['',';domain='+host])document.cookie=name+'=;max-age=0;path=/'+domain}
 }
}
no.onclick=()=>choose('no');yes.onclick=()=>choose('yes')
if(read()==='yes')enable()
else if(read()!=='no')panel.hidden=false
})()
