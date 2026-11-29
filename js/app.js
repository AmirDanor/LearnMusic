/* Router, views, language and progress. */
(function () {
  'use strict';
  const MF = window.MF;
  const app = document.getElementById('app');
  const $$ = (s, r) => [].slice.call((r || document).querySelectorAll(s));

  /* ---------- storage ---------- */
  const store = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  };
  MF.lang = store.get('mf.lang', (navigator.language || '').toLowerCase().indexOf('he') === 0 ? 'he' : 'en');
  let progress = store.get('mf.progress', {});

  /* ---------- theme (default dark) ---------- */
  const themeBtn = document.getElementById('theme-btn');
  const applyTheme = t => { document.documentElement.dataset.theme = t; themeBtn.textContent = t === 'dark' ? '☀' : '☾'; };
  applyTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
  themeBtn.addEventListener('click', () => {
    const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(t); store.set('mf.theme', t);
  });

  /* ---------- i18n ---------- */
  MF.t = k => (MF.ui[MF.lang] && MF.ui[MF.lang][k]) || MF.ui.en[k] || k;
  const L = o => (o ? (o[MF.lang] != null ? o[MF.lang] : o.en) : '');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- data helpers ---------- */
  function getLesson(ref) {
    const p = ref.split('/'), course = MF.courses[p[0]];
    const lesson = course && course.lessons.find(l => l.id === p[1]);
    return lesson ? { course, lesson, ref, text: lesson[MF.lang] || lesson.en } : null;
  }
  const instrument = id => MF.instruments.find(i => i.id === id);
  const stepsOf = inst => inst.stages.reduce((a, s) => a.concat(s.steps), []);
  const courseRefs = c => c.lessons.map(l => c.id + '/' + l.id);
  const pctOf = refs => refs.length ? Math.round(refs.filter(r => progress[r]).length / refs.length * 100) : 0;
  const setDone = (ref, v) => { if (v) progress[ref] = true; else delete progress[ref]; store.set('mf.progress', progress); };

  /* ---------- chrome ---------- */
  function renderChrome(view) {
    document.documentElement.lang = MF.lang;
    document.documentElement.dir = MF.lang === 'he' ? 'rtl' : 'ltr';
    document.title = MF.t('brand');
    $$('[data-i18n]').forEach(e => { e.textContent = MF.t(e.dataset.i18n); });
    $$('[data-lang]').forEach(b => b.classList.toggle('active', b.dataset.lang === MF.lang));
    $$('[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === view));
  }
  $$('[data-lang]').forEach(b => b.addEventListener('click', () => {
    MF.lang = b.dataset.lang; store.set('mf.lang', MF.lang); route(true);
  }));

  /* ---------- views ---------- */
  function viewHome() {
    const cards = MF.instruments.map(i => {
      const refs = i.available ? stepsOf(i) : [];
      const inner = `<div class="emoji">${i.icon}</div><h3>${esc(L(i.title))}</h3><p>${esc(L(i.tagline))}</p>` +
        (i.available
          ? `<span class="badge live">${MF.t('open_roadmap')} · ${pctOf(refs)}%</span>`
          : `<span class="badge">${MF.t('soon')}</span>`);
      return i.available
        ? `<a class="card inst" href="#/instrument/${i.id}">${inner}</a>`
        : `<div class="card inst disabled">${inner}</div>`;
    }).join('');
    const how = [1, 2, 3].map(n => `<div class="card how"><h3>${MF.t('how' + n + '_t')}</h3><p>${MF.t('how' + n + '_d')}</p></div>`).join('');
    const why = [1, 2, 3].map(n => `<div class="card why"><div class="num">${n}</div><h3>${MF.t('why' + n + '_t')}</h3><p>${MF.t('why' + n + '_d')}</p></div>`).join('');
    return `
      <section class="hero">
        <div class="eyebrow">${MF.t('hero_eyebrow')}</div>
        <h1>${MF.t('hero_title')}</h1>
        <p>${MF.t('hero_sub')}</p>
        <button class="btn" data-scroll="choose">${MF.t('cta_choose')}</button>
      </section>
      <section id="choose">
        <div class="section-head" style="margin-top:0"><h2>${MF.t('choose_title')}</h2><p>${MF.t('choose_sub')}</p></div>
        <div class="grid cols-3">${cards}</div>
      </section>
      <section>
        <div class="section-head"><h2>${MF.t('how_title')}</h2></div>
        <div class="grid cols-3">${how}</div>
      </section>
      <section>
        <div class="section-head"><h2>${MF.t('why_title')}</h2></div>
        <div class="grid cols-3">${why}</div>
        <div class="note-strip">${MF.t('why_note')}</div>
      </section>`;
  }

  function stepRow(ref, n, inst) {
    const x = getLesson(ref); if (!x) return '';
    const done = !!progress[ref];
    return `<a class="step ${done ? 'done' : ''}" href="#/lesson/${ref}?r=${inst}">
      <span class="step-num">${done ? '✓' : n}</span>
      <span class="step-body"><span class="step-title">${esc(x.text.title)}</span><span class="step-sum">${esc(x.text.summary)}</span></span>
      <span class="tag tag-${x.course.id}">${esc(L(x.course.tag))}</span>
      <span class="min">${x.lesson.minutes} ${MF.t('min')}</span></a>`;
  }

  function viewRoadmap(id) {
    const inst = instrument(id);
    if (!inst || !inst.available) return viewNotFound();
    const steps = stepsOf(inst), N = steps.length;
    const doneCount = steps.filter(r => progress[r]).length, pct = Math.round(doneCount / N * 100);
    const nextRef = steps.find(r => !progress[r]);
    let idx = 0, currentSet = false;
    const stages = inst.stages.map((s, si) => {
      const from = Math.round(idx / N * 100);
      const rows = s.steps.map((r, k) => stepRow(r, idx + k + 1, id)).join('');
      idx += s.steps.length;
      const to = Math.round(idx / N * 100);
      const complete = s.steps.every(r => progress[r]);
      let cls = complete ? 'complete' : '';
      if (!complete && !currentSet) { cls = 'current'; currentSet = true; }
      return `<section class="stage ${cls}"><div class="stage-dot">${complete ? '✓' : si + 1}</div>
        <div class="stage-head"><div class="stage-range">${from}% → ${to}%</div><h2>${esc(L(s.title))}</h2><p>${esc(L(s.desc))}</p></div>
        <div class="steps">${rows}</div></section>`;
    }).join('');
    const cta = nextRef
      ? `<a class="btn primary" href="#/lesson/${nextRef}?r=${id}" style="margin-top:16px">${doneCount ? MF.t('cont') : MF.t('start')} →</a>` : '';
    return `
      <div class="page-head">
        <a class="crumb" href="#/">${MF.lang === 'he' ? '→' : '←'} ${MF.t('nav_home')}</a>
        <div class="card rm-hero">
          <div>
            <div class="eyebrow" style="color:var(--primary)">${MF.t('roadmap_label')}</div>
            <h1 style="margin-bottom:6px">${inst.icon} ${esc(L(inst.title))}</h1>
            <p style="color:var(--muted);margin-bottom:16px">${esc(L(inst.tagline))}</p>
            <div class="progress"><i style="width:${pct}%"></i></div>
            <div style="font-size:.88rem;color:var(--muted);margin-top:8px">${MF.t('lessons_done').replace('{a}', doneCount).replace('{b}', N)}</div>
            ${cta}
          </div>
          <div class="big" dir="ltr">${pct}<small>/100</small></div>
        </div>
      </div>
      ${stages}
      ${doneCount === N ? `<div class="finish">${MF.t('finished')}</div>` : ''}
      <div class="footer-actions"><button class="btn ghost small" data-reset>${MF.t('reset')}</button></div>`;
  }

  function viewCourse(id) {
    const c = MF.courses[id];
    if (!c) return viewNotFound();
    const rows = c.lessons.map((l, i) => stepRow(c.id + '/' + l.id, i + 1, '')).join('');
    return `<div class="page-head"><h1>${esc(MF.lang === 'he' ? L(c.title) : L(c.title))}</h1>
      <p style="color:var(--muted);max-width:60ch">${esc(L(c.summary))}</p>
      <div class="progress" style="max-width:420px;margin-top:14px"><i style="width:${pctOf(courseRefs(c))}%"></i></div></div>
      <div class="course-list"><div class="steps">${rows}</div></div>`;
  }

  function viewLesson(c, l, q) {
    const x = getLesson(c + '/' + l);
    if (!x) return viewNotFound();
    const inst = q.r && instrument(q.r);
    const seq = inst ? stepsOf(inst) : courseRefs(x.course);
    const i = seq.indexOf(x.ref);
    const prev = i > 0 ? getLesson(seq[i - 1]) : null, next = i >= 0 && i < seq.length - 1 ? getLesson(seq[i + 1]) : null;
    const ctx = inst ? '?r=' + inst.id : '';
    const back = inst ? `<a class="crumb" href="#/instrument/${inst.id}">${MF.lang === 'he' ? '→' : '←'} ${MF.t('back_roadmap')}</a>`
      : `<a class="crumb" href="#/course/${x.course.id}">${MF.lang === 'he' ? '→' : '←'} ${MF.t('back_course')}</a>`;
    const body = x.text.body.replace(/\{\{(\w+)(?::([^}]*))?\}\}/g, (m, n, a) => `<div class="widget" data-w="${n}" data-args="${esc(a || '')}"></div>`);
    const done = !!progress[x.ref];
    const arrowL = MF.lang === 'he' ? '→' : '←', arrowR = MF.lang === 'he' ? '←' : '→';
    return `<article class="lesson">
      ${back}
      <header class="lesson-head">
        <div class="lesson-meta"><span class="tag tag-${x.course.id}">${esc(L(x.course.tag))}</span><span>${x.lesson.minutes} ${MF.t('min')}</span>${i >= 0 ? `<span>· ${i + 1}/${seq.length}</span>` : ''}</div>
        <h1>${esc(x.text.title)}</h1><p class="lesson-sum">${esc(x.text.summary)}</p>
      </header>
      <div class="prose">${body}</div>
      <div class="complete-row"><button class="btn ${done ? 'good' : 'primary'}" data-done="${x.ref}">${done ? MF.t('done_btn') : MF.t('mark_done')}</button></div>
      <div class="lesson-nav">
        ${prev ? `<a class="btn" href="#/lesson/${prev.ref}${ctx}">${arrowL} ${esc(prev.text.title)}</a>` : '<span></span>'}
        ${next ? `<a class="btn primary" href="#/lesson/${next.ref}${ctx}">${esc(next.text.title)} ${arrowR}</a>` : ''}
      </div></article>`;
  }

  function viewTools() {
    return `<div class="page-head"><h1>${MF.t('tools_title')}</h1><p style="color:var(--muted)">${MF.t('tools_sub')}</p></div>
      <div class="tools-grid">
        <div class="widget" data-w="metronome"></div>
        <div class="widget" data-w="notequiz"></div>
        <div class="widget" data-w="scalefinder"></div>
        <div class="widget" data-w="strings"></div>
      </div>`;
  }

  function viewNotFound() {
    return `<div class="page-head"><h1>${MF.t('not_found')}</h1><a class="btn primary" href="#/">${MF.t('go_home')}</a></div>`;
  }

  /* ---------- router ---------- */
  function route(keepScroll) {
    MF.cleanups.splice(0).forEach(f => { try { f(); } catch (e) { /* ignore */ } });
    const raw = (location.hash || '#/').slice(1), qi = raw.indexOf('?');
    const path = qi >= 0 ? raw.slice(0, qi) : raw, q = {};
    if (qi >= 0) raw.slice(qi + 1).split('&').forEach(p => { const kv = p.split('='); q[kv[0]] = decodeURIComponent(kv[1] || ''); });
    const parts = path.split('/').filter(Boolean);
    let html, nav = 'home';
    if (!parts.length) html = viewHome();
    else if (parts[0] === 'instrument') { html = viewRoadmap(parts[1]); nav = 'home'; }
    else if (parts[0] === 'course') { html = viewCourse(parts[1]); nav = 'course'; }
    else if (parts[0] === 'lesson') { html = viewLesson(parts[1], parts[2], q); nav = parts[1] === 'theory' && !q.r ? 'course' : 'home'; }
    else if (parts[0] === 'tools') { html = viewTools(); nav = 'tools'; }
    else html = viewNotFound();
    app.innerHTML = html;
    renderChrome(nav);
    MF.mountWidgets(app);
    if (keepScroll !== true) window.scrollTo(0, 0);
  }

  /* ---------- delegated clicks ---------- */
  app.addEventListener('click', e => {
    const done = e.target.closest('[data-done]');
    if (done) { setDone(done.dataset.done, !progress[done.dataset.done]); route(true); return; }
    const sc = e.target.closest('[data-scroll]');
    if (sc) { const t = document.getElementById(sc.dataset.scroll); if (t) t.scrollIntoView({ behavior: 'smooth' }); return; }
    if (e.target.closest('[data-reset]') && confirm(MF.t('reset_confirm'))) { progress = {}; store.set('mf.progress', progress); route(true); }
  });
  window.addEventListener('hashchange', () => route());
  route();
})();
