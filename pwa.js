/* Melius One app: registers the offline worker and powers every "Install the app" button ([data-install]). */
(function(){
  if('serviceWorker' in navigator)addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){})});
  var ev=null,ua=navigator.userAgent,ios=/iphone|ipad|ipod/i.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
  var inApp=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
  function btns(){return [].slice.call(document.querySelectorAll('[data-install]'))}
  function show(on){btns().forEach(function(b){b.hidden=!on})}
  addEventListener('beforeinstallprompt',function(e){e.preventDefault();ev=e;show(true)});
  addEventListener('appinstalled',function(){ev=null;show(false);try{gtag('event','app_installed')}catch(x){}});
  function sheet(){var d=document.getElementById('m1Sheet');if(d){d.hidden=false;return}
    d=document.createElement('div');d.id='m1Sheet';d.setAttribute('role','dialog');d.setAttribute('aria-label','Install the Melius Money app');
    d.innerHTML='<div class="m1s-card"><img src="/app/icon-m1-192.png" alt="" width="56" height="56"><h3>Get the Melius Money app</h3><p>All the free tools on your home screen, one tap away.</p>'+
      (ios?'<ol><li>Tap the <b>Share</b> button <span aria-hidden="true">⬆︎</span> at the bottom of Safari (or the top in Chrome).</li><li>Choose <b>Add to Home Screen</b>.</li><li>Tap <b>Add</b>.</li></ol>':'<ol><li>Open your browser’s menu <span aria-hidden="true">⋮</span>.</li><li>Choose <b>Install app</b> or <b>Add to Home screen</b>.</li></ol>')+
      '<button type="button" class="m1s-x">Got it</button></div>';
    d.addEventListener('click',function(e){if(e.target===d||e.target.closest('.m1s-x'))d.hidden=true});document.body.appendChild(d)}
  document.addEventListener('click',function(e){var b=e.target.closest('[data-install]');if(!b)return;e.preventDefault();try{gtag('event','app_install_click',{where:b.dataset.install||''})}catch(x){}
    if(ev){ev.prompt();ev.userChoice.then(function(){ev=null})}else sheet()});
  var css=document.createElement('style');css.textContent='#m1Sheet{position:fixed;inset:0;z-index:9999;background:rgba(10,16,30,.55);display:flex;align-items:flex-end;justify-content:center;padding:16px}#m1Sheet[hidden]{display:none}.m1s-card{background:#FFFDF8;color:#14213D;border-radius:22px;padding:24px;max-width:420px;width:100%;font:15px/1.5 Manrope,system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,.35)}.m1s-card img{border-radius:14px}.m1s-card h3{font:600 22px/1.2 Newsreader,Georgia,serif;margin:12px 0 4px}.m1s-card p{margin:0 0 10px;color:#5A6474}.m1s-card ol{margin:0 0 16px;padding-left:20px;display:grid;gap:6px}.m1s-x{width:100%;height:48px;border:0;border-radius:999px;background:#14213D;color:#fff;font:700 16px Manrope,system-ui,sans-serif;cursor:pointer}';
  document.head.appendChild(css);
  function init(){show(!inApp)}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
