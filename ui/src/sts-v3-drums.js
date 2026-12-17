// STS-808 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// The line's drum machines, v3 (STS-909, STS-808) — the pages on the line's kit (ui/src/sts-v3-kit.js), shared; each
// product's own part (colours, Quick Controls, the plugin messages) is ui/src/d8-v3pro.js:
//   KIT   — the voices as pads on the screen, lit by the engine's level as they strike (click one to choose it and
//           hear it, higher = harder); beside them the chosen voice's last hit from the engine's scope. The deck: every
//           voice's two main knobs
//   VOICE — the chosen voice's hit across the screen (its skin: the wave and its decay); all its knobs on the deck
//   SEQ   — the pattern as a grid of phosphor steps (TOTAL ACCENT and the eleven voices of the bar on screen), the voices
//           lighting as they strike, the playing step sweeping; click and paint the steps on the screen. The deck: the
//           transport, the bars, the groove, the pattern and the generator
//   MIX   — the eleven channels' levels now; the strips on the deck
//   FX    — the outputs, the glue's gain reduction and the sends; delay, reverb, drive, glue, lo-fi and the machine
// The region kinds are the device's (pad, tag, row, cell, barsel, fader, vstep). Names start d9 / v3.

/** a voice's sound knobs: the product's list (STS-909: KNOBS, the extended ones too), else TUNE and its named ones */
function d9Knobs(k) { if (typeof KNOBS !== 'undefined') return KNOBS[k]; var kn = KNOB_NAMES[k] || {}; return [['tu', 'Tune']].concat(['to', 'dc', 'sn'].filter(function (s) { return kn[s]; }).map(function (s) { return [s, kn[s]]; })); }
function d9KnobName(k, s) { var n = (KNOB_NAMES[k] || {})[s]; return String(n || (s === 'tu' ? 'Tune' : s)).toUpperCase(); }
/** the grid's rows: TOTAL ACCENT first when the machine has it (STS-909), then the voices */
var D9ROWS = (typeof TA !== 'undefined' && TA >= 0 ? [TA] : []).concat(KEYS.map(function (k, i) { return i; }));
/** the mark turns while a voice rings or the pattern runs */
function v3ProductPlaying() { for (var i = 0; i < NV; i++) if (padLit[i] > 0.02) return true; return vals.seqon > 0.5 && seqCur >= 0; }
function d9Word(i) { return String(VOICE_NAMES[i]).toUpperCase(); }
/** the chosen voice's last hit (the engine's scope since its strike), in a box on the screen */
function d9Hit(x, y, w, h) {
  var col = vc(sel), mid = y + h / 2;
  if (scValid) hitBars(x, w, mid, h / 2 - 4, col);
  else text('PLAY A PAD', x + w / 2, mid + 5, F3B, 13, V3C.amber, 0.5, 0.5, 1.6);
  if (scValid && (eng.scpos < D.SCOPE_LEN || scAge < 14)) dirty = true;
}
function d9Out(x, y, w) {
  [['L', eng.l], ['R', eng.r]].forEach(function (q, j) {
    var yy = y + j * 14, t = levelT(q[1]); text(q[0], x, yy + 7, F3B, 11, V3C.amber, 0.6, 0, 0);
    fillBox(x + 14, yy, w - 14, 7, 2, V3C.amber, 0.12); if (t > 0.005) { fillBox(x + 14, yy, (w - 14) * t, 7, 2, t > 0.94 ? V3C.red : V3C.amber, 1); dirty = true; }
  });
}
function d9Muted(i) { return voiceGain(KEYS[i]) === 0; }

