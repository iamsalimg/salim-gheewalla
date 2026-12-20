// Website measurement. No Google Analytics requests until the visitor opts in.
(() => {
  if (!['gheewalla.org', 'www.gheewalla.org'].includes(location.hostname)) return;
  if (document.getElementById('sg-privacy')) return;
  const id = 'G-0ECRGF7LVT';
  const key = 'gheewalla.analytics';
  const privateMode = navigator.globalPrivacyControl || navigator.doNotTrack === '1';
  const readChoice = () => {
    try { return localStorage.getItem(key); } catch { return null; }
  };
  function start() {
    if (privateMode || window.gtag || document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    window.gtag('js', new Date());
    window.gtag('config', id, {
      allow_google_signals: false, allow_ad_personalization_signals: false
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(script);
  }
  function stop() {
    window['ga-disable-' + id] = true;
    for (const name of ['_ga', '_ga_' + id.slice(2)]) {
      for (const scope of ['', '; Domain=gheewalla.org']) {
        document.cookie = name + '=; Max-Age=0; Path=/' + scope;
      }
    }
  }
  const style = document.createElement('style');
  style.textContent = `
    .sg-privacy-link { font:inherit; color:inherit; background:none; padding:0; border:0; cursor:pointer; }
    .sg-privacy-link:hover { text-decoration:underline; }
    #sg-privacy[hidden] { display:none; }
    #sg-privacy { position:fixed; z-index:35; left:50%; transform:translateX(-50%); bottom:max(14px,env(safe-area-inset-bottom)); width:min(730px,94%); max-height:80vh; overflow:auto; display:flex; gap:22px; align-items:center; padding:16px 20px; background:#101611; border:1px solid #425147; box-shadow:0 8px 28px #0006; color:#e8eee9; font:400 14px/1.5 'DM Sans',sans-serif; }
    #sg-privacy details { display:inline; }
    #sg-privacy summary,#sg-privacy a { cursor:pointer; color:#bfd8c2; text-decoration:underline; text-underline-offset:3px; }
    #sg-privacy summary { display:inline; }
    #sg-privacy summary::-webkit-details-marker { display:none; }
    #sg-privacy details div { margin-top:10px; color:#dae1dc; }
    #sg-privacy .sg-actions { display:flex; gap:10px; flex-shrink:0; }
    #sg-privacy button { font:inherit; font-weight:600; color:#d2e3d4; border:1px solid #839c88; min-height:42px; min-width:90px; background:transparent; cursor:pointer; }
    #sg-privacy button:hover { color:#080b09; background:#bfd8c2; }
    #sg-privacy:has(details[open]) { align-items:flex-start; }
    @media(max-width:690px){#sg-privacy { flex-direction:column; gap:12px; padding:14px 16px; } #sg-privacy .sg-actions { width:100%; } #sg-privacy button { flex:1; }}
    @media print { #sg-privacy,.sg-privacy-link { display:none; } }`;
  const panel = document.createElement('aside');
  panel.id = 'sg-privacy';
  panel.hidden = true;
  panel.setAttribute('aria-label', 'Analytics preferences');
  panel.innerHTML = `<div><span>May I use Google Analytics cookies to see which pages people visit and how they find this site?</span>
    <details><summary>Privacy policy</summary><div>
    If you allow analytics, Google uses cookies and browser identifiers to measure visits, referral sources, time on pages, scrolling and outbound clicks. This site disables Google advertising features. <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">How Google uses this data</a>
    <br><br>Your choice is saved in this browser when storage is available. Use Privacy in the footer to change it. Declining stops future measurement and clears this site's Analytics cookies. Questions? <a href="mailto:salim@gheewalla.org">salim@gheewalla.org</a>.
    </div></details></div>
    <div class="sg-actions"><button type="button">Decline</button><button type="button">Allow</button></div>`;
  const details = panel.querySelector('details');
  const [decline, allow] = panel.querySelectorAll('button');
  const link = document.createElement('button');
  link.type = 'button';
  link.textContent = 'Privacy';
  link.className = 'sg-privacy-link';
  link.setAttribute('aria-controls', panel.id);
  const footer = document.querySelector('.footer-inner > div, footer.footer .wrap');
  if (!footer) return;
  document.head.appendChild(style);
  footer.insertBefore(link, footer.lastElementChild);
  document.body.appendChild(panel);
  function hide() {
    panel.hidden = true;
    if (details.open) link.focus({preventScroll:true});
  }
  function choose(enabled) {
    try { localStorage.setItem(key, enabled ? 'yes' : 'no'); } catch {}
    hide();
    if (!enabled) { stop(); return; }
    window['ga-disable-' + id] = false;
    start();
  }
  link.addEventListener('click', () => {
    panel.hidden = false;
    details.open = true;
    panel.querySelector('summary').focus({preventScroll:true});
  });
  panel.addEventListener('keydown', event => {
    if (event.key === 'Escape') hide();
  });
  window.addEventListener('storage', event => {
    if ((event.key === key || event.key === null) && event.newValue !== 'yes') { stop(); hide(); }
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted && readChoice() !== 'yes') stop();
  });
  if (privateMode) {
    panel.querySelector('span').textContent = 'Analytics is off because of your browser’s privacy settings.';
    allow.remove();
    decline.textContent = 'Close';
    decline.addEventListener('click', hide);
    return;
  }
  decline.addEventListener('click', () => choose(false));
  allow.addEventListener('click', () => choose(true));
  const choice = readChoice();
  if (choice === 'yes') start();
  else if (choice !== 'no') panel.hidden = false;
})();

const menu = document.querySelector('.menu');
const nav = document.querySelector('.nav');
menu?.addEventListener('click', () => {const open = menu.getAttribute('aria-expanded') !== 'true';menu.setAttribute('aria-expanded', String(open));nav.classList.toggle('open', open);menu.textContent = open ? 'Close' : 'Menu';});
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {nav.classList.remove('open');menu?.setAttribute('aria-expanded','false');if(menu)menu.textContent='Menu';}));
document.addEventListener('keydown', e => {if(e.key==='Escape' && nav?.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='Menu';menu.focus();}});
document.querySelectorAll('[data-copy]').forEach(button => button.addEventListener('click', async () => {const text = document.getElementById(button.dataset.copy).innerText;const status = document.getElementById('copy-status');try{await navigator.clipboard.writeText(text);status.textContent='Bio copied to clipboard.';button.textContent='Copied';setTimeout(()=>button.textContent='Copy bio',2500);}catch{status.textContent='Select the bio text and copy it, or download all bios below.';}}));
// Keep the scheduled appearance from reading as upcoming after its date.
document.querySelectorAll('[data-event-date]').forEach(label=>{const end=new Date(label.dataset.eventDate+'T23:59:59-05:00');if(new Date()>end){label.textContent=label.textContent.replace(/^UPCOMING \/ /, 'SCHEDULED APPEARANCE / ');label.closest('.event-row')?.classList.remove('upcoming');}});

