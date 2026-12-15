/* No analytics are included. To add privacy-friendly aggregate analytics later,
   add your provider's script tag here and update the Privacy note in the footer. */
(function(){
  var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  $('#yr').textContent=new Date().getFullYear();

  // Header turns solid on scroll
  var hd=$('header');
  var onScroll=function(){hd.classList.toggle('solid',window.scrollY>40)};
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();

  // Mobile menu
  var burger=$('.burger'),links=$('.links');
  burger.addEventListener('click',function(){var o=links.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
  $$('.links a').forEach(function(a){a.addEventListener('click',function(){links.classList.remove('open');burger.setAttribute('aria-expanded','false')})});

  // Sliding nav pill + active link
  var pill=$('.pill'),navLinks=$$('.links a');
  function movePill(a){
    if(!a){pill.style.opacity=0;return}
    pill.style.opacity=1;pill.style.left=a.offsetLeft+'px';pill.style.width=a.offsetWidth+'px';
  }
  var active=null;
  function setActive(a){active=a;navLinks.forEach(function(l){l.classList.toggle('on',l===a)});movePill(a)}
  navLinks.forEach(function(a){
    a.addEventListener('mouseenter',function(){movePill(a)});
    a.addEventListener('focus',function(){movePill(a)});
  });
  $('.links').addEventListener('mouseleave',function(){movePill(active)});
  var secs=navLinks.map(function(a){return $(a.getAttribute('href'))});
  var spy=new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){setActive(navLinks[secs.indexOf(e.target)])}});
  },{rootMargin:'-45% 0px -50% 0px'});
  secs.forEach(function(s){if(s)spy.observe(s)});
  window.addEventListener('resize',function(){movePill(active)});

  // Reveal section headings and key cards
  $$('.price,.steps li,.faq details,.notes>div,.stat').forEach(function(el){el.classList.add('rv')});
  var rv=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;t.classList.add('in');rv.unobserve(t);
    setTimeout(function(){t.classList.remove('rv','in');t.style.transitionDelay=''},1100)}})},{threshold:.15});
  $$('.rv').forEach(function(el,i){el.style.transitionDelay=(i%4)*70+'ms';rv.observe(el)});
  // Scroll progress bar
  var bar=$('.progress');
  window.addEventListener('scroll',function(){var m=document.documentElement.scrollHeight-innerHeight;bar.style.width=(m>0?scrollY/m*100:0)+'%'},{passive:true});
  // Soft glow that follows the cursor on cards
  $$('.card,.price,.steps li').forEach(function(el){el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();el.style.setProperty('--mx',e.clientX-r.left+'px');el.style.setProperty('--my',e.clientY-r.top+'px')})});
  // Gallery count
  var cnt=$('#count');
  function upd(){var n=$$('.item').filter(function(i){return !i.classList.contains('hide')}).length;cnt.textContent='Showing '+n+(n===1?' project':' projects')}
  upd();$$('.tab').forEach(function(t){t.addEventListener('click',upd)});

  // Gallery filter tabs
  var tabs=$$('.tab'),items=$$('.item');
  tabs.forEach(function(t){t.addEventListener('click',function(){
    tabs.forEach(function(x){x.setAttribute('aria-selected',x===t)});
    var f=t.dataset.f;
    items.forEach(function(it){
      var show=f==='all'||it.dataset.cat===f;
      it.classList.toggle('hide',!show);
      if(show){it.classList.remove('pop');void it.offsetWidth;it.classList.add('pop')}
    });
  })});
})();

/* ===== Stat counters (fixed numbers, animated on scroll) ===== */
(function(){
  // EDIT: set these to your real numbers. They are fixed and never change on their own.
  var vals={projects:357,clients:280,years:7};
  var els=[].slice.call(document.querySelectorAll('[data-count]'));
  var still=matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver' in window);
  els.forEach(function(el){el.textContent=(still?vals[el.dataset.count]:0)+'+'});
  if(still)return;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);
    var el=e.target,end=vals[el.dataset.count],t0=performance.now();
    (function tick(t){var p=Math.min(1,(t-t0)/1400),v=Math.round(end*(1-Math.pow(1-p,3)));el.textContent=v+'+';if(p<1)requestAnimationFrame(tick)})(t0)})},{threshold:.4});
  els.forEach(function(el){io.observe(el)});
})();

