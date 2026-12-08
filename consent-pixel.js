/* Cookie consent + Meta Pixel (ID 1071597383313025).
   Pixel se načte až po souhlasu návštěvníka. Volba se ukládá do localStorage. */
(function(){
  var PIXEL_ID='1071597383313025', KEY='jh_consent';
  var T={
    cs:{t:'Tento web používá cookies Meta Pixel k měření reklam. Načtou se jen s vaším souhlasem.',a:'Přijmout',d:'Odmítnout'},
    en:{t:'This site uses Meta Pixel cookies to measure ads. They load only with your consent.',a:'Accept',d:'Decline'},
    de:{t:'Diese Website nutzt Meta-Pixel-Cookies zur Anzeigenmessung. Sie werden nur mit Ihrer Zustimmung geladen.',a:'Akzeptieren',d:'Ablehnen'}
  };
  function get(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function set(v){try{localStorage.setItem(KEY,v)}catch(e){}}
  var loaded=false;
  function loadPixel(){
    if(loaded)return; loaded=true;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init',PIXEL_ID); fbq('track','PageView');
    // Poptávkové formuláře (Formspree) = Lead
    document.querySelectorAll('form[action*="formspree"]').forEach(function(f){
      f.addEventListener('submit',function(){try{fbq('track','Lead',{content_name:(f.querySelector('[name=typ]')||{}).value||location.pathname})}catch(e){}});
    });
    // Klik na e-mail / telefon = Contact
    document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="mailto:"],a[href^="tel:"]');if(a){try{fbq('track','Contact')}catch(err){}}},true);
  }
  function lang(){var l=(document.documentElement.lang||'cs').slice(0,2);return T[l]?l:'cs'}
  function banner(){
    if(document.getElementById('jh-consent'))return;
    var s=T[lang()], b=document.createElement('div'); b.id='jh-consent';
    b.innerHTML='<p>'+s.t+'</p><div><button type="button" data-v="denied">'+s.d+'</button><button type="button" data-v="granted" class="on">'+s.a+'</button></div>';
    var css=document.createElement('style');
    css.textContent='#jh-consent{position:fixed;left:16px;right:16px;bottom:16px;z-index:99999;max-width:560px;margin-left:auto;background:#0a0a0a;color:#f2f0eb;padding:18px 20px;display:flex;gap:16px;align-items:center;justify-content:space-between;flex-wrap:wrap;font-family:"Space Grotesk",sans-serif;font-size:13px;line-height:1.5;font-weight:300;cursor:auto}'+
      '#jh-consent p{margin:0;flex:1 1 260px}#jh-consent div{display:flex;gap:8px}'+
      '#jh-consent button{cursor:pointer;font:500 11px "Space Grotesk",sans-serif;letter-spacing:.16em;text-transform:uppercase;padding:10px 14px;border:1px solid rgba(242,240,235,.35);background:transparent;color:#f2f0eb}'+
      '#jh-consent button.on{background:#f2f0eb;color:#0a0a0a;border-color:#f2f0eb}';
    document.head.appendChild(css); document.body.appendChild(b);
    b.addEventListener('click',function(e){var v=e.target.getAttribute&&e.target.getAttribute('data-v');if(!v)return;set(v);b.remove();if(v==='granted')loadPixel();});
  }
  // Odkaz s atributem data-cookie-settings znovu otevře lištu
  window.jhCookieSettings=function(){try{localStorage.removeItem(KEY)}catch(e){}banner()};
  function init(){
    document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-cookie-settings]');if(a){e.preventDefault();window.jhCookieSettings();}});
    var c=get(); if(c==='granted')loadPixel(); else if(c!=='denied')banner();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
