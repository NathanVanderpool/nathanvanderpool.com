/* Secret Songbook (xmas edition): builds one player's book from songs.js.
   Each player sees their own part; everyone can play the melody and download it as MIDI. */
{
const PLAYER = document.body.dataset.player;
const WHO = [document.querySelector('h1')?.textContent, document.querySelector('.inst')?.textContent].filter(Boolean).join(', ').trim();
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const chordName = c => c.replace(/^([A-G])b/, '$1♭').replace(/^([A-G])#/, '$1♯');

/* German verses for Hört der Engel, if they've been filled in (hoert-der-engel-de.js) */
const DE = (window.DE_VERSES || []).filter(v => v && v.length && !v.some(l => l.includes('…')));   // a verse with … in it isn't filled in yet
if (DE.length) {
  const s = SONGS.find(x => x.slug === 'hoert-der-engel'), gloria = s.sections.find(x => x.part === 'B');
  s.sections = [...DE.map((lines, i) => ({ caption: 'Strophe ' + (i + 1), part: 'A', lines })), { caption: 'Gloria, after every Strophe', part: 'B', lines: gloria.lines }];
  s.title = 'Hört der Engel helle Lieder';
  s.credit = 'Words: Otto Abel (1954), used by permission · Music: trad. French carol “Les Anges dans nos campagnes” · Arr. Nathan Vanderpool';
  // the words under the notes come from Nathan's German score (verse 1); the verses are printed below
}

/* one line of words with chords: "[F]There is [Bb]love" */
function chordLine(line) {
  /* {who} at the start of a line says who sings it */
  const tag = (line.match(/^\{([^}]+)\}/) || [])[1];
  if (tag) line = line.slice(tag.length + 2);
  const parts = line.split(/\[([^\]]+)\]/);
  const segs = [];
  if (parts[0]) segs.push(['', parts[0]]);
  for (let i = 1; i < parts.length; i += 2) segs.push([chordName(parts[i]), parts[i + 1] || ' ']);
  /* a chord in the middle of a word ("er[D]rungen") keeps the word in one piece, so the line never breaks inside it */
  let out = '', open = false;
  segs.forEach(([c, t], k) => {
    const joinNext = k < segs.length - 1 && !/\s$/.test(t);
    if (joinNext && !open) { out += '<span class="wd">'; open = true; }
    out += `<span class="seg"><span class="c">${esc(c)}</span><span>${words(t)}</span></span>`;
    if (!joinNext && open) { out += '</span>'; open = false; }
  });
  return `<p class="ln${tag && tag !== 'All' ? ' solo' : ''}">${out}</p>`;
}
const words = t => esc(t).replace(/_{3,}/g, '<span class="hold"></span>') || ' ';

function chordSheet(s) {
  const legend = sec => { const who = sec.lines.map(l => (l.match(/^\{([^}]+)\}/) || [])[1]).find(t => t && t !== 'All');
    return who ? `<p class="legend"><i>In italics:</i> ${esc(who)} alone. Everyone sings the rest.</p>` : ''; };
  return '<div class="sheet">' + s.sections.map(sec => `<div class="sec"><span class="chip ${sec.part === 'B' ? 'b' : ''}">${esc(sec.caption)}</span>${legend(sec)}${sec.lines.map(chordLine).join('')}</div>`).join('') + '</div>';
}
/* the verses as plain words (for players reading music) */
const plain = l => l.replace(/^\{([^}]+)\}/, '($1) ').replace(/\[[^\]]+\]/g, '').replace(/_{3,}/g, '').replace(/\s+/g, ' ').trim();
function versesText(s, fromVerse) {
  const vs = s.sections.filter(x => x.part === 'A').slice(fromVerse);
  if (!vs.length) return '';
  return `<div class="verses">${vs.map(v => `<div><b>${esc(v.caption)}</b><p>${v.lines.map(l => esc(plain(l))).join('<br>')}</p></div>`).join('')}</div>`;
}
const formLine = s => `<p class="form"><b>Order:</b> ${s.sections.map(x => esc(x.caption)).join(' · ')}</p>`;

