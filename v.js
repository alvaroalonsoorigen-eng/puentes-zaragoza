/* Contador de visitas anónimo: solo suma totales. Sin cookies, sin guardar nada en el dispositivo y sin identificar a nadie. */
(function(){
var l=location,m=l.pathname.match(/^\/puentes-(zaragoza|espana)\/([a-z0-9-]*)/);
if(l.hostname!=='alvaroalonsoorigen-eng.github.io'||!m||navigator.webdriver||/bot|crawl|spider|slurp|google-|inspection|lighthouse|headless|preview/i.test(navigator.userAgent))return;
var p='puentes-'+m[1],r=(document.referrer||'').toLowerCase(),ua=navigator.userAgent,h='';
try{h=r?new URL(r).hostname:''}catch(e){}
function s(k){try{fetch('https://abacus.jasoncameron.dev/hit/pueblos3d-15551faa44/'+p+'_'+k,{credentials:'omit',referrerPolicy:'no-referrer',keepalive:true}).catch(function(){})}catch(e){}}
var d=new Date(),z=function(n){return(n<10?'0':'')+n};
s('total');s('d'+d.getFullYear()+z(d.getMonth()+1)+z(d.getDate()));
s('o-'+(/chatgpt|openai|perplexity|gemini\.google|copilot|claude\.ai/.test(h)||/utm_source=chatgpt/.test(l.search)?'ia':/(^|\.)google\./.test(h)?'google':/(^|\.)bing\./.test(h)?'bing':/linkedin|lnkd\.in/.test(r)||/LinkedInApp/i.test(ua)?'linkedin':/whatsapp|wa\.me/.test(r)?'whatsapp':h===l.hostname?'interno':h?'otras':'directo'));
s('m-'+(/Mobi|Android|iPhone|iPad/i.test(ua)?'movil':'ordenador'));
s('p-'+(m[2]||'portada'));
var t=0,i=setInterval(function(){if(document.visibilityState!=='visible')return;t+=5;if(t===30){s('t30');clearInterval(i)}},5000),u=0;
document.addEventListener('click',function(e){if(!u&&e.isTrusted&&e.target.closest&&e.target.closest('#occ,#months,.hero-main button')){u=1;s('uso')}},true);
})();
