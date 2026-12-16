
(function(){
  var header=document.getElementById('siteHeader');
  var toggle=document.getElementById('menuToggle');
  var nav=document.getElementById('primaryNav');
  function refreshHeader(){if(header)header.classList.toggle('is-scrolled',window.scrollY>24)}
  window.addEventListener('scroll',refreshHeader,{passive:true});refreshHeader();
  if(toggle&&nav){
    toggle.addEventListener('click',function(){
      var open=nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded',String(open));
      toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
      toggle.innerHTML=open?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
    });
    nav.querySelectorAll('a').forEach(function(link){link.addEventListener('click',function(){
      nav.classList.remove('is-open');toggle.setAttribute('aria-expanded','false');
      toggle.setAttribute('aria-label','Open navigation');
      toggle.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
    })});
  }
  if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){
    document.documentElement.classList.add('js-motion');
    var observer=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}})},{threshold:.1,rootMargin:'0px 0px -30px 0px'});
    document.querySelectorAll('.reveal').forEach(function(el){observer.observe(el)});
  }
})();
