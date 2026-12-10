/* Secret Songbook (xmas edition): builds one player's book from songs.js.
   Each player sees their own part; everyone can play the melody and download it as MIDI. */
{
const PLAYER = document.body.dataset.player;
const WHO = [document.querySelector('h1')?.textContent, document.querySelector('.inst')?.textContent].filter(Boolean).join(', ').trim();
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const chordName = c => c.replace(/^([A-G])b/, '$1♭').replace(/^([A-G])#/, '$1♯');

/* German verses for Hört der Engel, if they've been filled in (hoert-der-engel-de.js) */
const DE = (window.DE_VERSES || []).filter(v => v && v.length);
if (DE.length) {
  const s = SONGS.find(x => x.slug === 'hoert-der-engel'), gloria = s.sections.find(x => x.part === 'B');
  s.sections = DE.flatMap((lines, i) => [{ caption: 'Strophe ' + (i + 1), part: 'A', lines }, { caption: 'Gloria', part: 'B', lines: gloria.lines }]);
  s.credit = 'Tune: “Gloria,” France, 18th century. German words: Otto Abel (1954), used with permission for this evening’s players only.';
}

/* one line of words with chords: "[F]There is [Bb]love" */
function chordLine(line) {
  const parts = line.split(/\[([^\]]+)\]/);
  let out = parts[0] ? `<span class="seg"><span class="c"></span><span>${words(parts[0])}</span></span>` : '';
  for (let i = 1; i < parts.length; i += 2) out += `<span class="seg"><span class="c">${esc(chordName(parts[i]))}</span><span>${words(parts[i + 1] || ' ')}</span></span>`;
  return `<p class="ln">${out}</p>`;
}
const words = t => esc(t).replace(/_{3,}/g, '<span class="hold"></span>') || ' ';

function chordSheet(s) {
  return '<div class="sheet">' + s.sections.map(sec => `<div class="sec"><span class="chip ${sec.part === 'B' ? 'b' : ''}">${esc(sec.caption)}</span>${sec.lines.map(chordLine).join('')}</div>`).join('') + '</div>';
}
/* the verses as plain words (for players reading music) */
const plain = l => l.replace(/\[[^\]]+\]/g, '').replace(/_{3,}/g, '').replace(/\s+/g, ' ').trim();
function versesText(s, fromVerse) {
  const vs = s.sections.filter(x => x.part === 'A').slice(fromVerse);
  if (!vs.length) return '';
  return `<div class="verses">${vs.map(v => `<div><b>${esc(v.caption)}</b><p>${v.lines.map(l => esc(plain(l))).join('<br>')}</p></div>`).join('')}</div>`;
}
const formLine = s => `<p class="form"><b>Order:</b> ${s.sections.map(x => esc(x.caption)).join(' · ')}</p>`;

/* sheet music + a player for it */
let n = 0;
const tunes = [];
const tune = (s, part = 'melody') => (window.MELODIES?.[s.slug]?.[part] || '').trim();
const noWords = abc => abc.split('\n').filter(l => !/^w:/.test(l)).join('\n');
/* several parts of one song as one tune, each on its own voice and sound */
const SOUND = { melody: 0, harmony: 0, flute: 73 };   // both voices on piano, flute on flute
function combine(parts) {
  const split = t => { const L = noWords(t).split('\n'), k = L.findIndex(l => /^K:/.test(l)); return [L.slice(0, k + 1), L.slice(k + 1).filter(Boolean)]; };
  const [head] = split(parts[0].abc);
  const hd = head.filter(l => !/^K:/.test(l)), key = head.find(l => /^K:/.test(l));
  const out = [...hd, `%%score (${parts.map((_, i) => i + 1).join(' ')})`, ...parts.map((p, i) => `V:${i + 1} name=${p.name}`), key];
  parts.forEach((p, i) => out.push(`V:${i + 1}`, `%%MIDI program ${SOUND[p.key] ?? 0}`, ...split(p.abc)[1]));
  return out.join('\n');
}
const mixers = [];
function mixer(s) {
  const parts = [['melody', 'Melody'], ['harmony', 'Harmony'], ['flute', 'Flute']].map(([key, name]) => ({ key, name, abc: tune(s, key) })).filter(p => p.abc);
  if (parts.length < 2) return '';
  const id = 'mx' + (++n);
  mixers.push({ id, parts });
  return `<div class="player-row mixer"><span class="lbl">Play the parts <small>(midi)</small></span>
    <span class="hint">Tap a part to turn it on or off.</span>
    <div class="mix" role="group" aria-label="Parts to hear">${parts.map(p => `<button type="button" class="mixbtn" data-key="${p.key}" aria-pressed="true">${p.name}</button>`).join('')}</div>
    <div id="${id}-ctl"></div><div id="${id}" hidden></div></div>`;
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
  const verseCount = s.sections.filter(x => x.part === 'A').length;
  if (PLAYER === 'nathan') return chordSheet(s);
  if (PLAYER === 'gal') {
    const harm = s.harmony ? s.harmony.map(h => staff(tune(s, h.part), `${esc(h.name)}`)).join('') : '';
    const lead = s.harmony?.length > 1 ? '<p class="staff-label">Harmony lines. Pick the one that sits best for you.</p>' : '';
    return (harm ? lead + harm : '') + chordSheet(s);
  }
  if (PLAYER === 'kathrin') {
    const own = tune(s, 'flute'), up = !own && !!MELODIES[s.slug]?.fluteOctaveUp;
    const label = own ? 'Your flute part' : up ? 'Melody <small>(written an octave up so it sits in the flute’s range)</small>' : 'Melody';
    return formLine(s) + staff(noWords(own || tune(s)), label, { flute: true, up });
  }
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
  const links = s.listen.map(l => ['▶ Listen: ' + l.label, l.href]);
  if (links.length) h += `<div class="links">${links.map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join('')}</div>`;
  return h + '</div>';
}

