// STS-808 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// STS-808 plugin face, v3 — the 808's own part of the line's plugin layer (ui/src/sts-pro.js): its colours (signal
// orange on the screen, each voice group its own light), its Quick Controls, what the device writes into Max buffers
// sent to the plugin instead (the strikes, the pattern, the chosen voice), and its hooks. The pages are ui/src/sts-v3-drums.js.
// ui/build.mjs appends this file after the device's code (ui/src/device.js) and sts-pro.js.
var V3P = { name: '808', screen: '#ff5a48', deep: '#b0402f', light: '#ffd9c2', dim: '#c25a4a', led: '#ff4536', dimAcid: '#9c3f33', light2: '#ffd9c2' };
var V3GEN = D8Gen;
var V3PAGES = [['KIT', 0], ['VOICE', 1], ['SEQ', 4], ['MIX', 2], ['FX', 3]], PAGES = V3PAGES;
var GEN_STYLES = D8Gen.TITLES, GEN_SCALES = ['—'];   // the shared generator keys: the 808's styles
var steps = [], rec = { on: false }, NR = NV, TA = -1;   // no TOTAL ACCENT row on this machine                  // no melodic steps, no step recording on a drum machine
function recNotes() { }
function recNote() { }

// ---- what the device writes into Max buffers, sent to the plugin instead ------------------------------------------------------
var hostPatReady = false, patFromHost = false;
/** a strike: the plugin's brain plays it on the audio thread; the pad flashes here at once */
function strike(i, vel) { STS_BRIDGE.sendJson({ t: 'strike', i: i, v: vel }); noteFlash = 1; padHit[i] = 0.55 + 0.45 * vel; dirty = true; }
/** the pattern (bar × row × step: the 11 voices, then TOTAL ACCENT) to the plugin; not before the plugin's own arrived */
function writePattern() {
  if (!hostPatReady || patFromHost) return;
  var v = []; for (var b = 0; b < NB; b++) for (var k = 0; k < NR; k++) for (var i = 0; i < NS; i++) v.push(pat[b][k][i] | 0);
  STS_BRIDGE.sendJson({ t: 'pattern', v: v });
}
function savePhrase() { }        // the plugin's state chunk holds the pattern
function loadSavedPhrase() { }
/** the plugin's pattern arrived (the window opened, or a state was restored) */
function hostPattern(v) {
  if (!v || v.length !== NB * NR * NS) { hostPatReady = true; return; }
  var o = 0; for (var b = 0; b < NB; b++) for (var k = 0; k < NR; k++) for (var i = 0; i < NS; i++) pat[b][k][i] = v[o++] | 0;
  hostPatReady = true; dirty = true;
}
function selectVoice(i) { var was = sel; sel = i; STS_BRIDGE.sendJson({ t: 'sel', i: i }); if (was !== i) { scValid = false; scFull = false; } dirty = true; }
function setScopeWindow() { }    // the plugin's brain works out the scope's window
function doMutate() { mutateNow(); showOverlay('Mutated', 'Ctrl+Z undoes'); }
function midiB64() {
  var pn = patternNotes(), ht = window.STS_HOST_TEMPO, bpm = vals.seqsync > 0.5 && ht > 0 ? ht : vals.bpm;
  var b = writeSmf(pn.notes, { ppq: 96, bpm: bpm, beats: pn.beats }), s = '';
  for (var i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
  return btoa(s);
}

// ---- the Quick Controls ---------------------------------------------------------------------------------------------------------
var QC_DEFAULT = ['bddc', 'sdsn', 'chdc', 'swing', 'vol'], QC = QC_DEFAULT.slice();
var QC_NAMES = { swing: 'Swing', accv: 'Accent', flam: 'Flam', vol: 'Volume', vsens: 'Velocity', age: 'Age', drv: 'Drive', cmp: 'Glue', lofbits: 'Lo-fi bits', revret: 'Reverb return', dlyret: 'Delay return' };
var V3QCLAB = { swing: 'SWING', accv: 'ACCENT', flam: 'FLAM', vol: 'VOLUME', vsens: 'VELOCITY', age: 'AGE', drv: 'DRIVE', cmp: 'GLUE', lofbits: 'BITS', revret: 'REVERB', dlyret: 'DELAY' };
var QC_GROUPS = [['Kick · snare', []], ['Toms', []], ['Congas', []], ['Percussion', []], ['Metal', []], ['Machine', ['swing', 'accv', 'flam', 'vol', 'mtune', 'vsens', 'age', 'drv', 'cmp', 'lofbits', 'dlyret', 'revret']]];
QC_NAMES.mtune = 'Master tune'; V3QCLAB.mtune = 'TUNE';
KEYS.forEach(function (k, i) {
  var gi = i < 2 ? 0 : i < 5 ? 1 : i < 8 ? 2 : i < 13 ? 3 : 4;
  KIT_KNOBS[k].concat(['lv']).forEach(function (s) { var kk = k + s, nm = s === 'lv' ? 'level' : d9KnobName(k, s).toLowerCase(); QC_GROUPS[gi][1].push(kk); QC_NAMES[kk] = VOICE_NAMES[i] + ' ' + nm; V3QCLAB[kk] = VOICE_TAGS[i] + ' ' + (s === 'lv' ? 'LEVEL' : d9KnobName(k, s)); });
});
var QC_CHOICES = []; QC_GROUPS.forEach(function (gq) { QC_CHOICES = QC_CHOICES.concat(gq[1]); });
function infoOf(k) { return typeof infoFor === 'function' ? infoFor(k) : ''; }
function modNow(k) { return null; }
function vc(i) { return VCOL[i]; }

// ---- the 909's hooks into the line's plugin layer (ui/src/sts-pro.js) ---------------------------------------------------------
function productPage() { if (page === 0) v3Page(d9KitScreen, d9KitDeck); else if (page === 1) v3Page(d9VoiceScreen, d9VoiceDeck); else if (page === 4) v3Page(d9SeqScreen, d9SeqDeck); else if (page === 2) v3Page(d9MixScreen, d9MixDeck); else v3Page(d9FxScreen, d9FxDeck); }
function productPanelOpen() { return false; }
function productUiGet(o) { o.sel = sel; o.follow = follow; o.editBar = editBar; o.gen = { style: gen.style, density: gen.density, fills: gen.fills, evolve: gen.evolve || 0 }; }
function productUiSet(o) {
  if (typeof o.follow === 'boolean') follow = o.follow;
  if (typeof o.editBar === 'number') editBar = Math.max(0, Math.min(NB - 1, o.editBar | 0));
  if (typeof o.sel === 'number' && o.sel >= 0 && o.sel < NV) selectVoice(o.sel | 0);
  if (o.gen && typeof o.gen === 'object') ['style', 'density', 'fills', 'evolve'].forEach(function (k) { if (typeof o.gen[k] === 'number') gen[k] = o.gen[k]; });
  gen.style = Math.max(0, Math.min(D8Gen.TITLES.length - 1, gen.style | 0)); gen.density = clamp01(gen.density); gen.fills = clamp01(gen.fills);
}
function productClick(r, x, y, cmd, sh) {
  if (r.kind === 'gsel' && typeof evoClick === 'function' && evoClick(r)) return true;   // EVOLVE (sts-v3-evolve.js)
  if (r.kind === 'gsel') { gen.parts = null; return false; }   // a new style: the generator plans its parts again
  return false;
}
function productTip(id) {
  if (id.indexOf('bt:') === 0) return [{ 0: 'KIT', 1: 'VOICE', 2: 'MIX', 3: 'FX', 4: 'SEQ' }[+id.slice(3)], { 0: 'The eleven voices: play them on the screen; every voice’s two main knobs', 1: 'The chosen voice, all of it', 2: 'Levels, pans, mutes and solos', 3: 'The sends and the master bus; the machine', 4: 'The pattern: click the steps on the screen; the generator' }[+id.slice(3)]];
  if (id.indexOf('q:evolve') === 0) return ['EVOLVE', 'A generated groove grows by itself while it plays: every 8, 16 or 32 bars one layer changes (a percussion comes in, the hats change, it breathes) and it comes home. Editing the pattern stops it'];
  if (id.indexOf('pad:') === 0) return [VOICE_NAMES[+id.slice(4)], 'Click to choose it and hear it (higher on the pad = harder)'];
  if (id.indexOf('cell:') === 0) return ['Step', 'Click: on, accent, off. Shift+click: flam and the sub-steps. Drag across to paint'];
  if (id.indexOf('row:') === 0 || id.indexOf('tag:') === 0) return [VOICE_NAMES[+id.split(':')[1]], 'Click to choose it and hear it'];
  return undefined;
}
