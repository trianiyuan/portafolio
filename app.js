/* ============ TRIANI PORTFOLIO — app.js ============ */
(function () {
  const body = document.body;

  /* ---------- VIEW NAVIGATION (hub <-> worlds) ---------- */
  const views = document.querySelectorAll('.view');
  function go(id) {
    views.forEach(v => v.classList.toggle('active', v.dataset.viewId === id));
    body.setAttribute('data-view', id);
    window.scrollTo({ top: 0, behavior: 'instant' });
    body.classList.remove('scrolled');
    history.replaceState(null, '', '#' + id);
  }
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-go]');
    if (t) { go(t.getAttribute('data-go')); }
  });

  /* ---------- SCROLLED STATE (topbar bg) ---------- */
  window.addEventListener('scroll', () => {
    body.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });

  /* ---------- LANGUAGE TOGGLE ---------- */
  function setLang(lang) {
    body.setAttribute('data-lang', lang);
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-' + lang + ']').forEach(el => {
      const val = el.getAttribute('data-' + lang);
      if (val !== null) el.textContent = val;
    });
    document.querySelectorAll('#lang button').forEach(b => b.classList.toggle('on', b.dataset.l === lang));
    try { localStorage.setItem('tri_lang', lang); } catch (e) {}
  }
  document.querySelectorAll('#lang button').forEach(b => {
    b.addEventListener('click', () => setLang(b.dataset.l));
  });

  /* ---------- TWEAKS ---------- */
  let tweaks = Object.assign({}, TWEAK_DEFAULTS);
  const panel = document.getElementById('tweaks');

  function applyLanding(v) {
    body.setAttribute('data-landing', v);
    document.querySelectorAll('#segLanding button').forEach(b => b.classList.toggle('on', b.dataset.v === v));
  }
  function applyAccent(c) {
    document.documentElement.style.setProperty('--red', c);
    document.querySelectorAll('#segAccent .s').forEach(s => s.classList.toggle('on', s.dataset.c === c));
  }
  function applyAll() { applyLanding(tweaks.landing); applyAccent(tweaks.accent); }

  function persist(edits) {
    Object.assign(tweaks, edits);
    try { window.parent.postMessage({ type: '__edit_mode_set_keys', edits }, '*'); } catch (e) {}
  }

  document.querySelectorAll('#segLanding button').forEach(b => {
    b.addEventListener('click', () => { applyLanding(b.dataset.v); persist({ landing: b.dataset.v }); });
  });
  document.querySelectorAll('#segAccent .s').forEach(s => {
    s.addEventListener('click', () => { applyAccent(s.dataset.c); persist({ accent: s.dataset.c }); });
  });
  /* tweaks host protocol — register listener BEFORE announcing */
  window.addEventListener('message', e => {
    const d = e.data || {};
    if (d.type === '__activate_edit_mode') panel.classList.add('show');
    else if (d.type === '__deactivate_edit_mode') panel.classList.remove('show');
  });
  document.getElementById('tweaksClose').addEventListener('click', () => {
    panel.classList.remove('show');
    try { window.parent.postMessage({ type: '__edit_mode_dismissed' }, '*'); } catch (e) {}
  });
  try { window.parent.postMessage({ type: '__edit_mode_available' }, '*'); } catch (e) {}

  /* ---------- INIT ---------- */
  applyAll();
  let startLang = 'es';
  try { startLang = localStorage.getItem('tri_lang') || 'es'; } catch (e) {}
  setLang(startLang);
  const hash = (location.hash || '').replace('#', '');
  if (hash && document.querySelector('[data-view-id="' + hash + '"]')) go(hash);
})();