/* sheet music + a player for it */
let n = 0;
const tunes = [];
const tune = (s, part = 'melody') => { const t = (window.MELODIES?.[s.slug]?.[part] || '').trim(); return s.noStaffWords ? t.replace(/^w:.*\n?/mg, '') : t; };
const noWords = abc => abc.split('\n').filter(l => !/^w:/.test(l)).join('\n');
/* several parts of one song as one tune, each on its own voice and sound */
const SOUND = { melody: 0, soprano: 0, harmony: 0, alto: 0, flute: 73 };   // both voices on piano, flute on flute
function combine(parts) {
  const split = t => { const L = noWords(t).split('\n'), k = L.findIndex(l => /^K:/.test(l)); return [L.slice(0, k + 1), L.slice(k + 1).filter(Boolean)]; };
  const [head] = split(parts[0].abc);
  const hd = head.filter(l => !/^K:/.test(l)), key = head.find(l => /^K:/.test(l));
  const out = [...hd, `%%score (${parts.map((_, i) => i + 1).join(' ')})`, ...parts.map((p, i) => `V:${i + 1} name=${p.name}`), key];
  parts.forEach((p, i) => out.push(`V:${i + 1}`, `%%MIDI program ${SOUND[p.key] ?? 0}`, ...split(p.abc)[1]));
  return out.join('\n');
}
const mixers = [];
const ICON = {
  play: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>',
  pause: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',
  back: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 4h2v16H5zM20 4v16L8 12z"/></svg>' };
function mixer(s) {
  const who = { melody: s.lead === 'gal' ? 'Melody (Gal)' : 'Melody', harmony: s.harmonyBy === 'nathan' ? 'Harmony (Nathan)' : s.harmonyBy === 'gal' ? 'Harmony (Gal)' : 'Harmony', alto: 'Alto', flute: 'Flute', ...(s.partNames || {}) };
  const parts = ['melody', 'soprano', 'harmony', 'alto', 'flute'].map(key => ({ key, name: who[key], abc: tune(s, key) })).filter(p => p.abc);
  if (parts.length < 2) return '';
  const id = 'mx' + (++n);
  mixers.push({ id, parts });
  return `<div class="player-row mixer"><span class="lbl">Play the parts <small>(midi)</small></span>
    <span class="hint">Tap a part to turn it on or off. On the sheet music, tap a note to hear it and start from there. On a keyboard, ← and → step through the notes and the space bar plays and stops.</span>
    <div class="mix" role="group" aria-label="Parts to hear">${parts.map(p => `<button type="button" class="mixbtn" data-key="${p.key}" aria-pressed="true">${p.name}</button>`).join('')}</div>
    <div class="mxctl">
      <button type="button" class="mxbtn mxplay" aria-label="Play">${ICON.play}</button>
      <button type="button" class="mxbtn" data-act="back" aria-label="Back to the start">${ICON.back}</button>
      <div class="mxbar" role="slider" aria-label="Position" tabindex="0"><div class="mxfill"></div></div>
      <span class="mxtime">0:00</span>
      <label class="mxopt"><input type="checkbox" class="mxloop"> Loop</label>
      <label class="mxopt">Speed <select class="mxspeed"><option value="1">100%</option><option value="0.85">85%</option><option value="0.7">70%</option><option value="0.5">50%</option></select></label>
    </div>
    <p class="mxmsg" aria-live="polite"></p>
    <div id="${id}" hidden>${parts.map(p => `<div id="${id}-${p.key}"></div>`).join('')}</div></div>`;
}
function staff(abc, label, opts = {}) {
  const id = 'st' + (++n);
  tunes.push({ id, abc, opts });
  return `${label ? `<p class="staff-label">${label}</p>` : ''}<div class="staff-wrap"><div class="staff" id="${id}"></div></div>`;
}
function player(abc, label, opts = {}) {
  const id = 'pl' + (++n);
  tunes.push({ id, abc, opts: { ...opts, hidden: true } });
  return `<div class="player-row"><span class="lbl">${esc(label)} <small>(midi)</small></span><div id="${id}-ctl"></div><div id="${id}" hidden></div></div>`;
}

function part(s) {
  const own = s.own?.[PLAYER];   // songs that say outright who sings which line
  if (own && tune(s, own[0])) return staff(tune(s, own[0]), own[1]) + chordSheet(s);
  const verseCount = s.sections.filter(x => x.part === 'A').length;
  if (PLAYER === 'nathan') return (s.harmonyBy === 'nathan' ? staff(tune(s, 'harmony'), 'Your harmony') : '') + chordSheet(s);
  if (PLAYER === 'gal') {
    if (s.lead === 'gal') return staff(tune(s), 'You sing the lead') + chordSheet(s);
    const harm = s.harmony && s.harmonyBy !== 'nathan' ? s.harmony.map(h => staff(tune(s, h.part), `${esc(h.name)}`)).join('') : '';
    const lead = s.harmony?.length > 1 ? '<p class="staff-label">Harmony lines. Pick the one that sits best for you.</p>' : '';
    return (harm ? lead + harm : '') + chordSheet(s);
  }
  if (PLAYER === 'kathrin') {
    const own = tune(s, 'flute'), up = !own && !!MELODIES[s.slug]?.fluteOctaveUp;
    const label = own ? 'Your flute part' : up ? 'Melody <small>(written an octave up so it sits in the flute’s range)</small>' : 'Melody';
    return formLine(s) + staff(noWords(own || tune(s)), label, { flute: true, up });
  }
  if (PLAYER === 'ronja') return (tune(s, 'alto') ? staff(tune(s, 'alto'), 'Your alto part') : '') + chordSheet(s);
  if (PLAYER === 'andre') {
    return formLine(s) + staff(tune(s), 'Melody, chords and words') + versesText(s, s.versesBelow ? 0 : 1);
  }
  return chordSheet(s);
}

function practice(s) {
  const fl = PLAYER === 'kathrin' && tune(s, 'flute');
  const up = PLAYER === 'kathrin' && !fl && !!MELODIES[s.slug]?.fluteOctaveUp;
  const own = PLAYER === 'kathrin' ? noWords(fl || tune(s)) : tune(s);
  let h = `<div class="practice${s.recording ? ' rec-only' : ''}">`;
  /* songs with Nathan's own recording don't need a played-back melody: the recording and the sheet music are enough */
  const mx = s.recording ? '' : mixer(s);
  if (mx) h += mx;
  else if (!s.recording) h += player(own, fl ? 'Play your flute part' : 'Play the melody', { flute: PLAYER === 'kathrin', up });
  if (s.recording) h += `<div class="player-row"><span class="lbl">Nathan’s recording</span><audio controls preload="none" src="${esc(s.recording)}"></audio></div>`;
  if (s.chantbook) h += `<a class="cb-link" href="${esc(s.chantbook)}" target="_blank" rel="noopener">Open it in the Chantbook ↗</a>`;
  const links = s.listen.map(l => ['▶ Listen: ' + l.label, l.href]);
  if (links.length) h += `<div class="links">${links.map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join('')}</div>`;
  return h + '</div>';
}

document.getElementById('setlist').innerHTML = SONGS.map((s, i) => `<a href="#${s.slug}"><i>${i + 1}</i>${esc(s.title)}</a>`).join('');
document.getElementById('songs').innerHTML = SONGS.map((s, i) => `
  <section class="song" id="${s.slug}">
    <div class="print-brand print-only"><img src="../songbook/assets/scc-logo.jpg" alt=""><div>Secret Songbook · xmas edition · ${esc(WHO)}</div></div>
    <div class="song-head"><span class="num">${i + 1}</span><h2>${esc(s.title)}</h2>
      <p class="meta">${esc(s.key)} · ${esc(s.time)} · ${s.time === '6/8' ? Math.round(s.tempo / 1.5) + ' bpm, felt in two' : s.tempo + ' bpm'}${s.score ? `<span class="meta-dl"> · <a class="score-dl" href="${esc(s.score)}" download="${esc(s.scoreName || s.title)}.mscz">MuseScore file ↓</a></span>` : ''}</p></div>
    ${s.note ? `<p class="note">${esc(s.note)}</p>` : ''}
    ${(() => { const pr = practice(s), pt = part(s);
      /* a short chord sheet sits beside the recording instead of under it */
      return s.recording && !pt.includes('staff') ? `<div class="side-by-side">${pr}<div class="part">${pt}</div></div>` : `${pr}<div class="part">${pt}</div>`; })()}
    <p class="credit">${esc(s.credit)}${s.score ? ` <a class="score-dl" href="${esc(s.score)}" download="${esc(s.scoreName || s.title)}.mscz">MuseScore file ↓</a>` : ''}</p>
    <p class="print-foot print-only">Secret Chord Collective · song ${i + 1} of ${SONGS.length} · just for this evening’s players</p>
  </section>`).join('');

const staves = [];
let activeStaff = null;
/* draw the music; players load their sounds only when someone presses play */
const PROGRAM = { flute: 73, piano: 0 };
for (const t of tunes) {
  const el = document.getElementById(t.id);
  /* phones get two bars a line at full size; wider screens and print keep the four-bar lines */
  const w = (el.closest('.part, .practice') || el).clientWidth, narrow = w && w < 620 && !t.opts.hidden && !matchMedia('print').matches;
  const abc = t.opts.flute ? t.abc.replace(/\nK:/, '\n%%MIDI program 73\nK:') : t.abc;
  const opts = { add_classes: true, paddingtop: 6, paddingbottom: 6, paddingleft: 6, paddingright: 6,
    format: { gchordfont: 'Atkinson Hyperlegible 13 bold', vocalfont: 'Atkinson Hyperlegible 13', annotationfont: 'Atkinson Hyperlegible 12' } };
  if (t.opts.up) opts.visualTranspose = 12;
  if (narrow) Object.assign(opts, { scale: 0.82, staffwidth: Math.round((w - 84) / 0.82), wrap: { minSpacing: 1.8, maxSpacing: 2.7, preferredMeasuresPerLine: 2 } });
  else opts.responsive = 'resize';
  /* tap a note on the sheet to hear it */
  let vis;
  let st = null;
  opts.selectionColor = '#000000';
  if (!t.opts.hidden) opts.clickListener = (el, tn, cls, an, drag, ev) => pickNote(st, el, ev);
  vis = ABCJS.renderAbc(t.id, abc, opts)[0];
  if (!t.opts.hidden) {
    try { vis.setUpAudio({ chordsOff: true, midiTranspose: t.opts.up ? 12 : 0 }); } catch (e) {}
    st = addStaff(el, vis);
    continue;
  }
  const ctl = document.getElementById(t.id + '-ctl');
  if (ABCJS.synth.supportsAudio()) {
    const sc = new ABCJS.synth.SynthController();
    sc.load(ctl, null, { displayLoop: true, displayRestart: true, displayPlay: true, displayProgress: true, displayWarp: true });
    sc.setTune(vis, false, { program: t.opts.flute ? PROGRAM.flute : PROGRAM.piano, chordsOff: true, midiTranspose: t.opts.up ? 12 : 0 }).catch(() => {});
  } else ctl.textContent = 'This browser can’t play the melody.';
}

/* Interactive sheet music. Tap a note to hear it and put the cursor there. The right and left arrow keys
   step to the next and previous note, and the space bar plays and stops from the cursor, in time.
   While the music plays, each note lights up as it sounds. */
function addStaff(el, vis) {
  let all = [];
  try { all = new ABCJS.TimingCallbacks(vis, {}).noteTimings.filter(e => e.type === 'event' && e.elements && e.elements.length); } catch (e) {}
  const st = { el, vis, all, notes: all.filter(e => e.midiPitches && e.midiPitches.length), cur: -1, lit: [], section: el.closest('.song') };
  staves.push(st);
  return st;
}
function light(st, ev) {
  st.lit.forEach(x => x.classList.remove('abcjs-highlight'));
  st.lit = ev ? ev.elements.flat() : [];
  st.lit.forEach(x => x.classList.add('abcjs-highlight'));
}
function playPitches(ev, st) {
  if (!ev || !ev.midiPitches || !ev.midiPitches.length || !ABCJS.synth.supportsAudio()) return;
  const ac = unlockAudio();
  ABCJS.synth.registerAudioContext(ac);
  (ac.state === 'suspended' ? ac.resume() : Promise.resolve())
    .then(() => ABCJS.synth.playEvent(ev.midiPitches, ev.midiGraceNotePitches, st.vis.millisecondsPerMeasure()))
    .catch(() => {});
}
function selectNote(st, i, sound = true) {
  if (!st || !st.notes.length) return;
  i = Math.max(0, Math.min(st.notes.length - 1, i));
  st.cur = i; activeStaff = st;
  const ev = st.notes[i], mx = st.section.mx;
  light(st, ev);
  if (mx) mx.seekMs(ev.milliseconds);
  if (sound && !(mx && mx.playing())) playPitches(ev, st);
}
function pickNote(st, el, ev) {
  if (!st || !el) return;
  const i = st.notes.findIndex(n => n.startChar === el.startChar);
  if (i >= 0) selectNote(st, i);
}
/* called while the music plays: light the note sounding at time ms on every staff of the song */
function follow(section, ms) {
  for (const st of staves) {
    if (st.section !== section) continue;
    let k = -1;
    for (let i = 0; i < st.all.length && st.all[i].milliseconds <= ms + 15; i++) k = i;
    const ev = st.all[k];
    if (ev && st.lit[0] !== ev.elements.flat()[0]) light(st, ev);
    const n = st.notes.findIndex(x => x === ev);
    if (n >= 0) st.cur = n;
  }
}
function unfollow(section) { staves.forEach(st => st.section === section && light(st, st.notes[st.cur])); }
/* songs without a parts player (There Is Love) still play the written line from the cursor */
function stepper(st) {
  let timer = 0, on = false, t0 = 0, from = 0;
  const api = {
    playing: () => on,
    seekMs: ms => { from = ms; },
    toggle() {
      if (on) { on = false; clearTimeout(timer); return; }
      on = true; from = st.notes[Math.max(st.cur, 0)]?.milliseconds || 0; t0 = performance.now() - from;
      const tick = () => {
        if (!on) return;
        const now = performance.now() - t0;
        const i = st.notes.findIndex(x => x.milliseconds >= now - 30);
        if (i < 0) { on = false; st.cur = 0; return; }
        st.cur = i; light(st, st.notes[i]); playPitches(st.notes[i], st);
        const next = st.notes[i + 1];
        if (!next) { timer = setTimeout(() => { on = false; }, 600); return; }
        timer = setTimeout(tick, Math.max(0, next.milliseconds - (performance.now() - t0)));
      };
      tick();
    },
  };
  return api;
}
function sectionInView() {
  let best = null, bd = Infinity;
  document.querySelectorAll('.song').forEach(s => { const r = s.getBoundingClientRect(); const d = r.top <= innerHeight / 3 && r.bottom > innerHeight / 3 ? 0 : Math.abs(r.top); if (d < bd) { bd = d; best = s; } });
  return best;
}
document.addEventListener('keydown', e => {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  const tag = e.target.tagName;
  if (/INPUT|SELECT|TEXTAREA/.test(tag)) return;
  const section = (activeStaff && activeStaff.section.getBoundingClientRect().bottom > 0 && activeStaff.section.getBoundingClientRect().top < innerHeight) ? activeStaff.section : sectionInView();
  if (!section) return;
  const st = activeStaff && activeStaff.section === section ? activeStaff : staves.find(s => s.section === section);
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    if (!st) return;
    e.preventDefault();
    selectNote(st, st.cur < 0 ? 0 : st.cur + (e.key === 'ArrowRight' ? 1 : -1));
  } else if (e.key === ' ' || e.code === 'Space') {
    if (tag === 'BUTTON' || tag === 'A') return;   // a focused button or link already handles the space bar
    e.preventDefault();
    if (!section.mx && st) section.mx = stepper(st);
    if (section.mx) { if (st) activeStaff = st; section.mx.toggle(); }
  }
});