// ---- KIT -------------------------------------------------------------------------------------------------------------------------
function d9KitScreen() {
  var x = V3X, y = V3Y, w = V3W, act = 0, i;
  for (i = 0; i < NV; i++) if (padLit[i] > 0.05) act++;
  v3ScreenHead(VOICE_NAMES[sel].toUpperCase(), 'VOICE ' + (sel + 1) + ' OF ' + NV + (vals.chkon > 0.5 ? ' · HAT CHOKE' : '') + ' · MIDI ' + spec.map.e[Math.round(vals.map)].toUpperCase());
  g.save(); if (g.set_alpha) g.set_alpha(Math.max(0, 1 - 1.3 * V3A.dim));
  // the pads: four by three, lit from inside by their voice as the engine plays it
  var rows = Math.ceil(NV / 4), gap = rows > 3 ? 6 : 8, px0 = x + 22, py0 = y + 52, pw = 128, ph = rows > 3 ? 42 : 58;
  for (i = 0; i < NV; i++) {
    var cx = px0 + (i % 4) * (pw + gap), cy = py0 + Math.floor(i / 4) * (ph + gap), col = vc(i), muted = d9Muted(i), hitv = muted ? 0 : padHit[i], lit = muted ? 0 : Math.pow(padLit[i], 1.2), gl = Math.max(hitv, lit), isSel = i === sel, id = 'pad:' + i, hv = v3hov(id);
    R.push({ id: id, kind: 'pad', i: i, x: cx, y: cy, w: pw, h: ph });
    fillBox(cx, cy, pw, ph, 3, col, 0.06 + 0.06 * hv);
    if (gl > 0.02) { glowOn(col, 4 + 10 * gl, 0.7); fillBox(cx, cy, pw, ph, 3, col, 0.15 + 0.7 * gl); glowOff(); dirty = true; }
    rr(cx + 0.5, cy + 0.5, pw - 1, ph - 1, 3); rgba(isSel ? V3C.white : col, isSel ? 1 : muted ? 0.2 : 0.5); g.set_line_width(isSel ? 2 : 1); g.stroke();
    var ink = gl > 0.5 ? BLACK : col;
    text(VOICE_TAGS[i], cx + 10, cy + (ph > 50 ? 20 : 17), F3B, ph > 50 ? 15 : 13, ink, muted ? 0.35 : 1, 0, 0.8);
    text(fit(d9Word(i), pw - 20, F3S, 11, 1), cx + 10, cy + ph - (ph > 50 ? 10 : 7), F3S, 11, ink, muted ? 0.35 : 0.8, 0, 1);
    if (vals[KEYS[i] + 'so'] > 0.5 || vals[KEYS[i] + 'mu'] > 0.5) text(vals[KEYS[i] + 'so'] > 0.5 ? 'SOLO' : 'MUTE', cx + pw - 10, cy + 20, F3B, 11, ink, 0.9, 1, 1);
  }
  // the chosen voice's hit, the outputs
  var hx0 = x + 580, hw = w - 602;
  text('LAST HIT', hx0, y + 66, F3B, 11, V3C.amber, 0.6, 0, 1.4); text(VOICE_TAGS[sel], hx0 + hw, y + 66, F3B, 13, vc(sel), 1, 1, 0.8);
  d9Hit(hx0, y + 76, hw, 120);
  d9Out(hx0, y + 208, hw);
  g.restore();
}
function d9KitDeck() {
  var T0 = V3TOP, EY = V3EY, cw = 1052 / NV, i;
  v3title(24, 1076, T0 + 12, 'KIT');
  for (i = 0; i < NV; i++) {
    var k = KEYS[i], cx = 24 + cw * (i + 0.5), ks = KIT_KNOBS[k], isSel = i === sel, lit = padLit[i];
    v3btn('tag:' + i, cx - cw / 2 + 4, T0 + 26, cw - 8, 30, VOICE_TAGS[i], isSel, { noLed: true, kind: 'tag' }); R[R.length - 1].i = i;
    if (lit > 0.03) { fillBox(cx - 12, T0 + 60, 24, 3, 1.5, V3C.arc, lit); dirty = true; }
    v3knob(k + ks[0], cx, T0 + 128, NV > 12 ? 17 : 20, d9KnobName(k, ks[0]), T0 + 172);
    v3knob(k + ks[1], cx, EY + 70, NV > 12 ? 15 : 17, d9KnobName(k, ks[1]), EY + 110);
  }
}

