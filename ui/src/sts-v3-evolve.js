// STS-808 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// EVOLVE on the STS-808 / STS-909 faces: after GENERATE or MUTATE the face works out three more stages of the
// groove (V3GEN.evolve: one percussion more, the other hats, a breath) and sends them to the plugin; the plugin plays the
// next stage every 8 / 16 / 32 bars from the host's bar position, with this window closed too. A pattern changed by hand
// (a step, undo, a saved pattern) stops it: the plugin drops the stages, so EVOLVE never paints over what was written.
var EVOLVE_BARS = [0, 8, 16, 32];
if (typeof gen.evolve !== 'number') gen.evolve = 0;
var evoOwned = false, evoInGen = false;
function evoLabel() { return gen.evolve ? 'EVERY ' + gen.evolve + ' BARS' : 'OFF'; }
function evoFlat(bars) {
  var rows = typeof NR !== 'undefined' ? NR : NV, v = [];
  for (var b = 0; b < NB; b++) { var bar = bars[b % bars.length]; for (var k = 0; k < rows; k++) for (var i = 0; i < NS; i++) v.push(bar[k] ? (bar[k][i] | 0) : 0); }
  return v;
}
function evoSend() {
  if (!hostPatReady) return;
  if (!gen.evolve || !evoOwned || !gen.parts || !V3GEN.evolve) { STS_BRIDGE.sendJson({ t: 'evolve', bars: gen.evolve }); return; }
  var o = { style: gen.style, density: gen.density, fills: gen.fills, bars: nBars(), seed: gen.seed, parts: gen.parts }, st = [];
  for (var k = 1; k <= 3; k++) st.push(evoFlat(V3GEN.evolve(o, k).bars));
  STS_BRIDGE.sendJson({ t: 'evolve', bars: gen.evolve, stages: st });
}
(function () {
  var gNow = generateNow, mNow = mutateNow, changed = patternChanged;
  generateNow = function () { evoInGen = true; try { gNow(); } finally { evoInGen = false; } evoOwned = true; evoSend(); };
  mutateNow = function () { evoInGen = true; try { mNow(); } finally { evoInGen = false; } evoOwned = true; evoSend(); };
  patternChanged = function () { changed(); if (!evoInGen && evoOwned) { evoOwned = false; evoSend(); } };
})();
/** the EVOLVE selector (‹ OFF · EVERY 8 / 16 / 32 BARS ›): true when the click was its own */
function evoClick(r) {
  if (r.key !== 'q:evolve') return false;
  var i = EVOLVE_BARS.indexOf(gen.evolve); i = (i + (r.d || 1) + EVOLVE_BARS.length) % EVOLVE_BARS.length; gen.evolve = EVOLVE_BARS[i];
  evoSend(); showOverlay('EVOLVE', gen.evolve ? (evoOwned ? 'a new stage every ' + gen.evolve + ' bars' : 'press GENERATE: it evolves a generated groove') : 'off'); dirty = true;
  return true;
}
