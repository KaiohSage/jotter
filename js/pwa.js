/* Jotter as a home-screen app: offline support, keep data safe, and a one-time "add to Home Screen" tip. */
(function () {
  'use strict';
  if ('serviceWorker' in navigator && location.protocol !== 'file:') addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { }));
  // ask the browser not to clear saved progress when the phone is short of space
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });
  const standalone = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  if (standalone) document.documentElement.classList.add('app');
  const KEY = 'jotter-a2hs', ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let promptEv = null;
  const css = '.a2hs{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:60;display:flex;gap:12px;align-items:center;padding:12px 14px;border-radius:14px;background:var(--paper,#fff);color:var(--ink,#16181d);border:1px solid var(--line,#e2e5eb);box-shadow:0 8px 30px rgba(0,0,0,.18);font:15px/1.4 Lexend,system-ui,sans-serif;max-width:520px;margin:0 auto}.a2hs img{width:44px;height:44px;border-radius:10px;flex:none}.a2hs p{margin:0;flex:1}.a2hs svg{width:18px;height:18px;vertical-align:-3px}.a2hs button{flex:none;border:0;background:none;color:inherit;font:inherit;padding:8px;cursor:pointer}.a2hs .go{background:#1f5fd6;color:#fff;border-radius:10px;padding:8px 14px;font-weight:600}';
  const SHARE = '<svg viewBox="0 0 20 20" aria-label="Share"><path d="M10 2v11M6 6l4-4 4 4M4 10v7h12v-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function show(html, onGo) {
    if (document.querySelector('.a2hs')) return;
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    const d = document.createElement('div'); d.className = 'a2hs'; d.setAttribute('role', 'note');
    d.innerHTML = '<img src="icons/icon-180.png" alt=""><p>' + html + '</p>' + (onGo ? '<button class="go">Install</button>' : '') + '<button class="x" aria-label="Close">✕</button>';
    d.querySelector('.x').onclick = () => { localStorage.setItem(KEY, '1'); d.remove(); };
    if (onGo) d.querySelector('.go').onclick = () => { d.remove(); onGo(); };
    document.body.appendChild(d);
  }
  if (standalone || localStorage.getItem(KEY)) return;
  // iPhone / iPad: Safari has no install button, so show how
  if (ios) setTimeout(() => show('<b>Get the app:</b> tap ' + SHARE + ' <b>Share</b>, then <b>Add to Home Screen</b>.'), 2500);
  // Android / Chrome / Edge: the browser offers an install prompt we can trigger
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); promptEv = e; show('<b>Install Jotter</b> on this device. It opens full screen and works offline.', () => { promptEv.prompt(); promptEv.userChoice.finally(() => localStorage.setItem(KEY, '1')); }); });
})();