/* Email icon: opens a small menu so visitors can pick their own mail service */
(function () {
  var a = document.querySelector('.clinks a[href^="mailto:"]');
  if (!a) return;
  var addr = a.getAttribute('href').replace('mailto:', '').split('?')[0];
  var enc = encodeURIComponent(addr);
  var ext = ' target="_blank" rel="noopener noreferrer"';

  var menu = document.createElement('div');
  menu.className = 'mailmenu';
  menu.setAttribute('role', 'menu');
  menu.hidden = true;
  menu.innerHTML =
    '<a role="menuitem" href="mailto:' + addr + '">Open in my mail app</a>' +
    '<a role="menuitem"' + ext + ' href="https://mail.google.com/mail/?view=cm&fs=1&to=' + enc + '">Gmail</a>' +
    '<a role="menuitem"' + ext + ' href="https://outlook.live.com/mail/0/deeplink/compose?to=' + enc + '">Outlook</a>' +
    '<a role="menuitem"' + ext + ' href="https://compose.mail.yahoo.com/?to=' + enc + '">Yahoo Mail</a>' +
    '<button type="button" role="menuitem" class="copy">Copy email address</button>';
  document.body.appendChild(menu);

  var copyBtn = menu.querySelector('.copy');
  a.setAttribute('aria-haspopup', 'menu');
  a.setAttribute('aria-expanded', 'false');

  function open() {
    menu.hidden = false;
    var r = a.getBoundingClientRect(), w = menu.offsetWidth;
    var left = Math.max(8, Math.min(window.innerWidth - w - 8, r.left + r.width / 2 - w / 2));
    menu.style.left = left + 'px';
    menu.style.top = (r.bottom + 10) + 'px';
    a.setAttribute('aria-expanded', 'true');
  }
  function close() { menu.hidden = true; a.setAttribute('aria-expanded', 'false'); }

  a.addEventListener('click', function (e) { e.preventDefault(); menu.hidden ? open() : close(); });
  document.addEventListener('click', function (e) { if (!menu.hidden && !menu.contains(e.target) && !a.contains(e.target)) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { close(); a.focus(); } });
  window.addEventListener('scroll', close, { passive: true });
  window.addEventListener('resize', close);
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setTimeout(close, 100); });

  copyBtn.addEventListener('click', function () {
    var done = function (t) { copyBtn.textContent = t; setTimeout(function () { copyBtn.textContent = 'Copy email address'; close(); }, 1400); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(addr).then(function () { done('Copied ✓'); }, function () { done(addr); });
    } else { done(addr); }
  });
})();

/* Discord icon: copies the username and shows a message. The link itself still opens Discord. */
(function () {
  var a = document.querySelector('.clinks a[data-copy]');
  if (!a) return;
  var name = a.getAttribute('data-copy');

  var toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  document.body.appendChild(toast);

  var timer;
  function show(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(function () { toast.classList.remove('show'); }, 4500);
  }

  // Older-browser copy method (works instantly inside a click)
  function fallbackCopy() {
    var t = document.createElement('textarea');
    t.value = name;
    t.setAttribute('readonly', '');
    t.style.position = 'fixed';
    t.style.opacity = '0';
    document.body.appendChild(t);
    t.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(t);
    return ok;
  }

  a.addEventListener('click', function () {
    // No preventDefault, so the link still opens Discord in a new tab or the app
    var done = function (ok) {
      show(ok ? 'Discord username copied: ' + name + '. Paste it in Discord to add me.'
              : 'Discord username: ' + name);
    };
    if (fallbackCopy()) { done(true); }
    else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(name).then(function () { done(true); }, function () { done(false); });
    } else { done(false); }
  });
})();