// ---- VOICE -------------------------------------------------------------------------------------------------------------------------
function d9VoiceScreen() {
  var x = V3X, y = V3Y, w = V3W, k = KEYS[sel];
  v3ScreenHead(VOICE_NAMES[sel].toUpperCase(), VOICE_TAGS[sel] + ' · LEVEL ' + fmt(k + 'lv', vals[k + 'lv']).toUpperCase() + ' · PAN ' + fmt(k + 'pn', vals[k + 'pn']).toUpperCase() + (vals[k + 'mu'] > 0.5 ? ' · MUTED' : '') + (vals[k + 'so'] > 0.5 ? ' · SOLO' : ''));
  g.save(); if (g.set_alpha) g.set_alpha(Math.max(0, 1 - 1.3 * V3A.dim));
  d9Hit(x + 22, y + 56, w - 44, 166);
  g.restore();
  // the voices: a key each at the screen's foot
  for (var i = 0; i < NV; i++) {
    var bx = x + 22 + i * ((w - 44) / NV), bw = (w - 44) / NV - 6, by = y + V3H - 30, id = 'pad:' + i, col = vc(i), s = i === sel, lit = padLit[i];
    R.push({ id: id, kind: 'pad', i: i, x: bx, y: by, w: bw, h: 22 });
    if (lit > 0.03) { fillBox(bx, by, bw, 22, 3, col, 0.15 + 0.6 * lit); dirty = true; }
    rr(bx + 0.5, by + 0.5, bw - 1, 21, 3); rgba(s ? V3C.white : col, s ? 1 : 0.35 + 0.4 * v3hov(id)); g.set_line_width(1); g.stroke();
    text(VOICE_TAGS[i], bx + bw / 2, by + 15, F3B, 11, s ? V3C.white : col, 1, 0.5, 0.8);
  }
}
function d9VoiceDeck() {
  var T0 = V3TOP, EY = V3EY, k = KEYS[sel], ks = d9Knobs(k);
  v3title(24, 1076, T0 + 12, 'SOUND', VOICE_NAMES[sel].toUpperCase());
  v3btn('v:prev', 24, T0 + 26, 34, 30, '', false, { noLed: true, kind: 'vstep', icon: function (c0, c1) { chev(c0, c1, -1); } }); R[R.length - 1].d = -1;
  v3btn('v:next', 64, T0 + 26, 34, 30, '', false, { noLed: true, kind: 'vstep', icon: function (c0, c1) { chev(c0, c1, 1); } }); R[R.length - 1].d = 1;
  var sw = (1076 - 140) / Math.max(1, ks.length);
  ks.forEach(function (q, j) { v3knob(k + q[0], 140 + sw * (j + 0.5), T0 + 120, 28, String(q[1]).toUpperCase(), T0 + 176); });
  v3title(24, 600, EY + 6, 'CHANNEL');
  [['dr', 'DRIVE'], ['lv', 'LEVEL'], ['pn', 'PAN'], ['sd', 'DELAY'], ['sr', 'REVERB']].forEach(function (q, j) { v3knob(k + q[0], 24 + 576 / 5 * (j + 0.5), EY + 84, 20, q[1], EY + 124); });
  v3title(640, 1076, EY + 6, 'VOICE');
  v3tog(k + 'mu', 640, EY + 24, 210, 32, 'MUTE'); v3tog(k + 'so', 866, EY + 24, 210, 32, 'SOLO');
  v3btn('v:init', 640, EY + 70, 210, 32, 'RESET', false, { noLed: true }); v3btn('v:play', 866, EY + 70, 210, 32, 'PLAY', false, { noLed: true });
}

