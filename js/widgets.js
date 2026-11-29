/* Interactive widgets. Lessons use them as {{name:args}} tokens. */
(function () {
  'use strict';
  const MF = window.MF;
  const NS = 'http://www.w3.org/2000/svg';

  /* ---------- tiny DOM helpers ---------- */
  function S(tag, attrs, kids) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs || {}) e.setAttribute(k, attrs[k]);
    [].concat(kids == null ? [] : kids).forEach(c => e.append(c));
    return e;
  }
  function H(tag, attrs, kids) {
    const e = document.createElement(tag);
    for (const k in attrs || {}) {
      if (k === 'class') e.className = attrs[k];
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), attrs[k]);
      else e.setAttribute(k, attrs[k]);
    }
    [].concat(kids == null ? [] : kids).forEach(c => e.append(c));
    return e;
  }
  const title = (el, text) => el.append(H('div', { class: 'widget-title' }, text));
  const hint = el => el.append(H('div', { class: 'widget-hint' }, MF.t('hint_click')));

  /* ---------- note maths ---------- */
  const NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const FLAT2SHARP = { Db: 'C#', Eb: 'D#', Gb: 'F#', Ab: 'G#', Bb: 'A#' };
  const SOLFEGE = { C: 'דו', D: 'רה', E: 'מי', F: 'פה', G: 'סול', A: 'לה', B: 'סי' };
  const pretty = n => n.replace('#', '♯').replace(/^([A-G])b$/, '$1♭');
  const norm = n => FLAT2SHARP[n] || n;
  function parseNote(s) {
    const m = /^([A-G])([#b]?)(-?\d)$/.exec(s.trim());
    if (!m) return null;
    const acc = m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0;
    return { letter: m[1], acc, oct: +m[3], midi: (+m[3] + 1) * 12 + SEMI[m[1]] + acc };
  }
  MF.noteNames = NAMES; MF.norm = norm; MF.pretty = pretty;

  /* ---------- audio ---------- */
  let ac = null;
  function ctx() {
    if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === 'suspended') ac.resume();
    return ac;
  }
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  function pluck(midi, delay, dur, vol) {
    const a = ctx(), t = a.currentTime + (delay || 0), d = dur || 1.6, v = vol || 0.22;
    const g = a.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(v, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    g.connect(a.destination);
    [['triangle', 1, 1], ['sine', 2, 0.35], ['sawtooth', 1, 0.08]].forEach(([type, mult, amp]) => {
      const o = a.createOscillator(), og = a.createGain();
      o.type = type; o.frequency.value = mtof(midi) * mult; og.gain.value = amp;
      o.connect(og); og.connect(g); o.start(t); o.stop(t + d + 0.05);
    });
  }
  MF.pluck = pluck;

  /* =====================================================================
     STAFF  {{staff:E4,G4,B4|names}}
     ===================================================================== */
  const stepOf = n => 'CDEFGAB'.indexOf(n.letter) + 7 * n.oct;
  function drawStaff(list, opts) {
    opts = opts || {};
    const gap = 56, n = list.length, w = 92 + n * gap, h = opts.names ? 156 : 138;
    const svg = S('svg', { viewBox: `0 0 ${w} ${h}`, width: w, class: 'staff', role: 'img' });
    const bottom = 92; // y of E4 (bottom line)
    const y = step => bottom - (step - 30) * 5;
    for (let i = 0; i < 5; i++) svg.append(S('line', { x1: 8, x2: w - 8, y1: bottom - i * 10, y2: bottom - i * 10, class: 'ln' }));
    svg.append(S('line', { x1: 8, x2: 8, y1: bottom - 40, y2: bottom, class: 'ln' }));
    svg.append(S('line', { x1: w - 8, x2: w - 8, y1: bottom - 40, y2: bottom, class: 'ln' }));
    const clef = S('text', { x: 14, y: bottom - 12, class: 'clef', 'font-size': 64 }, '𝄞');
    svg.append(clef);
    list.forEach((s, i) => {
      const n = parseNote(s); if (!n) return;
      const x = 88 + i * gap, st = stepOf(n), cy = y(st);
      // ledger lines
      const off = st - 30;
      if (off <= -2) for (let o = -2; o >= off; o -= 2) svg.append(S('line', { x1: x - 13, x2: x + 13, y1: y(30 + o), y2: y(30 + o), class: 'ln' }));
      if (off >= 10) for (let o = 10; o <= off; o += 2) svg.append(S('line', { x1: x - 13, x2: x + 13, y1: y(30 + o), y2: y(30 + o), class: 'ln' }));
      svg.append(S('ellipse', { cx: x, cy, rx: 7.4, ry: 5.2, class: 'nh', transform: `rotate(-20 ${x} ${cy})` }));
      if (st < 34) svg.append(S('line', { x1: x + 6.6, x2: x + 6.6, y1: cy - 1, y2: cy - 33, class: 'ln', 'stroke-width': 1.6 }));
      else svg.append(S('line', { x1: x - 6.6, x2: x - 6.6, y1: cy + 1, y2: cy + 33, class: 'ln', 'stroke-width': 1.6 }));
      if (n.acc) svg.append(S('text', { x: x - 22, y: cy + 5, 'font-size': 17, class: 'clef' }, n.acc > 0 ? '♯' : '♭'));
      if (opts.names) svg.append(S('text', { x, y: h - 10, class: 'nm' }, n.letter + (n.acc ? (n.acc > 0 ? '♯' : '♭') : '')));
    });
    svg.addEventListener('click', e => { if (opts.play) list.forEach((s, i) => pluck(parseNote(s).midi, i * 0.45)); });
    return svg;
  }
  MF.widgets.staff = (el, args) => {
    const [notes, opt] = args.split('|');
    el.append(drawStaff(notes.split(','), { names: opt === 'names', play: true }));
    hint(el);
  };

  /* =====================================================================
     PIANO KEYS (one octave)  {{keys}}
     ===================================================================== */
  MF.widgets.keys = el => {
    const he = MF.lang === 'he', ww = 48, H0 = 150;
    const svg = S('svg', { viewBox: `0 0 ${ww * 8 + 2} ${H0 + 4}`, class: 'keys', style: `max-width:${ww * 8 + 2}px` });
    const whiteM = [60, 62, 64, 65, 67, 69, 71, 72], whiteN = ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C'];
    const play = (g, m) => { pluck(m, 0, 1.4); g.classList.add('on'); setTimeout(() => g.classList.remove('on'), 300); };
    whiteM.forEach((m, i) => {
      const g = S('g', {}, [S('rect', { x: i * ww + 1, y: 1, width: ww, height: H0, class: 'wk', rx: 3 }),
        S('text', { x: i * ww + 1 + ww / 2, y: H0 - (he ? 30 : 12), 'font-size': 15, 'font-weight': 700, fill: 'var(--ink)' }, whiteN[i])]);
      if (he) g.append(S('text', { x: i * ww + 1 + ww / 2, y: H0 - 10, 'font-size': 12, fill: 'var(--muted)' }, SOLFEGE[whiteN[i]]));
      g.addEventListener('click', () => play(g, m));
      svg.append(g);
    });
    [[0, 61, 'C♯'], [1, 63, 'D♯'], [3, 66, 'F♯'], [4, 68, 'G♯'], [5, 70, 'A♯']].forEach(([i, m, nm]) => {
      const g = S('g', {}, [S('rect', { x: (i + 1) * ww - 14, y: 1, width: 30, height: 92, class: 'bk', rx: 3 }),
        S('text', { x: (i + 1) * ww + 1, y: 78, 'font-size': 11, fill: '#fff' }, nm)]);
      g.addEventListener('click', () => play(g, m));
      svg.append(g);
    });
    el.append(svg); hint(el);
  };

  /* =====================================================================
     FRETBOARD  {{fretboard:12|natural}}  {{fretboard:12|hl:A,C,D,E,G|5-8}}
     ===================================================================== */
  const OPEN = [64, 59, 55, 50, 45, 40]; // high e ... low E
  function fretSvg(frets, o) {
    o = o || {};
    const left = 48, fw = Math.min(70, 800 / frets), W = left + frets * fw + 16, Hh = 214;
    const sy = i => 28 + i * 30;
    const svg = S('svg', { viewBox: `0 0 ${W} ${Hh}`, class: 'fretboard', style: `max-width:${W}px` });
    svg.append(S('rect', { x: left, y: sy(0) - 12, width: frets * fw, height: sy(5) - sy(0) + 24, class: 'fb-board', rx: 4 }));
    for (let f = 1; f <= frets; f++) svg.append(S('line', { x1: left + f * fw, x2: left + f * fw, y1: sy(0) - 12, y2: sy(5) + 12, class: 'fret' }));
    svg.append(S('line', { x1: left, x2: left, y1: sy(0) - 12, y2: sy(5) + 12, class: 'nut' }));
    [3, 5, 7, 9, 15, 17].forEach(f => { if (f <= frets) svg.append(S('circle', { cx: left + (f - .5) * fw, cy: (sy(2) + sy(3)) / 2, r: 6, class: 'inlay' })); });
    if (frets >= 12) [(sy(1) + sy(2)) / 2, (sy(3) + sy(4)) / 2].forEach(cy => svg.append(S('circle', { cx: left + 11.5 * fw, cy, r: 6, class: 'inlay' })));
    for (let i = 0; i < 6; i++) svg.append(S('line', { x1: left - 4, x2: left + frets * fw, y1: sy(i), y2: sy(i), class: 'str', 'stroke-width': 1 + i * .45 }));
    for (let f = 1; f <= frets; f++) svg.append(S('text', { x: left + (f - .5) * fw, y: Hh - 6, class: 'fnum' }, String(f)));
    for (let i = 0; i < 6; i++) for (let f = 0; f <= frets; f++) {
      const midi = OPEN[i] + f, name = NAMES[midi % 12];
      if (o.natural && name.indexOf('#') >= 0) continue;
      if (o.names && !o.names.has(name)) continue;
      if (o.range && (f < o.range[0] || f > o.range[1])) continue;
      const x = f === 0 ? left - 22 : left + (f - .5) * fw;
      const g = S('g', { 'data-m': midi }, [
        S('circle', { cx: x, cy: sy(i), r: 11, class: 'dot' + (o.root && name === o.root ? ' root' : '') }),
        S('text', { x, y: sy(i), class: 'lbl' }, pretty(name))]);
      svg.append(g);
    }
    svg.addEventListener('click', e => { const g = e.target.closest('[data-m]'); if (g) pluck(+g.dataset.m); });
    return svg;
  }
  MF.fretSvg = fretSvg;
  MF.widgets.fretboard = (el, args) => {
    const p = (args || '12|natural').split('|');
    const frets = +p[0] || 12, mode = p[1] || 'natural';
    const o = {};
    if (mode === 'natural') o.natural = true;
    else if (mode.indexOf('hl:') === 0) {
      const names = mode.slice(3).split(',').map(norm);
      o.names = new Set(names); o.root = names[0];
    }
    if (p[2]) o.range = p[2].split('-').map(Number);
    el.append(fretSvg(frets, o)); hint(el);
  };

  /* =====================================================================
     CHORD DIAGRAMS  {{chord:Em}}  {{chords:C,G,Am,F}}
     frets are listed low E -> high e ; -1 = muted, 0 = open
     ===================================================================== */
  const CHORDS = {
    Em: { f: [0, 2, 2, 0, 0, 0], g: [0, 2, 3, 0, 0, 0] },
    Am: { f: [-1, 0, 2, 2, 1, 0], g: [0, 0, 2, 3, 1, 0] },
    E: { f: [0, 2, 2, 1, 0, 0], g: [0, 2, 3, 1, 0, 0] },
    A: { f: [-1, 0, 2, 2, 2, 0], g: [0, 0, 1, 2, 3, 0] },
    D: { f: [-1, -1, 0, 2, 3, 2], g: [0, 0, 0, 1, 3, 2] },
    Dm: { f: [-1, -1, 0, 2, 3, 1], g: [0, 0, 0, 2, 3, 1] },
    C: { f: [-1, 3, 2, 0, 1, 0], g: [0, 3, 2, 0, 1, 0] },
    G: { f: [3, 2, 0, 0, 0, 3], g: [2, 1, 0, 0, 0, 3] },
    G7: { f: [3, 2, 0, 0, 0, 1], g: [3, 2, 0, 0, 0, 1] },
    C7: { f: [-1, 3, 2, 3, 1, 0], g: [0, 3, 2, 4, 1, 0] },
    D7: { f: [-1, -1, 0, 2, 1, 2], g: [0, 0, 0, 2, 1, 3] },
    A7: { f: [-1, 0, 2, 0, 2, 0], g: [0, 0, 2, 0, 3, 0] },
    E7: { f: [0, 2, 0, 1, 0, 0], g: [0, 2, 0, 1, 0, 0] },
    Fmaj7: { f: [-1, -1, 3, 2, 1, 0], g: [0, 0, 3, 2, 1, 0] },
    F: { f: [1, 3, 3, 2, 1, 1], g: [1, 3, 4, 2, 1, 1], barre: [1, 0, 5] },
    Bm: { f: [-1, 2, 4, 4, 3, 2], g: [0, 1, 3, 4, 2, 1], barre: [2, 1, 5] },
    E5: { f: [0, 2, 2, -1, -1, -1], g: [0, 1, 2, 0, 0, 0] },
    A5: { f: [-1, 0, 2, 2, -1, -1], g: [0, 0, 1, 2, 0, 0] },
    D5: { f: [-1, -1, 0, 2, 3, -1], g: [0, 0, 0, 1, 2, 0] },
    G5: { f: [3, 5, 5, -1, -1, -1], g: [1, 3, 4, 0, 0, 0] }
  };
  function chordEl(name) {
    const c = CHORDS[name];
    const wrap = H('div', { class: 'chord', title: name });
    if (!c) { wrap.append(name); return wrap; }
    const pos = c.f.filter(v => v > 0);
    const base = pos.length && Math.max.apply(null, c.f) > 5 ? Math.min.apply(null, pos) : 1;
    const W = 116, sx = i => 20 + i * 14, fy = j => 38 + j * 20;
    const svg = S('svg', { viewBox: `0 0 ${W} 150` });
    svg.append(S('line', { x1: sx(0), x2: sx(5), y1: fy(0), y2: fy(0), stroke: 'var(--ink)', 'stroke-width': base === 1 ? 4 : 1.2 }));
    for (let j = 1; j <= 5; j++) svg.append(S('line', { x1: sx(0), x2: sx(5), y1: fy(j), y2: fy(j), stroke: 'var(--muted)', 'stroke-width': 1 }));
    for (let i = 0; i < 6; i++) svg.append(S('line', { x1: sx(i), x2: sx(i), y1: fy(0), y2: fy(5), stroke: 'var(--muted)', 'stroke-width': 1 }));
    if (base > 1) svg.append(S('text', { x: sx(5) + 7, y: fy(0) + 14, 'font-size': 10, fill: 'var(--muted)' }, base + 'fr'));
    c.f.forEach((v, i) => {
      if (v === -1) svg.append(S('text', { x: sx(i), y: 28, 'font-size': 12, 'text-anchor': 'middle', fill: 'var(--muted)' }, '×'));
      else if (v === 0) svg.append(S('circle', { cx: sx(i), cy: 23, r: 4, fill: 'none', stroke: 'var(--muted)', 'stroke-width': 1.3 }));
    });
    if (c.barre) {
      const [fr, a, b] = c.barre, cy = fy(fr - base) + 10;
      svg.append(S('rect', { x: sx(a) - 6, y: cy - 7, width: sx(b) - sx(a) + 12, height: 14, rx: 7, fill: 'var(--primary)' }));
    }
    c.f.forEach((v, i) => {
      if (v <= 0) return;
      const cy = fy(v - base) + 10;
      svg.append(S('circle', { cx: sx(i), cy, r: 7, fill: 'var(--primary)' }));
      if (c.g[i]) svg.append(S('text', { x: sx(i), y: cy + 3.5, 'font-size': 10, 'font-weight': 700, 'text-anchor': 'middle', fill: '#fff' }, c.g[i]));
    });
    wrap.append(svg, H('div', { class: 'cn' }, name));
    wrap.addEventListener('click', () => c.f.forEach((v, i) => { if (v >= 0) pluck(OPEN[5 - i] + v, i * 0.045, 2.2, 0.16); }));
    return wrap;
  }
  MF.widgets.chord = (el, a) => { el.append(chordEl(a.trim())); hint(el); };
  MF.widgets.chords = (el, a) => {
    el.append(H('div', { class: 'chords' }, a.split(',').map(s => chordEl(s.trim()))));
    hint(el);
  };

  /* =====================================================================
     OPEN STRINGS  {{strings}}
     ===================================================================== */
  MF.widgets.strings = el => {
    title(el, MF.t('w_strings'));
    const defs = [['E', 40, 6], ['A', 45, 5], ['D', 50, 4], ['G', 55, 3], ['B', 59, 2], ['e', 64, 1]];
    const row = H('div', { class: 'strings-row' });
    defs.forEach(([n, m, num]) => row.append(H('button', { class: 'string-btn', type: 'button', onclick: () => pluck(m, 0, 2) }, [H('b', {}, n), H('span', {}, num + (num === 6 ? ' ▸ ' + (MF.lang === 'he' ? 'נמוך' : 'low') : num === 1 ? ' ▸ ' + (MF.lang === 'he' ? 'גבוה' : 'high') : '') )])));
    el.append(row, H('div', { style: 'margin-top:12px' }, H('button', { class: 'btn small', type: 'button', onclick: () => defs.forEach(([n, m], i) => pluck(m, i * 0.5, 2)) }, '▶ ' + MF.t('w_playall'))));
  };

  /* =====================================================================
     STRUM PATTERN  {{strum:D - D U - U D U}}
     ===================================================================== */
  MF.widgets.strum = (el, args) => {
    const cells = args.trim().split(/\s+/), counts = ['1', '&', '2', '&', '3', '&', '4', '&'];
    const grid = H('div', { class: 'strum' });
    cells.forEach((c, i) => {
      const cls = c === 'D' ? 'd' : c === 'U' ? 'u' : 'x';
      grid.append(H('div', { class: 'cell' }, [H('div', { class: 'cnt' }, counts[i % 8]), H('div', { class: 'arrow ' + cls }, c === 'D' ? '↓' : c === 'U' ? '↑' : '·')]));
    });
    el.append(grid);
  };

  /* =====================================================================
     METRONOME  {{metronome}}
     ===================================================================== */
  MF.widgets.metronome = el => {
    let bpm = 80, beats = 4, timer = null, next = 0, beat = 0;
    const big = H('div', { class: 'bpm-big' }, String(bpm));
    const dots = H('div', { class: 'beats' });
    const range = H('input', { type: 'range', min: 40, max: 200, value: bpm, 'aria-label': 'BPM' });
    const sel = H('select', {}, [2, 3, 4, 6].map(n => H('option', { value: n }, String(n))));
    sel.value = '4';
    const btn = H('button', { class: 'btn primary', type: 'button' }, '▶ ' + MF.t('w_start'));
    const drawDots = () => { dots.innerHTML = ''; for (let i = 0; i < beats; i++) dots.append(H('div', { class: 'beat-dot' })); };
    const setBpm = v => { bpm = Math.max(40, Math.min(200, v)); big.textContent = bpm; range.value = bpm; };
    function click(t, accent) {
      const a = ctx(), o = a.createOscillator(), g = a.createGain();
      o.type = 'square'; o.frequency.value = accent ? 1500 : 1000;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.002); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
      o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + 0.06);
    }
    function flash(i) {
      [].forEach.call(dots.children, (d, k) => { d.className = 'beat-dot' + (k === i ? ' on' + (i === 0 ? ' first' : '') : ''); });
    }
    function tick() {
      const a = ctx();
      while (next < a.currentTime + 0.12) {
        const b = beat % beats;
        click(next, b === 0);
        setTimeout(() => flash(b), Math.max(0, (next - a.currentTime) * 1000));
        next += 60 / bpm; beat++;
      }
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; flash(-1); btn.textContent = '▶ ' + MF.t('w_start'); btn.classList.add('primary'); } }
    function start() { next = ctx().currentTime + 0.05; beat = 0; timer = setInterval(tick, 25); tick(); btn.textContent = '■ ' + MF.t('w_stop'); }
    btn.onclick = () => (timer ? stop() : start());
    range.oninput = () => setBpm(+range.value);
    sel.onchange = () => { beats = +sel.value; beat = 0; drawDots(); };
    drawDots();
    title(el, MF.t('w_metronome'));
    el.append(
      H('div', { class: 'row' }, [
        H('button', { class: 'btn small', type: 'button', onclick: () => setBpm(bpm - 5) }, '−'), big,
        H('button', { class: 'btn small', type: 'button', onclick: () => setBpm(bpm + 5) }, '+'),
        H('span', { class: 'w-label' }, MF.t('w_bpm')), range, btn]),
      H('div', { class: 'row', style: 'margin-top:14px' }, [H('span', { class: 'w-label' }, MF.t('w_beats')), sel, dots]));
    MF.cleanups.push(stop);
  };

  /* =====================================================================
     NOTE QUIZ  {{notequiz}}
     ===================================================================== */
  MF.widgets.notequiz = el => {
    let range = [30, 38], score = 0, total = 0, cur = 30, locked = false;
    const stage = H('div'), fb = H('div', { class: 'quiz-fb' }), sc = H('span', { class: 'w-label' });
    const sel = H('select', {}, [H('option', { value: 'easy' }, MF.t('w_easy')), H('option', { value: 'full' }, MF.t('w_full'))]);
    const he = MF.lang === 'he';
    const noteOf = st => 'CDEFGAB'[st % 7] + Math.floor(st / 7);
    function ask() {
      locked = false; fb.textContent = ''; fb.className = 'quiz-fb';
      let n; do { n = range[0] + Math.floor(Math.random() * (range[1] - range[0] + 1)); } while (n === cur && range[1] > range[0]);
      cur = n; stage.innerHTML = ''; stage.append(drawStaff([noteOf(cur)]));
      sc.textContent = MF.t('w_score') + ': ' + score + '/' + total;
    }
    function answer(l) {
      if (locked) return; locked = true; total++;
      const right = 'CDEFGAB'[cur % 7], nm = right + (he ? ' (' + SOLFEGE[right] + ')' : '');
      pluck(parseNote(noteOf(cur)).midi);
      if (l === right) { score++; fb.textContent = MF.t('w_correct'); fb.className = 'quiz-fb ok'; }
      else { fb.textContent = MF.t('w_wrong').replace('{n}', nm); fb.className = 'quiz-fb no'; }
      sc.textContent = MF.t('w_score') + ': ' + score + '/' + total;
      setTimeout(ask, 1100);
    }
    sel.onchange = () => { range = sel.value === 'easy' ? [30, 38] : [26, 40]; ask(); };
    title(el, MF.t('w_quiz'));
    el.append(H('div', { class: 'row' }, [sel, sc]), stage, fb,
      H('div', { class: 'quiz-btns' }, 'CDEFGAB'.split('').map(l => H('button', { class: 'btn', type: 'button', onclick: () => answer(l) }, he ? l + ' · ' + SOLFEGE[l] : l))));
    ask();
  };

  /* =====================================================================
     SCALE EXPLORER (tools page)  {{scalefinder}}
     ===================================================================== */
  const SCALES = {
    major: [0, 2, 4, 5, 7, 9, 11], minor: [0, 2, 3, 5, 7, 8, 10],
    majpent: [0, 2, 4, 7, 9], minpent: [0, 3, 5, 7, 10], blues: [0, 3, 5, 6, 7, 10]
  };
  MF.widgets.scalefinder = el => {
    const root = H('select', {}, NAMES.map((n, i) => H('option', { value: i }, pretty(n))));
    root.value = '9';
    const type = H('select', {}, Object.keys(SCALES).map(k => H('option', { value: k }, MF.t('sc_' + (k === 'majpent' ? 'majpent' : k === 'minpent' ? 'minpent' : k)))));
    type.value = 'minpent';
    const out = H('div');
    function draw() {
      const r = +root.value, names = SCALES[type.value].map(i => NAMES[(r + i) % 12]);
      out.innerHTML = '';
      out.append(fretSvg(12, { names: new Set(names), root: NAMES[r] }),
        H('div', { class: 'w-label', style: 'margin-top:8px' }, MF.t('sc_notes') + ' ' + names.map(pretty).join('  ')));
    }
    root.onchange = type.onchange = draw;
    title(el, MF.t('w_scale'));
    el.append(H('div', { class: 'row', style: 'margin-bottom:12px' }, [H('span', { class: 'w-label' }, MF.t('w_root')), root, H('span', { class: 'w-label' }, MF.t('w_type')), type]), out);
    draw(); hint(el);
  };

  /* ---------- mount ---------- */
  MF.mountWidgets = root => {
    root.querySelectorAll('.widget[data-w]').forEach(el => {
      const fn = MF.widgets[el.dataset.w];
      if (fn) fn(el, el.dataset.args || ''); else el.textContent = '[' + el.dataset.w + ']';
    });
  };
})();