/* The parts player: every part is rendered to its own audio track, and the part buttons only change that
   track's volume, so muting or unmuting never stops the music. */
let AC = null;
const audioCtx = () => AC || (AC = new (window.AudioContext || window.webkitAudioContext)());
/* iPhones only allow sound that starts right inside a tap, and they mute web audio when the ring/silent
   switch is on. So on every tap that should make sound: tell Safari this is music (plays through the silent
   switch, Safari 17 and newer), wake the audio, and play a moment of silence before anything slow happens. */
function unlockAudio() {
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
  const ctx = audioCtx();
  try {
    if (ctx.state !== 'running') ctx.resume();
    const b = ctx.createBuffer(1, 1, 22050), s = ctx.createBufferSource();
    s.buffer = b; s.connect(ctx.destination); s.start(0);
  } catch (e) {}
  return ctx;
}
const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
for (const m of mixers) {
  const row = document.getElementById(m.id).closest('.mixer');
  const q = sel => row.querySelector(sel);
  const msg = t => { q('.mxmsg').textContent = t || ''; };
  if (!ABCJS.synth.supportsAudio()) { q('.mxctl').hidden = true; msg(/iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) ? 'This iPhone isn’t letting the page play sound. That usually means Lockdown Mode is on. To fix it for this page only: tap the page menu at the bottom (or aA at the top), choose Website Settings, and turn Lockdown Mode off for this site. Then reload.' : 'This browser can’t play the parts.'); continue; }
  const vis = {};
  for (const p of m.parts) vis[p.key] = ABCJS.renderAbc(`${m.id}-${p.key}`, noWords(p.abc).replace(/\nK:/, `\n%%MIDI program ${SOUND[p.key] ?? 0}\nK:`))[0];
  const on = k => q(`.mixbtn[data-key="${k}"]`).getAttribute('aria-pressed') === 'true';
  let rate = 1, buffers = null, length = 0, gains = {}, sources = [], playing = false, offset = 0, startedAt = 0, raf = 0, loading = null;

  async function prepare() {
    if (buffers) return;
    if (loading) return loading;
    msg('Loading the sounds…');
    loading = (async () => {
      const ctx = audioCtx(), out = {};
      let len = 0;
      for (const p of m.parts) {
        const s = new ABCJS.synth.CreateSynth();
        await s.init({ visualObj: vis[p.key], audioContext: ctx, millisecondsPerMeasure: vis[p.key].millisecondsPerMeasure() / rate,
          options: { program: SOUND[p.key] ?? 0, chordsOff: true } });
        await s.prime();
        out[p.key] = s.getAudioBuffer();
        len = Math.max(len, s.duration - (s.fadeLength || 0) / 1000);
        if (!gains[p.key]) { gains[p.key] = ctx.createGain(); gains[p.key].connect(ctx.destination); }
        gains[p.key].gain.value = on(p.key) ? 1 : 0;
      }
      buffers = out; length = len; loading = null; msg('');
    })();
    return loading;
  }
  const pos = () => {
    if (!playing) return offset;
    const t = audioCtx().currentTime - startedAt;
    return q('.mxloop').checked ? t % length : Math.min(t, length);
  };
  const section = row.closest('.song');
  function draw() {
    const p = pos();
    if (playing) follow(section, p * 1000 * rate);
    q('.mxfill').style.width = (length ? 100 * p / length : 0) + '%';
    q('.mxtime').textContent = fmt(p);
    if (playing && !q('.mxloop').checked && p >= length - 0.01) { stop(); offset = 0; draw(); return; }
    if (playing) raf = requestAnimationFrame(draw);
  }
  function start() {
    const ctx = audioCtx();
    if (ctx.state === 'suspended') ctx.resume();
    const loop = q('.mxloop').checked;
    sources = m.parts.map(p => {
      const src = ctx.createBufferSource();
      src.buffer = buffers[p.key]; src.loop = loop; src.loopStart = 0; src.loopEnd = length;
      src.connect(gains[p.key]); src.start(0, Math.min(offset, length - 0.01));
      return src;
    });
    startedAt = ctx.currentTime - offset; playing = true;
    q('.mxplay').innerHTML = ICON.pause; q('.mxplay').setAttribute('aria-label', 'Pause');
    cancelAnimationFrame(raf); draw();
  }
  function stop() {
    if (playing) { offset = pos(); sources.forEach(s => { try { s.stop(); } catch (e) {} }); }
    sources = []; playing = false; cancelAnimationFrame(raf);
    q('.mxplay').innerHTML = ICON.play; q('.mxplay').setAttribute('aria-label', 'Play');
  }
  /* other players on the page stop when this one starts */
  row.addEventListener('mx-stop', stop);
  q('.mxplay').addEventListener('click', toggle);
  async function toggle() {
    if (playing) { stop(); draw(); unfollow(section); return; }
    unlockAudio();
    document.querySelectorAll('.mixer').forEach(r => r !== row && r.dispatchEvent(new Event('mx-stop')));
    try { await prepare(); start(); } catch (e) { msg('The sounds didn’t load. Check your connection and try again.'); }
  }
  section.mx = {
    playing: () => playing,
    toggle,
    seekMs(ms) { const was = playing; if (was) stop(); offset = Math.max(0, ms / 1000 / rate); if (length) offset = Math.min(offset, length - 0.01); if (was) start(); draw(); },
  };
  q('[data-act="back"]').addEventListener('click', () => { const was = playing; stop(); offset = 0; if (was) start(); draw(); });
  const seek = x => {
    if (!length) return;
    const r = q('.mxbar').getBoundingClientRect(), was = playing;
    stop(); offset = Math.max(0, Math.min(1, (x - r.left) / r.width)) * length; if (was) start(); draw();
  };
  q('.mxbar').addEventListener('click', e => seek(e.clientX));
  q('.mxloop').addEventListener('change', () => { if (playing) { stop(); start(); } });
  q('.mxspeed').addEventListener('change', async e => {
    const was = playing, frac = length ? pos() / length : 0;
    stop(); rate = +e.target.value; buffers = null;
    await prepare(); offset = frac * length; draw(); if (was) start();
  });
  /* the part buttons: mute and unmute without stopping */
  row.querySelectorAll('.mixbtn[data-key]').forEach(b => b.addEventListener('click', () => {
    const now = b.getAttribute('aria-pressed') === 'true';
    if (now && row.querySelectorAll('.mixbtn[data-key][aria-pressed="true"]').length === 1) return;   // keep one part on
    b.setAttribute('aria-pressed', now ? 'false' : 'true');
    const g = gains[b.dataset.key];
    if (g) g.gain.setTargetAtTime(now ? 0 : 1, audioCtx().currentTime, 0.03);
  }));
}
}