// ---- SEQ ---------------------------------------------------------------------------------------------------------------------------
function d9CellX(i, gx, gw) { var cw = (gw - 3 * 10) / NS; return gx + i * cw + Math.floor(i / 4) * 10; }
function d9SeqScreen() {
  var x = V3X, y = V3Y, w = V3W, on = vals.seqon > 0.5, len = seqLen(), here = playBar === editBar, nb = nBars();
  v3ScreenHead(patName.toUpperCase(), (on ? (vals.seqsync > 0.5 ? 'HOST' : vals.bpm.toFixed(1) + ' BPM') : 'SEQUENCER OFF') + ' · BAR ' + (editBar + 1) + ' OF ' + nb + ' · ' + len + ' STEPS');
  g.save(); if (g.set_alpha) g.set_alpha(Math.max(0, 1 - 1.3 * V3A.dim));
  var gx = x + 72, gw = w - 94, gy = y + 50, rh = Math.min(15.6, 186 / D9ROWS.length), cw = (gw - 30) / NS;
  for (var q = 1; q < 4; q += 2) fillBox(d9CellX(q * 4, gx, gw) - 4, gy - 3, cw * 4 + 8, rh * D9ROWS.length + 8, 2, V3C.amber, 0.04);
  if (on && here && seqCur >= 0) { var px = d9CellX(seqCur, gx, gw); fillBox(px - 2, gy - 3, cw + 1, rh * D9ROWS.length + 8, 2, V3C.cyan, 0.1 + 0.15 * seqFlash[seqCur]); dirty = true; }
  for (var rw = 0; rw < D9ROWS.length; rw++) {
    var k = D9ROWS[rw], isTA = k === TA, ry = gy + rw * rh + (isTA || TA < 0 ? 0 : 3), col = isTA ? V3C.amber : vc(k), lit = isTA ? 0 : padLit[k], isV = !isTA && sel === k;
    if (!isTA) R.push({ id: 'row:' + k, kind: 'row', i: k, x: x + 14, y: ry, w: 52, h: rh });
    if (lit > 0.03) { glowOn(col, 6 * lit, 0.8); fillBox(x + 16, ry + 1, 48, rh - 2, 2, col, 0.2 + 0.6 * lit); glowOff(); dirty = true; }
    text(isTA ? 'ACCENT' : VOICE_TAGS[k], x + 22, ry + rh / 2 + 4, F3B, 11, isV ? V3C.white : col, isTA || isV || lit > 0.3 ? 1 : 0.7, 0, 1);
    for (var i = 0; i < NS; i++) {
      var cx = d9CellX(i, gx, gw), used = i < len, v = pat[editBar][k][i], fl = on && here && i === seqCur ? seqFlash[i] : 0, id = 'cell:' + k + ':' + i;
      if (used) R.push({ id: id, kind: 'cell', v: k, i: i, x: cx, y: ry, w: cw, h: rh });
      var x2 = cx + 2, y2 = ry + 2, w2 = cw - 4, h2 = rh - 4;
      if (v) {
        var a = (v === 2 ? 1 : 0.65) * (used ? 1 : 0.3);
        if (fl > 0.05 || v === 2) glowOn(col, v === 2 ? 4 + 6 * fl : 6 * fl, 0.8);
        fillBox(x2, y2, w2, h2, 2, col, a); glowOff();
        if (v >= 3) for (var j3 = 1; j3 <= (v === 3 ? 1 : v - 3); j3++) fillBox(x2 + w2 * j3 / (v === 3 ? 2 : v - 2) - 1, y2 + 1, 2, h2 - 2, 1, BLACK, 0.8);   // flam · the sub-steps
      } else fillBox(x2, y2, w2, h2, 2, col, (used ? (i % 4 === 0 ? 0.14 : 0.08) : 0.03) + 0.1 * v3hov(id));
    }
  }
  g.restore();
}
function d9SeqDeck() {
  var T0 = V3TOP, EY = V3EY, nb = nBars(), live = vals.seqsync > 0.5, TY = T0 + 26, LBY = TY - 7;
  // THE TRANSPORT, one line: SEQUENCER · CLOCK · TEMPO · LENGTH · BARS · BAR · FOLLOW · COPY · CLEAR
  [[24, 'SEQUENCER'], [196, 'CLOCK'], [352, 'TEMPO'], [468, 'LENGTH'], [576, 'BARS'], [732, 'BAR']].forEach(function (q) { text(q[1], q[0], LBY, F3B, 11, V3C.dim, 1, 0, 1.2); });
  v3seg('sw:seqon', 'seqon', 24, TY, 160, 32, ['OFF', 'ON'], 4);
  v3seg('sw:seqsync', 'seqsync', 196, TY, 144, 32, ['FREE', 'HOST'], 4);
  if (live) { var ht = window.STS_HOST_TEMPO; R.push({ id: 'host:tempo', kind: 'info', x: 352, y: TY, w: 104, h: 32 }); v3lcd(352, TY, 104, 32); text(ht > 0 ? ht.toFixed(1) : '—', 362, TY + 21.5, F3N, 15, V3C.amber, 0.75, 0, 0); text('HOST', 448, TY + 20.5, F3B, 11, V3C.amber, 0.5, 1, 1); }
  else v3field('f:bpm', 'bpm', 352, TY, 104, 32, vals.bpm.toFixed(1), 'BPM');
  v3field('f:seqlen', 'seqlen', 468, TY, 96, 32, '' + seqLen(), 'STEPS');
  v3seg('sw:bars', 'bars', 576, TY, 144, 32, ['1', '2', '4'], 4, { noLed: true });
  if (editBar >= nb) showBar(0);
  for (var b = 0; b < 4; b++) {
    var bx = 732 + b * 40;
    if (b >= nb) { fillBox(bx, TY, 34, 32, 3, V3C.btn, 0.35); continue; }
    v3btn('bar:' + b, bx, TY, 34, 32, '' + (b + 1), b === editBar, { noLed: true, kind: 'barsel' }); R[R.length - 1].n = b;
    if (vals.seqon > 0.5 && b === playBar) { v3circle(bx + 28, TY + 6, 2.4); rgba(hx('#2f9e63'), 1); g.fill(); dirty = true; }
  }
  v3btn('b:follow', 900, TY, 96, 32, 'FOLLOW', follow, {});
  v3btn('b:copy', 1002, TY, 34, 32, '', false, { noLed: true, icon: function (c0, c1) { rr(c0 - 5, c1 - 2, 7, 7, 1.5); g.stroke(); rr(c0 - 2, c1 - 5, 7, 7, 1.5); g.stroke(); } });
  v3btn('b:clear', 1042, TY, 34, 32, '', false, { noLed: true, icon: function (c0, c1) { g.new_path(); g.move_to(c0 - 4.5, c1 - 4.5); g.line_to(c0 + 4.5, c1 + 4.5); g.move_to(c0 + 4.5, c1 - 4.5); g.line_to(c0 - 4.5, c1 + 4.5); g.stroke(); } });
  // the groove
  v3title(24, 400, T0 + 96, 'GROOVE');
  [['swing', 'SWING'], ['accv', 'ACCENT'], ['flam', 'FLAM']].forEach(function (q, j) { v3knob(q[0], 24 + 376 / 3 * (j + 0.5), T0 + 158, 22, q[1], T0 + 200); });
  // THE PATTERN: ‹ · the display (a click lists the saved ones) · › · save
  var PY = T0 + 112, lx0 = 482, lw0 = 1076 - lx0 - 80, hn = v3hov('pt:name');
  v3title(440, 1076, T0 + 96, 'PATTERN');
  v3btn('pt:prev', 440, PY, 34, 32, '', false, { noLed: true, icon: function (c0, c1) { chev(c0, c1, -1); } });
  R.push({ id: 'pt:name', kind: 'button', x: lx0, y: PY, w: lw0, h: 32 }); v3lcd(lx0, PY, lw0, 32);
  if (hn > 0.01 || patBrowse) { rr(lx0 + 0.5, PY + 0.5, lw0 - 1, 31, 3); rgba(V3C.amber, 0.45 * Math.max(hn, patBrowse ? 1 : 0)); g.set_line_width(1); g.stroke(); }
  glowOn(V3C.amber, 2.8, 0.85); text(fit(patName.toUpperCase(), lw0 - 140, F3S, 16, 1.4), lx0 + 14, PY + 21.5, F3S, 16, V3C.amber, 1, 0, 1.4); glowOff();
  text(userPatterns.length ? (curPattern >= 0 ? (curPattern + 1) + '/' + userPatterns.length + ' SAVED' : userPatterns.length + ' SAVED') : 'NOT SAVED', lx0 + lw0 - 12, PY + 20.5, F3NM, 12, V3C.amber, 0.7, 1, 0);
  v3btn('pt:next', lx0 + lw0 + 6, PY, 34, 32, '', false, { noLed: true, icon: function (c0, c1) { chev(c0, c1, 1); } });
  v3btn('pt:save', lx0 + lw0 + 46, PY, 34, 32, '', false, { noLed: true, icon: function (c0, c1) { rr(c0 - 6, c1 - 6, 12, 12, 2); g.stroke(); g.new_path(); g.rectangle(c0 - 3, c1 - 6, 6, 4); g.fill(); g.new_path(); g.rectangle(c0 - 3, c1 + 1.5, 6, 3); g.fill(); } });
  // THE GENERATOR: the style, how dense, how many fills; GENERATE, MUTATE, DRAG MIDI
  var gx = 440, R1 = T0 + 160;
  text('STYLE', gx, R1 + 17.5, F3B, 11, V3C.dim, 1, 0, 1.2); v3gsel('q:style', gx + 52, R1, 180, 26, GEN_STYLES[gen.style]);
  if (typeof evoLabel === 'function') { text('EVOLVE', gx, R1 + 51.5, F3B, 11, V3C.dim, 1, 0, 1.2); v3gsel('q:evolve', gx + 52, R1 + 34, 180, 26, evoLabel()); }
  v3gslider('density', 'DENSITY', gx + 256, R1 - 3, 200); v3gslider('fills', 'FILLS', gx + 256, R1 + 22, 200);
  var cC = 912, gq = 'g:quick', hq = v3hov(gq), fl0 = genFlash, dq = v3press === gq ? 1 : 0; R.push({ id: gq, kind: 'button', x: cC, y: R1 - 4, w: 164, h: 28 });
  v3shadow(2, 1, 0.22); fillBox(cC, R1 - 4 + dq, 164, 28, 3, mix(V3C.amber, WHITE, 0.15 * hq + 0.3 * fl0), 1); v3noShadow();
  text('GENERATE', cC + 82, R1 + 14.5 + dq, F3B, 12, V3C.btnInkOn, 1, 0.5, 1.2); if (fl0 > 0.01) dirty = true;
  v3btn('g:mut', cC, R1 + 30, 164, 26, 'MUTATE', false, { noLed: true });
  // the steps, as the deck shows them small: every voice in the bar (a click on a row chooses the voice)
  v3title(24, 1076, EY + 6, 'VOICES', 'STEPS IN THE BAR');
  v3btn('midi', 24, EY + 22, 180, 30, 'DRAG MIDI', false, { noLed: true });
  var cw = (1076 - 224) / NV;
  for (var i = 0; i < NV; i++) {
    var cx = 224 + cw * i, n = 0, ac = 0; for (var s = 0; s < seqLen(); s++) { if (pat[editBar][i][s]) n++; if (pat[editBar][i][s] === 2) ac++; }
    v3btn('tag:' + i, cx + 4, EY + 22, cw - 8, 30, VOICE_TAGS[i], i === sel, { noLed: true, kind: 'tag' }); R[R.length - 1].i = i;
    text(n ? n + (NV > 12 ? '' : n > 1 ? ' STEPS' : ' STEP') : '—', cx + cw / 2, EY + 72, F3N, 13, n ? V3C.value : V3C.dim, 1, 0.5, 0);
  }
}