(() => {
  const section = document.querySelector('#conversations');
  if (!section) return;
  const rail = section.querySelector('.conversation-grid');
  const controls = section.querySelector('.conversation-controls');
  const toggle = controls.querySelector('[data-rotate]');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let playing = !motion.matches;
  let visible = false;
  let timer;

  function move(direction) {
    const max = rail.scrollWidth - rail.clientWidth;
    if (max < 2) return;
    const step = rail.children[1].offsetLeft - rail.children[0].offsetLeft;
    let target = rail.scrollLeft + direction * step;
    if (direction > 0 && rail.scrollLeft >= max - 3) target = 0;
    if (direction < 0 && rail.scrollLeft <= 3) target = max;
    rail.scrollTo({left: target, behavior: motion.matches ? 'instant' : 'smooth'});
  }
  function refresh() {
    clearInterval(timer);
    toggle.textContent = playing ? 'Pause' : 'Play';
    toggle.setAttribute('aria-label', playing ? 'Pause automatic scrolling' : 'Start automatic scrolling');
    if (playing && visible && !document.hidden && !rail.matches(':hover, :focus-within')) {
      timer = setInterval(() => move(1), 5500);
    }
  }
  function pause() { playing = false; refresh(); }
  controls.hidden = false;
  controls.querySelectorAll('[data-turn]').forEach(button => {
    button.addEventListener('click', () => { pause(); move(Number(button.dataset.turn)); });
  });
  toggle.addEventListener('click', () => { playing = !playing; refresh(); });
  rail.addEventListener('focusin', pause);
  rail.addEventListener('pointerdown', pause);
  rail.addEventListener('wheel', pause, {passive:true});
  rail.addEventListener('mouseenter', refresh);
  rail.addEventListener('mouseleave', refresh);
  document.addEventListener('visibilitychange', refresh);
  motion.addEventListener('change', () => { if (motion.matches) pause(); });
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; refresh(); }).observe(rail);
  refresh();
})();
