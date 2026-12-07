(()=>{'use strict';
const id='G-6D0PW0Q5CP', key='cs-studio-analytics-v1';
let choice=null, loaded=false;
try{choice=localStorage.getItem(key)}catch{}
const panel=document.createElement('section');
panel.id='cs-cookie-panel'; panel.setAttribute('aria-label','Cookie preferences');
panel.style.cssText='position:fixed;bottom:16px;left:16px;right:16px;max-width:620px;margin:auto;z-index:10000;background:#152338;color:#f2f6fc;border:1px solid #53677e;border-radius:12px;padding:16px;box-shadow:0 6px 24px #0008;font:inherit';
const msg=document.createElement('p');msg.style.margin='0 0 12px';panel.append(msg);
const actions=document.createElement('div');actions.style.cssText='display:flex;flex-wrap:wrap;gap:8px;align-items:center';panel.append(actions);
function btn(){const b=document.createElement('button');b.type='button';b.style.cssText='font:inherit;color:#f2f6fc;background:#243a53;border:1px solid #8195ac;border-radius:8px;padding:8px 14px;cursor:pointer';actions.append(b);return b}
const yes=btn(),no=btn(),link=document.createElement('a');link.href='website-privacy.html';actions.append(link);
const settings=document.createElement('button');settings.type='button';settings.style.cssText='font:inherit;color:inherit;background:none;border:0;text-decoration:underline;cursor:pointer;margin-left:12px';
(document.querySelector('footer .wrap')||document.body).append(settings);
document.body.append(panel);
function lang(){const en=document.documentElement.lang==='en';msg.textContent=en?'We use optional Google Analytics cookies to measure visits and outbound clicks. Accept or reject analytics; you can change your choice anytime.':'Utilizziamo cookie statistici facoltativi di Google Analytics per misurare visite e clic in uscita. Puoi accettarli o rifiutarli e modificare la scelta in qualsiasi momento.';yes.textContent=en?'Accept analytics':'Accetta statistiche';no.textContent=en?'Reject analytics':'Rifiuta statistiche';link.textContent=en?'Privacy policy':'Informativa privacy';settings.textContent=en?'Cookie settings':'Impostazioni cookie'}
function start(){if(loaded)return;loaded=true;window['ga-disable-'+id]=false;window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});gtag('js',new Date());gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false});const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.append(s)}
function save(v){choice=v;try{localStorage.setItem(key,v)}catch{}panel.hidden=true;panel.style.display='none';if(v==='yes'){if(loaded)location.reload();else start()}else{window['ga-disable-'+id]=true;if(loaded){gtag('consent','update',{analytics_storage:'denied'});for(const c of document.cookie.split(';')){const n=c.split('=')[0].trim();if(/^_ga($|_)/.test(n))document.cookie=n+'=; Max-Age=0; path=/'}location.reload()}}}
yes.onclick=()=>save('yes');no.onclick=()=>save('no');settings.onclick=()=>{panel.hidden=false;panel.style.display='block';yes.focus()};new MutationObserver(lang).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});lang();if(choice==='yes'||choice==='no'){panel.hidden=true;panel.style.display='none'}if(choice==='yes')start();
})();