// ---- MIX ---------------------------------------------------------------------------------------------------------------------------
function d9MixScreen() {
  var x = V3X, y = V3Y, w = V3W, i;
  v3ScreenHead('MIX', (anySolo() ? 'SOLO ON · ' : '') + 'OUT ' + (levelT(Math.max(eng.l, eng.r)) > 0.01 ? db(Math.max(eng.l, eng.r)).toUpperCase() : '−∞ DB'));
  g.save(); if (g.set_alpha) g.set_alpha(Math.max(0, 1 - 1.3 * V3A.dim));
  var bx0 = x + 30, bw = (w - 140) / NV, top = y + 56, bot = y + 222;
  for (i = 0; i < NV; i++) {
    var cx = bx0 + bw * i, col = vc(i), t = levelT(eng.lvl[i]), muted = d9Muted(i), set = clamp01(vals[KEYS[i] + 'lv'] / 100);
    fillBox(cx + 8, top, bw - 16, bot - top, 2, col, 0.07);
    if (t > 0.005) { glowOn(col, 5, 0.7); fillBox(cx + 8, bot - (bot - top) * t, bw - 16, (bot - top) * t, 2, col, muted ? 0.3 : 0.95); glowOff(); dirty = true; }
    hline(cx + 4, cx + bw - 4, bot - (bot - top) * set, V3C.white, 0.5);
    text(VOICE_TAGS[i], cx + bw / 2, bot + 16, F3B, 11, col, muted ? 0.35 : 1, 0.5, 0.8);
  }
  var mx = x + w - 96;
  [eng.l, eng.r].forEach(function (v, j) { var t = levelT(v); fillBox(mx + j * 30, top, 20, bot - top, 2, V3C.amber, 0.08); if (t > 0.005) fillBox(mx + j * 30, bot - (bot - top) * t, 20, (bot - top) * t, 2, t > 0.94 ? V3C.red : V3C.amber, 1); text(j ? 'R' : 'L', mx + j * 30 + 10, bot + 16, F3B, 11, V3C.amber, 0.7, 0.5, 0); });
  g.restore();
}
function d9Fader(k, cx, y, h, i) {
  var id = 'fd:' + k, hot = Math.max(v3hov(id), drag && drag.id === id ? 1 : 0), p = spec[k], t = clamp01((shown[k] - p.min) / (p.max - p.min));
  R.push({ id: id, kind: 'fader', k: k, x: cx - 18, y: y - 10, w: 36, h: h + 20, fy: y, fh: h });
  fillBox(cx - 3, y, 6, h, 3, V3C.track, 1);
  var m = levelT(eng.lvl[i]); if (m > 0.01) { fillBox(cx - 3, y + h * (1 - m), 6, h * m, 3, V3C.arc, 0.9); dirty = true; }
  var ky = Math.round(y + h * (1 - t)); v3shadow(4, 2, 0.35); fillBox(cx - 13, ky - 7, 26, 14, 2, mix(V3C.cap, WHITE, 0.12 * hot), 1); v3noShadow(); hline(cx - 8, cx + 8, ky + 0.5, V3C.ptr, 0.9);
}
function d9MixDeck() {
  var T0 = V3TOP, cw = 1052 / NV;
  v3title(24, 1076, T0 + 12, 'CHANNELS');
  for (var i = 0; i < NV; i++) {
    var k = KEYS[i], cx = 24 + cw * (i + 0.5);
    v3btn('tag:' + i, cx - cw / 2 + 4, T0 + 26, cw - 8, 30, VOICE_TAGS[i], i === sel, { noLed: true, kind: 'tag' }); R[R.length - 1].i = i;
    v3knob(k + 'pn', cx, T0 + 100, 15, 'PAN', T0 + 134);
    d9Fader(k + 'lv', cx, T0 + 166, 190, i);
    text(fmt(k + 'lv', vals[k + 'lv']).replace(' dB', ''), cx, T0 + 378, F3N, 13, V3C.value, 1, 0.5, 0);
    v3tog(k + 'mu', cx - cw / 2 + 4, T0 + 392, (cw - 12) / 2, 28, 'M'); v3tog(k + 'so', cx + 2, T0 + 392, (cw - 12) / 2, 28, 'S');
  }
}

