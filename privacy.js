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
panel.querySelector('p').textContent=t('Allow Google Analytics cookies and traffic reporting to certuspeptides.top (page paths, country, campaign, referral domain and interactions)? We group product views and omit search terms. You can change this choice in the footer.','是否允许 Google Analytics 使用 Cookie，并将路径、地区、推广渠道、来源域名和互动次数报送 certuspeptides.top？产品页按类别汇总，不发送搜索词。可在页脚更改选择。')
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
 window.dispatchEvent(new Event('traffic-choice'))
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

;(()=>{
'use strict'
const siteName="Pyxax", email="christinelee7147594168@gmail.com", labels={"en":["Report an Issue","Accessibility","Language and data retention","Your language and saved items stay in this browser without an expiry date. Change the language in the menu or clear this site’s data in your browser to remove your preferences. A language in the page URL applies to that visit.","This also applies to comparisons and your analytics choice. Use Analytics settings to change that choice.","This site does not store report drafts. Opening the link shares your draft with the selected app. You decide whether to send it. Sent messages follow the recipient’s and service provider’s retention policies.","Use Tab and Shift + Tab to move between controls. Press Enter to follow a link and Escape to close a dialog. Use browser zoom to enlarge text.","Scanned reports and text in images can be difficult to read with a screen reader. To request a text alternative, include the page and report ID.","Skip to content","What went wrong?","Include the page title and what you expected. Leave out health, payment and sign-in details.","Review in","Copy draft","Copied","Source","Open a draft and review it before sending.","Please describe the issue.","Select and copy the text below."],"zh":["网站问题反馈","无障碍访问说明","语言偏好与数据保留","语言偏好和收藏保存在当前浏览器中，没有自动到期时间。可在菜单中更换语言，或在浏览器中清除此网站的数据以移除偏好。网址中的语言参数仅用于本次访问。","比较清单和统计偏好也按上述方式保存。你可以在统计设置中更改选择。","本站不保存反馈草稿。打开链接会将草稿传给所选应用，由你确认是否发送。发出的消息按收件方与服务提供商的保留政策处理。","使用 Tab 和 Shift + Tab 切换控件，按回车键打开链接，按 Esc 关闭对话框。可用浏览器缩放功能放大文字。","屏幕阅读器可能无法识别扫描报告或图片中的文字。如需文字版，请在反馈中提供页面名称与报告编号。","跳至正文","遇到了什么问题？","请说明页面名称、问题和预期结果。请勿填写健康、支付或登录信息。","在以下应用中预览","复制草稿","已复制","资料来源","请在应用中核对草稿后手动发送。","请描述问题。","请选中并复制下方文字。"],"de":["Problem melden","Barrierefreiheit","Sprache und Speicherdauer","Sprache und Lesezeichen bleiben ohne Ablaufdatum in diesem Browser. Ändern Sie die Sprache im Menü oder löschen Sie die Websitedaten im Browser. Die Sprache in der URL gilt für diesen Aufruf.","Dies gilt auch für Vergleiche und Ihre Analyseauswahl. Ändern Sie diese in den Analyseeinstellungen.","Diese Website speichert keine Entwürfe. Beim Öffnen des Links erhält die App Ihren Entwurf. Sie entscheiden über den Versand. Für gesendete Nachrichten gelten die Aufbewahrungsregeln des Empfängers und des Dienstes.","Mit Tab und Umschalt + Tab wechseln Sie zwischen Bedienelementen. Eingabe öffnet Links, Esc schließt Dialoge. Der Browserzoom vergrößert den Text.","Screenreader können Scans und Bildtexte oft nicht lesen. Geben Sie für eine Textfassung die Seite und die Berichtsnummer an.","Zum Inhalt","Was ist passiert?","Nennen Sie Seite und erwartetes Ergebnis. Keine Gesundheits-, Zahlungs- oder Anmeldedaten angeben.","Prüfen in","Entwurf kopieren","Kopiert","Quelle","Prüfen Sie den Entwurf vor dem Senden.","Beschreiben Sie das Problem.","Text unten auswählen und kopieren."],"fr":["Signaler un problème","Accessibilité","Langue et durée de conservation","La langue et les favoris restent dans ce navigateur sans date d’expiration. Changez de langue dans le menu ou effacez les données du site dans le navigateur. La langue de l’URL vaut pour cette visite.","Il en va de même pour les comparaisons et le choix de mesure d’audience, modifiable dans les paramètres d’analyse.","Ce site ne conserve aucun brouillon. Le lien transmet le brouillon à l’application choisie. Vous décidez de l’envoyer. Les règles de conservation du destinataire et du service s’appliquent aux messages envoyés.","Utilisez Tab et Maj + Tab pour naviguer, Entrée pour ouvrir un lien et Échap pour fermer une boîte de dialogue. Le zoom du navigateur agrandit le texte.","Les lecteurs d’écran peuvent mal lire les rapports numérisés et les images. Indiquez la page et le numéro du rapport pour demander une version texte.","Aller au contenu","Que s’est-il passé ?","Indiquez la page et le résultat attendu. Excluez les données de santé, de paiement et de connexion.","Vérifier dans","Copier le brouillon","Copié","Source","Vérifiez le brouillon avant l’envoi.","Décrivez le problème.","Sélectionnez et copiez le texte ci-dessous."],"es":["Informar de un problema","Accesibilidad","Idioma y conservación de datos","El idioma y los favoritos permanecen en este navegador sin fecha de caducidad. Cambie el idioma en el menú o borre los datos del sitio en el navegador. El idioma de la URL se aplica a esta visita.","Esto incluye las comparaciones y la preferencia de análisis, que se puede cambiar en la configuración de análisis.","El sitio no guarda borradores. El enlace comparte el borrador con la aplicación elegida. Usted decide si lo envía. Se aplican las políticas de conservación del destinatario y del servicio.","Use Tab y Mayús + Tab para desplazarse, Intro para abrir enlaces y Esc para cerrar diálogos. Amplíe el texto con el zoom del navegador.","Los lectores de pantalla pueden tener dificultades con imágenes e informes escaneados. Indique la página y el número de informe para solicitar una versión de texto.","Ir al contenido","¿Qué ha ocurrido?","Indique la página y el resultado esperado. Omita datos médicos, de pago y de acceso.","Revisar en","Copiar borrador","Copiado","Fuente","Revise el borrador antes de enviarlo.","Describa el problema.","Seleccione y copie el texto de abajo."],"it":["Segnala un problema","Accessibilità","Lingua e conservazione dei dati","Lingua e preferiti rimangono in questo browser senza scadenza. Cambia lingua nel menu o cancella i dati del sito nel browser. La lingua dell’URL vale per questa visita.","Lo stesso vale per i confronti e la scelta relativa all’analisi, modificabile nelle impostazioni di analisi.","Il sito non salva le bozze. Il link condivide la bozza con l’app scelta. Decidi tu se inviarla. Ai messaggi inviati si applicano le regole di conservazione del destinatario e del servizio.","Usa Tab e Maiusc + Tab per spostarti, Invio per aprire i link ed Esc per chiudere le finestre di dialogo. Lo zoom del browser ingrandisce il testo.","I lettori di schermo possono avere difficoltà con scansioni e immagini. Per richiedere una versione testuale indica la pagina e il numero del rapporto.","Vai al contenuto","Che cosa è successo?","Indica la pagina e il risultato atteso. Ometti dati sanitari, di pagamento e di accesso.","Controlla in","Copia bozza","Copiato","Fonte","Controlla la bozza prima dell’invio.","Descrivi il problema.","Seleziona e copia il testo qui sotto."],"nl":["Probleem melden","Toegankelijkheid","Taal en bewaartermijn","Taal en bladwijzers blijven zonder vervaldatum in deze browser. Wijzig de taal in het menu of wis de sitegegevens in uw browser. De taal in de URL geldt voor dit bezoek.","Dit geldt ook voor vergelijkingen en uw analysekeuze. U kunt die keuze wijzigen in de analyse-instellingen.","Deze site bewaart geen concepten. De link deelt het concept met de gekozen app. U beslist of u het verzendt. Voor verzonden berichten gelden de bewaartermijnen van de ontvanger en de dienst.","Navigeer met Tab en Shift + Tab, open links met Enter en sluit dialoogvensters met Esc. Vergroot tekst met de browserzoom.","Schermlezers kunnen moeite hebben met scans en tekst in afbeeldingen. Vermeld de pagina en het rapportnummer om een tekstversie aan te vragen.","Naar inhoud","Wat ging er mis?","Vermeld de pagina en het verwachte resultaat. Laat medische, betaal- en inloggegevens weg.","Controleren in","Concept kopiëren","Gekopieerd","Bron","Controleer het concept vóór verzending.","Beschrijf het probleem.","Selecteer en kopieer de tekst hieronder."],"pt":["Comunicar um problema","Acessibilidade","Idioma e conservação dos dados","O idioma e os favoritos ficam neste navegador sem prazo de validade. Altere o idioma no menu ou apague os dados do site no navegador. O idioma do URL aplica-se a esta visita.","O mesmo se aplica às comparações e à opção de análise, que pode alterar nas definições de análise.","O site não guarda rascunhos. A ligação partilha o rascunho com a aplicação escolhida. Decide se o envia. As mensagens enviadas seguem as regras de conservação do destinatário e do serviço.","Use Tab e Shift + Tab para navegar, Enter para abrir ligações e Esc para fechar caixas de diálogo. Amplie o texto com o zoom do navegador.","Os leitores de ecrã podem ter dificuldades com relatórios digitalizados e imagens. Para pedir uma versão em texto, indique a página e o número do relatório.","Ir para o conteúdo","O que aconteceu?","Indique a página e o resultado esperado. Omita dados de saúde, pagamento e acesso.","Rever em","Copiar rascunho","Copiado","Fonte","Reveja o rascunho antes de o enviar.","Descreva o problema.","Selecione e copie o texto abaixo."],"sv":["Rapportera ett problem","Tillgänglighet","Språk och lagringstid","Språk och bokmärken sparas i webbläsaren utan slutdatum. Byt språk i menyn eller rensa webbplatsdata i webbläsaren. Språket i webbadressen gäller detta besök.","Det gäller även jämförelser och ditt analysval som du kan ändra i analysinställningarna.","Webbplatsen sparar inga utkast. Länken delar utkastet med vald app. Du avgör om det ska skickas. Mottagarens och tjänstens lagringsregler gäller skickade meddelanden.","Flytta med Tab och Skift + Tab, öppna länkar med Enter och stäng dialogrutor med Esc. Förstora texten med webbläsarens zoom.","Skärmläsare kan ha svårt att läsa skannade rapporter och bildtext. Ange sidan och rapportnumret för att få en textversion.","Till innehållet","Vad gick fel?","Ange sidan och förväntat resultat. Utelämna hälso-, betalnings- och inloggningsuppgifter.","Granska i","Kopiera utkast","Kopierat","Källa","Granska utkastet innan du skickar.","Beskriv problemet.","Markera och kopiera texten nedan."],"da":["Rapportér et problem","Tilgængelighed","Sprog og opbevaringstid","Sprog og bogmærker gemmes i browseren uden udløbsdato. Skift sprog i menuen eller ryd webstedsdata i browseren. Sproget i adressen gælder dette besøg.","Det gælder også sammenligninger og dit analysevalg, som kan ændres i analyseindstillingerne.","Webstedet gemmer ikke kladder. Linket deler kladden med den valgte app. Du vælger, om du vil sende den. Modtagerens og tjenestens regler gælder for opbevaring af sendte beskeder.","Brug Tab og Skift + Tab til at flytte fokus, Enter til at åbne links og Esc til at lukke dialogbokse. Forstør teksten med browserens zoom.","Skærmlæsere kan have svært ved at læse scanninger og tekst i billeder. Angiv siden og rapportnummeret for at få en tekstversion.","Gå til indhold","Hvad gik galt?","Angiv siden og det forventede resultat. Undlad helbreds-, betalings- og loginoplysninger.","Gennemse i","Kopiér kladde","Kopieret","Kilde","Gennemse kladden før afsendelse.","Beskriv problemet.","Markér og kopiér teksten nedenfor."],"nb":["Meld fra om et problem","Tilgjengelighet","Språk og lagringstid","Språk og bokmerker lagres i nettleseren uten utløpsdato. Bytt språk i menyen eller slett nettstedsdata i nettleseren. Språket i nettadressen gjelder dette besøket.","Dette gjelder også sammenligninger og analysevalget, som du kan endre i analyseinnstillingene.","Nettstedet lagrer ikke utkast. Lenken deler utkastet med valgt app. Du bestemmer om det sendes. Mottakerens og tjenestens regler gjelder for lagring av sendte meldinger.","Bruk Tab og Skift + Tab for å flytte fokus, Enter for å åpne lenker og Esc for å lukke dialogbokser. Forstørr tekst med nettleserens zoom.","Skjermlesere kan ha problemer med skannede rapporter og tekst i bilder. Oppgi siden og rapportnummeret for å be om en tekstversjon.","Gå til innhold","Hva gikk galt?","Oppgi siden og forventet resultat. Utelat helse-, betalings- og innloggingsopplysninger.","Se gjennom i","Kopier utkast","Kopiert","Kilde","Se gjennom utkastet før du sender.","Beskriv problemet.","Merk og kopier teksten nedenfor."],"fi":["Ilmoita ongelmasta","Saavutettavuus","Kieli ja säilytysaika","Kieli ja kirjanmerkit säilyvät selaimessa ilman määräaikaa. Vaihda kieli valikosta tai poista sivuston tiedot selaimesta. Osoitteessa valittu kieli koskee tätä käyntiä.","Sama koskee vertailuja ja analytiikkavalintaa. Voit muuttaa valintaa analytiikka-asetuksissa.","Sivusto ei tallenna luonnoksia. Linkki jakaa luonnoksen valitulle sovellukselle. Päätät itse lähettämisestä. Lähetettyihin viesteihin sovelletaan vastaanottajan ja palvelun säilytyskäytäntöjä.","Siirry sarkaimella ja vaihto + sarkain -yhdistelmällä. Enter avaa linkin ja Esc sulkee valintaikkunan. Suurenna tekstiä selaimen zoomauksella.","Ruudunlukijan voi olla vaikea tulkita skannauksia ja kuvien tekstiä. Pyydä tekstiversio ilmoittamalla sivu ja raportin numero.","Siirry sisältöön","Mikä meni vikaan?","Kerro sivu ja odotettu tulos. Älä anna terveys-, maksu- tai kirjautumistietoja.","Tarkista sovelluksessa","Kopioi luonnos","Kopioitu","Lähde","Tarkista luonnos ennen lähettämistä.","Kuvaile ongelmaa.","Valitse ja kopioi alla oleva teksti."]}
const lang=()=>labels[document.documentElement.lang.split('-')[0]]||labels.en
const foot=document.querySelector('footer'),mainEl=document.querySelector('main')
if(!foot||!mainEl||document.querySelector('#site-help'))return
function make(parent,tag,text,cls){
 const el=document.createElement(tag)
 if(cls)el.className=cls
 if(text)el.textContent=text
 if(tag==='button')el.type='button'
 parent.append(el);return el
}
const panel=make(document.body,'dialog',null,'site-help-dialog')
panel.id='site-help';panel.translate=false;panel.setAttribute('aria-labelledby','help-title')
const skip=make(document.body,'a',null,'site-skip')
skip.translate=false;document.body.prepend(skip)
mainEl.id ||= 'site-main'
mainEl.tabIndex=-1
skip.href='#'+mainEl.id
skip.onclick=e=>{e.preventDefault();mainEl.focus({preventScroll:true});mainEl.scrollIntoView({block:'start'})}
const box=document.createElement('div');box.className='site-help-actions';box.translate=false
const base=foot.querySelector('a[href*="privacy"]')||foot.querySelector('a[href*="terms"]')
if(base)base.parentElement.append(box);else foot.prepend(box)
const report=make(box,'button'),access=make(box,'button')
for(const btn of [report,access]){btn.setAttribute('aria-haspopup','dialog');btn.setAttribute('aria-controls',panel.id)}
let last
function display(i){
 const l=lang()
 panel.replaceChildren()
 const head=make(panel,'div',null,'site-help-head')
 make(head,'strong',siteName)
 const close=make(head,'button','×')
 close.setAttribute('aria-label',{"en":"Close","zh":"关闭","de":"Schließen","fr":"Fermer","es":"Cerrar","it":"Chiudi","nl":"Sluiten","pt":"Fechar","sv":"Stäng","da":"Luk","nb":"Luk","fi":"Sulje"}[document.documentElement.lang.split('-')[0]]||'Close')
 close.onclick=()=>panel.close()
 const title=make(panel,'h2',l[i]);title.id='help-title';title.tabIndex=-1
 if(i===1){
  make(panel,'p',l[6]);make(panel,'p',l[7])
  make(panel,'button',l[0],'site-help-primary').onclick=()=>display(0)
 }else{
  const label=make(panel,'label',l[9]);label.htmlFor='help-message'
  const help=make(panel,'p',l[10]);help.id='help-note'
  const input=make(panel,'textarea')
  input.rows=4;input.maxLength=600;input.required=true;input.id='help-message';input.autocomplete='off'
  input.setAttribute('aria-describedby',help.id)
  const actions=make(panel,'div',null,'site-help-row')
  const open=make(actions,'button',l[11]+' '+(email?'Email':'WhatsApp')+' ↗','site-help-primary')
  const copy=make(actions,'button',l[12])
  const status=make(panel,'div');status.setAttribute('role','status')
  const fallback=make(panel,'textarea');fallback.hidden=true;fallback.readOnly=true;fallback.setAttribute('aria-label',l[17])
  make(panel,'p',l[5],'site-help-small')
  const subject=siteName+' · '+l[0]
  const draft=()=>{
   if(!input.value.trim()){input.setAttribute('aria-invalid','true');status.textContent=l[16];input.focus();return ''}
   const where=location.origin+location.pathname+(/^#[a-z0-9/-]+$/i.test(location.hash)?location.hash:'')
   return subject+'\n'+where+'\n\n'+input.value.trim()
  }
  input.oninput=()=>{status.textContent='';fallback.hidden=true;input.removeAttribute('aria-invalid')}
  open.onclick=()=>{
   const text=draft();if(!text)return
   const value=encodeURIComponent(text)
   if(email)location.href='mailto:'+email+'?subject='+encodeURIComponent(subject)+'&body='+value
   else window.open('https://wa.me/15054034219?text='+value,'_blank','noopener,noreferrer')
   status.textContent=l[15]
  }
  copy.onclick=async()=>{
   const text=draft();if(!text)return
   try{await navigator.clipboard.writeText(text);status.textContent=l[13]}
   catch{status.textContent=l[17];fallback.value=text;fallback.hidden=false;fallback.select()}
  }
 }
 if(!panel.open)panel.showModal()
 panel.scrollTop=0;title.focus({preventScroll:true})
}
panel.onclose=()=>{panel.replaceChildren();last?.focus({preventScroll:true})}
report.onclick=()=>{last=report;display(0)}
access.onclick=()=>{last=access;display(1)}
function refresh(){
 const l=lang()
 report.textContent=l[0];access.textContent=l[1];skip.textContent=l[8]
 const target=document.querySelector('site-retention')
 if(target){
  target.translate=false;target.replaceChildren()
  make(target,'h2',l[2]);make(target,'p',l[3]+(email?' '+l[4]:''));make(target,'p',l[5])
 }
}
customElements.define('site-retention',class extends HTMLElement{connectedCallback(){refresh()}})
new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
refresh()
})()