document.getElementById('setlist').innerHTML = SONGS.map((s, i) => `<a href="#${s.slug}"><i>${i + 1}</i>${esc(s.title)}</a>`).join('');
document.getElementById('songs').innerHTML = SONGS.map((s, i) => `
  <section class="song" id="${s.slug}">
    <div class="print-brand print-only"><img src="../songbook/assets/scc-logo.jpg" alt=""><div>Secret Songbook · xmas edition · ${esc(WHO)}</div></div>
    <div class="song-head"><span class="num">${i + 1}</span><h2>${esc(s.title)}</h2>
      <p class="meta">${esc(s.key)} · ${esc(s.time)} · ${s.time === '6/8' ? Math.round(s.tempo / 1.5) + ' bpm, felt in two' : s.tempo + ' bpm'}</p></div>
    ${s.note ? `<p class="note">${esc(s.note)}</p>` : ''}
    ${practice(s)}
    <div class="part">${part(s)}</div>
    <p class="credit">${esc(s.credit)}</p>
    <p class="print-foot print-only">Secret Chord Collective · song ${i + 1} of ${SONGS.length} · just for this evening’s players</p>
  </section>`).join('');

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
  const vis = ABCJS.renderAbc(t.id, abc, opts)[0];
  if (!t.opts.hidden) continue;
  const ctl = document.getElementById(t.id + '-ctl');
  if (ABCJS.synth.supportsAudio()) {
    const sc = new ABCJS.synth.SynthController();
    sc.load(ctl, null, { displayLoop: true, displayRestart: true, displayPlay: true, displayProgress: true, displayWarp: true });
    sc.setTune(vis, false, { program: t.opts.flute ? PROGRAM.flute : PROGRAM.piano, chordsOff: true, midiTranspose: t.opts.up ? 12 : 0 }).catch(() => {});
  } else ctl.textContent = 'This browser can’t play the melody.';
}

for (const m of mixers) {
  const ctl = document.getElementById(m.id + '-ctl'), row = ctl.closest('.mixer');
  if (!ABCJS.synth.supportsAudio()) { ctl.textContent = 'This browser can’t play the parts.'; continue; }
  const sc = new ABCJS.synth.SynthController();
  sc.load(ctl, null, { displayLoop: true, displayRestart: true, displayPlay: true, displayProgress: true, displayWarp: true });
  const load = () => {
    const on = m.parts.filter(p => row.querySelector(`[data-key="${p.key}"]`).getAttribute('aria-pressed') === 'true');
    const vis = ABCJS.renderAbc(m.id, combine(on))[0];
    sc.setTune(vis, false, { chordsOff: true }).catch(() => {});
  };
  row.querySelectorAll('.mixbtn').forEach(b => b.addEventListener('click', () => {
    const on = b.getAttribute('aria-pressed') === 'true';
    if (on && row.querySelectorAll('.mixbtn[aria-pressed="true"]').length === 1) return;   // keep at least one part on
    b.setAttribute('aria-pressed', on ? 'false' : 'true');
    sc.pause?.(); load();
  }));
  load();
}
}