// ---- FX ----------------------------------------------------------------------------------------------------------------------------
function d9FxScreen() {
  var x = V3X, y = V3Y, w = V3W, i, gr = eng.gr > 0 && vals.cmpon > 0.5 ? 20 * Math.log(eng.gr) / Math.LN10 : 0;
  v3ScreenHead('MASTER', [vals.drvon > 0.5 ? 'DRIVE' : '', vals.cmpon > 0.5 ? 'GLUE' : '', vals.lofon > 0.5 ? 'LO-FI' : ''].filter(function (q) { return q; }).join(' · ') || 'BUS CLEAN');
  g.save(); if (g.set_alpha) g.set_alpha(Math.max(0, 1 - 1.3 * V3A.dim));
  // the sends: each voice's delay and reverb send (the knobs), the outputs, the glue's reduction now
  var sx = x + 30, sw = 560, top = y + 60, bot = y + 210, bw = sw / NV;
  text('SENDS', sx, top - 6, F3B, 11, V3C.amber, 0.6, 0, 1.4);
  for (i = 0; i < NV; i++) {
    var k = KEYS[i], cx = sx + bw * i, col = vc(i), d = vals[k + 'sd'] / 100, r = vals[k + 'sr'] / 100;
    fillBox(cx + 4, bot - (bot - top) * d, bw / 2 - 5, (bot - top) * d, 2, col, 0.9); fillBox(cx + bw / 2 + 1, bot - (bot - top) * r, bw / 2 - 5, (bot - top) * r, 2, col, 0.45);
    text(VOICE_TAGS[i], cx + bw / 2, bot + 16, F3B, 11, col, 1, 0.5, 0.6);
  }
  text('DELAY · REVERB', sx + sw, top - 6, F3B, 11, V3C.amberText, 1, 1, 1.2);
  var ox = x + 660;
  text('OUT', ox, top - 6, F3B, 11, V3C.amber, 0.6, 0, 1.4);
  [eng.l, eng.r].forEach(function (v, j) { var t = levelT(v); fillBox(ox + j * 34, top, 24, bot - top, 2, V3C.amber, 0.08); if (t > 0.005) { fillBox(ox + j * 34, bot - (bot - top) * t, 24, (bot - top) * t, 2, t > 0.94 ? V3C.red : V3C.amber, 1); dirty = true; } text(j ? 'R' : 'L', ox + j * 34 + 12, bot + 16, F3B, 11, V3C.amber, 0.7, 0.5, 0); });
  var gx = x + 780;
  text('GLUE', gx, top - 6, F3B, 11, V3C.amber, 0.6, 0, 1.4);
  fillBox(gx, top, 24, bot - top, 2, V3C.amber, 0.08); if (gr < -0.05) { var gt = clamp01(-gr / 12); fillBox(gx, top, 24, (bot - top) * gt, 2, V3C.cyan, 0.9); dirty = true; }
  if (V3A.headA > 0.01) v3big(vals.cmpon > 0.5 ? (gr >= 0 ? '+' : '−') + Math.abs(gr).toFixed(1) + ' dB' : 'OFF', x + w - 22, y + 110, 30, vals.cmpon > 0.5 ? V3C.cyan : V3C.amber, V3A.headA);
  g.restore();
}
function d9FxDeck() {
  var T0 = V3TOP, EY = V3EY;
  v3title(24, 400, T0 + 12, 'DELAY', 'SEND');
  v3stepper('st:dlydiv', 'dlydiv', 24, T0 + 26, 180, 30, spec.dlydiv.e, spec.dlydiv.e); v3tog('dlypp', 212, T0 + 26, 188, 30, 'PING-PONG');
  [['dlyfb', 'FEEDBACK'], ['dlyret', 'RETURN'], ['dlytone', 'TONE']].forEach(function (q, j) { v3knob(q[0], 24 + 376 / 3 * (j + 0.5), T0 + 128, 22, q[1], T0 + 172); });
  v3title(440, 700, T0 + 12, 'REVERB', 'SEND');
  [['revsize', 'SIZE'], ['revdamp', 'DAMP'], ['revret', 'RETURN']].forEach(function (q, j) { v3knob(q[0], 440 + 260 / 3 * (j + 0.5), T0 + 128, 20, q[1], T0 + 172); });
  v3title(740, 1076, T0 + 12, 'MACHINE');
  v3tog('chkon', 740, T0 + 26, 160, 30, 'HAT CHOKE'); v3seg('sw:map', 'map', 916, T0 + 26, 160, 30, ['MIDI PADS', 'MIDI GM'], 4, { noLed: true });
  var mk = [['vol', 'VOLUME', 24], ['vsens', 'VELOCITY', 18], ['age', 'AGE', 18]].concat(spec.mtune ? [['mtune', 'TUNE', 18]] : []);
  mk.forEach(function (q, j) { v3knob(q[0], 740 + 336 / mk.length * (j + 0.5), T0 + 128, q[2], q[1], T0 + 172); });
  [['DRIVE', 'drvon', [['drv', 'DRIVE'], ['drvtone', 'TONE']], 24, 320], ['GLUE', 'cmpon', [['cmp', 'AMOUNT'], ['cmprel', 'RELEASE']], 380, 320], ['LO-FI', 'lofon', [['lofbits', 'BITS'], ['lofrate', 'RATE']], 756, 320]].forEach(function (m) {
    var on = vals[m[1]] > 0.5; v3title(m[3], m[3] + m[4], EY + 6, m[0]); v3tog(m[1], m[3], EY + 20, 70, 30, 'ON');
    m[2].forEach(function (q, j) { v3knob(q[0], m[3] + 90 + (m[4] - 90) / 2 * (j + 0.5), EY + 90, 20, q[1], EY + 128, { dim: !on }); });
  });
}
