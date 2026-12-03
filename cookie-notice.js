(function(){
  var consentKey = 'site-cookie-consent';
  if (localStorage.getItem(consentKey) === 'accepted') return;
  var style = document.createElement('style');
  style.textContent = `
    .site-cookie-notice{position:fixed;left:16px;right:16px;bottom:16px;z-index:99999;display:flex;align-items:center;justify-content:space-between;gap:18px;max-width:1100px;margin:0 auto;padding:15px 18px;background:rgba(255,255,255,.97);border:1px solid rgba(139,92,246,.22);border-radius:14px;box-shadow:0 8px 30px rgba(30,27,75,.16);color:#1e1b4b;font:13px/1.55 Inter,Arial,sans-serif}
    .site-cookie-notice p{margin:0;flex:1}.site-cookie-notice a{color:#6d28d9;text-decoration:underline;text-underline-offset:2px}.site-cookie-notice button{flex:none;border:0;border-radius:999px;padding:10px 18px;background:#6d28d9;color:#fff;font:600 12px Inter,Arial,sans-serif;cursor:pointer}
    @media(max-width:600px){.site-cookie-notice{left:10px;right:10px;bottom:10px;align-items:flex-start;gap:12px;padding:13px;font-size:12px}.site-cookie-notice button{padding:9px 13px}}
  `;
  document.head.appendChild(style);
  if(window.location.hash==='#page-legal' && typeof window.navigateTo==='function') window.navigateTo('legal');
  var policyHref = /consent\.html$/i.test(window.location.pathname) ? 'index.html#page-legal' : '#page-legal';
  var box=document.createElement('aside');box.className='site-cookie-notice';box.setAttribute('role','note');box.setAttribute('aria-label','Уведомление об использовании cookies');
  box.innerHTML='<p>Используя сайт, вы соглашаетесь на обработку cookies и данных согласно <a href="'+policyHref+'" class="site-cookie-policy">Политике конфиденциальности</a>.</p><button type="button">Согласен</button>';
  document.body.appendChild(box);
  box.querySelector('.site-cookie-policy').addEventListener('click',function(e){
    if(typeof window.navigateTo==='function'){e.preventDefault();window.navigateTo('legal');}
  });
  box.querySelector('button').addEventListener('click',function(){
    localStorage.setItem(consentKey,'accepted');
    localStorage.setItem('site-cookie-consent-date',new Date().toISOString());
    box.remove();
  });
})();