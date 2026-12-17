// STS-808 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// The STS line's v3 SEQ page (first made for STS-W8): the pattern as a phosphor note roll on the screen (slides as cyan
// ramps, a status chip that says whether it runs or waits for the host), the steps on the deck in the v2 shapes (octave a
// tile, accent a wedge, slide a curve, gate a bar), the transport on one line, then the pattern bar, ARP and the
// generator. It uses the device's shared sequencer (steps, setStep, seqCur, rec, generateNow, arpOrder …) and the
// product's stepPitch / noteName. A product without some generator amount still draws (gen.* default to 0.5).
// ---- SEQ: the note roll on the screen, the step keys and the sequencer's modules on the deck ------------------------------------
// the step columns: the roll and the keys share them (the device's noteY / noteFromY read the lane; ui/src/d8-v3pro.js's colX / colAt the columns)
var V3SQX = 88, V3SQW = 55;
// what the product's sequencer has (STS-ACID: its step's slide is 'slide', its mode 'seqon' OFF / ON, no REC, ARP, saved
// patterns or step rate); the defaults are the family's shared sequencer
var V3SEQ = typeof V3SEQ !== 'undefined' ? V3SEQ : {};
var V3SK = V3SEQ.slide || 'glide', V3MK = V3SEQ.mode || 'seqmode', V3SY = V3SEQ.sync || 'sync', V3REC = V3SEQ.rec !== false, V3ARPON = V3SEQ.arp !== false, V3SAVED = V3SEQ.saved !== false;
function v3rateTxt() { return spec.srate ? V3RATE[Math.round(vals.srate)] : '1/16'; }
GRID_X = V3SQX; COL_W = V3SQW; GX = GRID_X; CW = COL_W + 4;
LANE_T = V3Y + 52; LANE_B = V3Y + 240; LANE_TOP = LANE_T; LANE_BOT = LANE_B; LANE_Y = LANE_T + 6; LANE_H = LANE_B - LANE_T - 12;
var V3ARP = ['UP', 'DOWN', 'UP-DOWN', 'U-D REPEAT', 'RANDOM', 'AS PLAYED'], V3RATE = ['1/8', '1/8T', '1/16', '1/16T', '1/32'];
function v3seqEnd() { return colX(15) + COL_W; }
function v3SeqScreen() {
  var x = V3X, y = V3Y, w = V3W, mode = Math.round(vals[V3MK]), arp = mode === 2 && !rec.on, on = mode > 0 || rec.on, len = rec.on ? 16 : activeLen(), sel = selList(), md = Math.round(vals.arpmode), oc = Math.round(vals.arpoct) + 1;
  var played = window.STS_ARP || [], demo = !played.length;
  var sub = rec.on ? 'REC · STEP ' + Math.min(16, rec.pos + 1) + ' OF 16' : mode === 0 ? v3rateTxt() + ' · ' + len + ' STEPS' : arp ? (demo ? 'EXAMPLE · C MINOR CHORD' : 'LIVE INPUT · ' + played.length + ' NOTES') + ' · ' + V3ARP[md] + ' · ' + oc + ' OCT' : 'SEQ · ' + v3rateTxt() + ' · ' + len + ' STEPS';
  if (rec.on) { if (V3A.headA > 0.01) { glowOn(V3C.amber, 8, 0.9); var nw = text(fit(patName.toUpperCase(), 420, F3B, 24, 2), x + 22, y + 34, F3B, 24, V3C.amber, V3A.headA, 0, 2); glowOff(); text(sub, x + 22 + nw + 14, y + 33, F3B, 11, V3C.red, (0.6 + 0.4 * Math.abs(Math.sin(now() / 260))) * V3A.headA, 0, 1.2); dirty = true; } }
  else v3ScreenHead(arp ? 'ARPEGGIO' : fit(patName.toUpperCase(), 420, F3B, 24, 2), sub);
  // what the sequencer is doing, in the middle: off (the keys play the sound), running, or waiting for the host's play
  if (V3A.headA > 0.01) {
    var run = typeof seqRunning === 'function' ? seqRunning() : true, st, sc0;
    if (mode === 0 && !rec.on) { st = 'SEQUENCER OFF · KEYS PLAY THE SOUND'; sc0 = V3C.amberText; }
    else if (!run) { st = 'WAITING FOR THE HOST · PRESS PLAY IN THE DAW'; sc0 = V3C.amber; dirty = true; }
    else { st = '▶  ' + (arp ? 'ARPEGGIATOR' : 'SEQUENCER') + ' RUNNING' + (Math.round(vals[V3SY]) === 1 ? ' WITH THE HOST' : ''); sc0 = V3C.green; }
    font(F3B, 11); var stw = g.text_measure(st)[0] + st.length * 1.2 + 28, sx0 = x + w / 2 + 40 - stw / 2, blink = !run && mode > 0 ? 0.55 + 0.45 * Math.abs(Math.sin(now() / 380)) : 1;
    g.save(); if (g.set_alpha) g.set_alpha(V3A.headA);
    fillBox(sx0, y + 18, stw, 24, 3, BLACK, 0.8); rr(sx0 + 0.5, y + 18.5, stw - 1, 23, 3); rgba(sc0, 0.6 * blink); g.set_line_width(1); g.stroke();
    text(st, sx0 + stw / 2, y + 34, F3B, 11, sc0, blink, 0.5, 1.2);
    g.restore();
  }
  // the tempo, right: the host's or its own
  if (V3A.headA > 0.01) {
    var host = Math.round(vals[V3SY]) === 1, ht = window.STS_HOST_TEMPO, bpm = host ? (ht > 0 ? ht.toFixed(1) : '—') : vals.bpm.toFixed(1), lab0 = host ? 'HOST BPM' : 'BPM';
    font(F3B, 11); var lw0 = g.text_measure(lab0)[0] + lab0.length;
    text(lab0, x + w - 22, y + 34, F3B, 11, V3C.amber, 0.6 * V3A.headA, 1, 1); glowOn(V3C.amber, 4, 0.8); text(bpm, x + w - 30 - lw0, y + 36, F3N, 22, V3C.amber, V3A.headA, 1, 0); glowOff();
  }
  // the lanes: a line per semitone (C brighter); the second and fourth groups of four shaded
  var x0 = GRID_X - 6, x1 = v3seqEnd() + 6;
  for (var gi = 1; gi < 4; gi += 2) fillBox(colX(gi * 4) - 4, LANE_T, colX(gi * 4 + 3) + COL_W + 4 - (colX(gi * 4) - 4), LANE_B - LANE_T, 2, WHITE, 0.03);
  for (var n = 0; n <= 12; n++) hline(x0, x1, Math.round(noteY(n)) + 0.5, V3C.amber, n % 12 === 0 ? 0.2 : n === 7 ? 0.11 : 0.06);
  [[0, 'C'], [7, 'G'], [12, 'C']].forEach(function (q) { text(q[1], GRID_X - 14, noteY(q[0]) + 4, F3B, 11, V3C.amber, 0.55, 1, 0); });
  if (arp) { v3arpRoll(played, demo, md, oc); return; }
  var i;
  for (i = 0; i < NS; i++) {
    var cx0 = colX(i), s0 = steps[i], act = i < len, gate = s0.gate > 0.5, A = act ? 1 : 0.3, playing = on && i === seqCur, fl = on ? seqFlash[i] : 0, isSel = sel.indexOf(i) >= 0, oct = (s0.oct | 0) - 1;
    if (act) R.push({ id: 'note:' + i, kind: 'note', i: i, x: cx0 - 2, y: LANE_Y - 6, w: COL_W + 4, h: LANE_H + 12 });
    var hv = v3hov('note:' + i); if (hv > 0.01) fillBox(cx0, LANE_T, COL_W, LANE_B - LANE_T, 2, WHITE, 0.05 * hv);
    if (playing) { fillBox(cx0, LANE_T, COL_W, LANE_B - LANE_T, 2, V3C.cream, 0.06 + 0.12 * fl); dirty = true; }
    if (isSel) { rr(cx0 - 1.5, LANE_T - 1.5, COL_W + 3, LANE_B - LANE_T + 3, 3); rgba(V3C.amber, 0.8); g.set_line_width(1.2); g.stroke(); }
    var ny = noteY(s0.note | 0), bx = cx0 + 4, bw = COL_W - 8;
    if (gate) {
      var lit = s0.acc > 0.5 ? V3C.cream : V3C.amber;
      glowOn(lit, 4 + 6 * fl, 0.9); fillBox(bx, ny - 4, bw, 8, 2, lit, A); glowOff();
      if (s0.acc > 0.5) { g.new_path(); g.move_to(bx + 2, ny - 7); g.line_to(bx + 10, ny - 7); g.line_to(bx + 6, ny - 12); g.close_path(); rgba(V3C.cream, A); g.fill(); }
      text(noteName(stepPitch(s0)), cx0 + COL_W / 2, ny - 9, F3NM, 11, V3C.amber, 0.75 * A, 0.5, 0);
      if (oct) text(oct > 0 ? '+1' : '−1', bx + bw, ny + 18, F3N, 11, V3C.cream, A, 1, 0);
    } else { rr(bx + 0.5, ny - 3.5, bw - 1, 7, 2); rgba(V3C.amber, 0.14 * A); g.set_line_width(1); g.stroke(); }
  }
  // slides: the note glides into the next one without a new strike — a lit cyan ramp from the end of its bar to the start
  // of the next (a slide into a rest ends in a short tail); the ends of both bars take the colour
  for (var j = 0; j < len; j++) {
    var a0 = steps[j]; if (!(a0[V3SK] > 0.5 && a0.gate > 0.5)) continue;
    var b0 = j + 1 < len ? steps[j + 1] : null, y1 = noteY(a0.note | 0), xa = colX(j) + COL_W - 18;
    fillBox(xa, y1 - 4, 14, 8, 2, V3C.cyan, 1);
    if (!b0 || b0.gate < 0.5) { g.new_path(); g.move_to(xa + 14, y1); g.line_to(xa + 26, y1 + 6); glowOn(V3C.cyan, 6, 0.9); rgba(V3C.cyan, 0.9); g.set_line_width(3); g.set_line_cap('round'); g.stroke(); glowOff(); continue; }
    var y2 = noteY(b0.note | 0), xb = colX(j + 1) + 18;
    fillBox(xb - 14, y2 - 4, 14, 8, 2, V3C.cyan, 1);
    g.new_path(); g.move_to(xa + 6, y1); g.curve_to(xa + 20, y1, xb - 20, y2, xb - 6, y2); glowOn(V3C.cyan, 10, 0.9); rgba(V3C.cyan, 1); g.set_line_width(4); g.set_line_cap('round'); g.stroke(); glowOff();
    v3circle((xa + xb) / 2, (y1 + y2) / 2, 3); rgba(WHITE, 0.9); g.fill();
  }
  if (rec.on && rec.pos < NS) { var rx = colX(rec.pos); rr(rx - 3, LANE_T - 3, COL_W + 6, LANE_B - LANE_T + 6, 3); rgba(V3C.red, 0.5 + 0.5 * Math.abs(Math.sin(now() / 260))); g.set_line_width(2); g.stroke(); }
}
/** ARP on the screen: the notes it plays, in order, at their pitch; the step playing lit */
function v3arpRoll(played, demo, md, oc) {
  var sq = demo ? arpOrder([48, 51, 55], md === 4 ? 0 : md, oc) : played, lo = Math.min.apply(null, sq), hi = Math.max.apply(null, sq), span = Math.max(12, hi - lo);
  for (var i = 0; i < NS; i++) {
    var n = sq[i % sq.length], cx0 = colX(i), ny = LANE_B - 18 - ((n - lo) / span) * (LANE_B - LANE_T - 44), playing = !demo && i === arpPos % NS, a = demo ? 0.45 : 1;
    if (playing) { fillBox(cx0, LANE_T, COL_W, LANE_B - LANE_T, 2, V3C.cream, 0.12); dirty = true; }
    glowOn(V3C.amber, playing ? 8 : 4, 0.9); fillBox(cx0 + 4, ny - 4, COL_W - 8, 8, 2, playing ? V3C.cream : V3C.amber, a); glowOff();
    text(NAMES[((n % 12) + 12) % 12] + (Math.floor(n / 12) - 1), cx0 + COL_W / 2, ny - 9, F3NM, 11, V3C.amber, 0.75 * a, 0.5, 0);
  }
}
/** a step key: GATE with its LED and note, ACCENT and SLIDE as LEDs, OCTAVE as +1 / −1 */
function v3stepKey(id, x, y, w, h, k, s0, A, playing) {
  g.save(); if (g.set_alpha) g.set_alpha(A);
  var gate = s0.gate > 0.5, oct = (s0.oct | 0) - 1;
  if (k === 'gate') v3btn(id, x, y, w, h, gate ? noteName(stepPitch(s0)) : '', gate, { region: false, group: id, ledCol: playing ? V3C.green : V3C.ledOn });
  else if (k === 'acc') v3btn(id, x, y, w, h, '', s0.acc > 0.5, { region: false, group: id, ledMid: true });
  else if (k === V3SK) v3btn(id, x, y, w, h, '', s0[V3SK] > 0.5, { region: false, group: id, ledMid: true, ledCol: hx('#2fb8c4') });
  else v3btn(id, x, y, w, h, oct > 0 ? '+1' : oct < 0 ? '−1' : '0', oct !== 0, { region: false, group: id, noLed: true });
  g.restore();
}
function v3SeqDeck() {
  var mode = Math.round(vals[V3MK]), arp = mode === 2 && !rec.on, on = mode > 0 || rec.on, len = rec.on ? 16 : activeLen(), sel = selList(), i;
  // STEPS: a display with the pattern's rows as they read — octave a value, accent a wedge, slide a curve, gate a bar —
  // under the roll's columns; the numbers select (Shift a range, Ctrl adds)
  var lx = 24, ly = 412, lw = 1052, lh = 150, numY = ly + 140, RW = (V3SEQ.chord ? [['chord', 'CHORD']] : []).concat([['oct', 'OCTAVE'], ['acc', 'ACCENT'], [V3SK, 'SLIDE'], ['gate', 'GATE']]), RSP = RW.length > 4 ? 24 : 30, RH = RW.length > 4 ? 20 : 24;
  RW.forEach(function (r, j) { r.push(ly + 8 + j * RSP); });   // a chord row (STS-SQ80) above the four
  // on the deck itself: sunk tiles, the shapes in the deck's inks (deep amber, teal, the dark key for octave)
  var TILE = hx('#c4bfb6'), TEAL = hx('#1f8f9a'), DEEP = V3C.arc;
  g.save(); if (arp && g.set_alpha) g.set_alpha(0.45);
  for (var gi = 1; gi < 4; gi += 2) fillBox(colX(gi * 4) - 4, ly + 2, colX(gi * 4 + 3) + COL_W + 4 - (colX(gi * 4) - 4), lh - 4, 3, BLACK, 0.045);
  RW.forEach(function (r) { text(r[1], lx, r[2] + 16, F3B, 11, V3C.dim, 1, 0, 1); });
  text('STEP', lx, numY, F3B, 11, V3C.dim, 1, 0, 1);
  for (i = 0; i < NS; i++) {
    var cx0 = colX(i), mx = cx0 + COL_W / 2, act = i < len, A = act ? 1 : 0.35, s0 = steps[i], playing = on && i === seqCur, isSel = sel.indexOf(i) >= 0, oct = (s0.oct | 0) - 1, fl = on ? seqFlash[i] : 0;
    RW.forEach(function (r) {
      var k = r[0], ry = r[2], id = 'cell:' + k + ':' + i, hv = v3hov(id), cOn = k === 'oct' ? oct !== 0 : k === 'chord' ? (s0.chord | 0) > 0 : s0[k] > 0.5;
      if (act) R.push({ id: id, kind: 'cell', k: k, i: i, x: cx0, y: ry - 3, w: COL_W, h: RH + 6 });
      fillBox(cx0 + 3, ry, COL_W - 6, RH, 3, mix(mix(TILE, WHITE, 0.25 * hv), hx('#e8f3d8'), playing ? 0.35 + 0.4 * fl : 0), A); hline(cx0 + 4, cx0 + COL_W - 4, ry + 0.5, BLACK, 0.12 * A);
      if (!cOn) return;
      if (k === 'chord') { fillBox(cx0 + 3, ry, COL_W - 6, RH, 3, V3C.cap, A); text(fit(String(CHORDS[s0.chord | 0][1]), COL_W - 10, F3N, 12, 0), mx, ry + RH / 2 + 4.5, F3N, 12, V3C.ptr, A, 0.5, 0); }
      else if (k === 'oct') { fillBox(cx0 + 3, ry, COL_W - 6, RH, 3, V3C.cap, A); text(oct > 0 ? '+1' : '−1', mx, ry + 16.5, F3N, 13, V3C.ptr, A, 0.5, 0); }
      else if (k === 'acc') { g.new_path(); g.move_to(mx - 7, ry + RH - 6); g.line_to(mx + 7, ry + RH - 6); g.line_to(mx, ry + 6); g.close_path(); rgba(DEEP, A); g.fill(); }
      else if (k === V3SK) { g.new_path(); g.move_to(cx0 + 11, ry + RH - 7); g.curve_to(mx, ry + RH - 7, mx, ry + 7, cx0 + COL_W - 11, ry + 7); rgba(TEAL, A); g.set_line_width(2.5); g.set_line_cap('round'); g.stroke(); }
      else { if (fl > 0.05) glowOn(V3C.amber, 6 * fl, 0.8); fillBox(cx0 + 9, ry + 8, COL_W - 18, RH - 16, 2, DEEP, A); glowOff(); }
    });
    R.push({ id: 'snum:' + i, kind: 'snum', i: i, x: cx0, y: numY - 15, w: COL_W, h: 22 });
    text('' + (i + 1), mx, numY, F3N, 13, playing ? hx('#2f9e63') : isSel ? DEEP : (i % 4 === 0 ? V3C.ink : V3C.dim), act ? 1 : 0.4, 0.5, 0);
    if (playing) { fillBox(cx0 + 8, ly - 3, COL_W - 16, 3, 1.5, hx('#2f9e63'), 1); dirty = true; }
    if (isSel) { rr(cx0 - 0.5, ly + 2.5, COL_W + 1, lh - 5, 3); rgba(DEEP, 0.9); g.set_line_width(1.4); g.stroke(); }
  }
  if (rec.on && rec.pos < NS) { var rx = colX(rec.pos); rr(rx - 1.5, ly + 1.5, COL_W + 3, lh - 3, 3); rgba(V3C.red, 0.5 + 0.5 * Math.abs(Math.sin(now() / 260))); g.set_line_width(2); g.stroke(); dirty = true; }
  g.restore();
  // THE TRANSPORT, one line: MODE · REC REST · CLOCK · TEMPO · RATE · LENGTH · SWING · GATE
  var TY = 590, LBY = TY - 7;
  [[24, 'SEQUENCER'], [222, V3REC ? 'REC' : ''], [380, 'CLOCK'], [532, 'TEMPO'], [644, spec.srate ? 'RATE' : 'STEP'], [756, 'LENGTH'], [864, 'SWING'], [976, 'GATE']].forEach(function (q) { if (q[1]) text(q[1], q[0], LBY, F3B, 11, V3C.dim, 1, 0, 1.2); });
  v3seg('sw:' + V3MK, V3MK, 24, TY, V3REC ? 186 : 344, 32, V3SEQ.modeLabels || ['OFF', 'STEPS', 'ARP'], 4);
  var bl = rec.on ? 0.55 + 0.45 * Math.abs(Math.sin(now() / 260)) : 1;
  if (V3REC) {
    if (arp) { g.save(); if (g.set_alpha) g.set_alpha(0.4); v3btn('rec:dim', 222, TY, 70, 32, 'REC', false, { region: false, group: 'rec:dim', ledCol: V3C.red }); g.restore(); }
    else v3btn('b:rec', 222, TY, 70, 32, 'REC', rec.on, { ledCol: V3C.red, ledA: bl });
    if (rec.on) v3btn('b:rest', 298, TY, 70, 32, 'REST', false, { noLed: true });
    else { g.save(); if (g.set_alpha) g.set_alpha(0.4); v3btn('rest:dim', 298, TY, 70, 32, 'REST', false, { region: false, group: 'rest:dim', noLed: true }); g.restore(); }
  }
  v3seg('sw:' + V3SY, V3SY, 380, TY, 140, 32, V3SEQ.syncLabels || ['FREE', 'HOST'], 6);
  if (Math.round(vals[V3SY]) === 1) { var ht = window.STS_HOST_TEMPO; R.push({ id: 'host:tempo', kind: 'info', x: 532, y: TY, w: 100, h: 32 }); v3lcd(532, TY, 100, 32); text(ht > 0 ? ht.toFixed(1) : '—', 542, TY + 21.5, F3N, 15, V3C.amber, 0.75, 0, 0); text('HOST', 624, TY + 20.5, F3B, 11, V3C.amber, 0.5, 1, 1); }
  else if (Math.round(vals[V3SY]) === 2) { v3lcd(532, TY, 100, 32); text(String((V3SEQ.syncLabels || [])[2] || '').toUpperCase(), 582, TY + 21, F3B, 12, V3C.amber, 0.7, 0.5, 1); }   // a third clock (the LFO, the MG)
  else v3field('f:bpm', 'bpm', 532, TY, 100, 32, vals.bpm.toFixed(1), 'BPM');
  if (spec.srate) v3stepper('srt', 'srate', 644, TY, 100, 32, V3RATE, spec.srate.e);
  else { v3lcd(644, TY, 100, 32); text('1/16', 694, TY + 21.5, F3N, 15, V3C.amber, 0.55, 0.5, 0); }   // a fixed step: sixteenths
  v3field('f:seqlen', 'seqlen', 756, TY, 96, 32, '' + activeLen(), 'STEPS');
  v3field('f:swing', 'swing', 864, TY, 100, 32, fmt('swing', vals.swing), '');
  v3field('f:gatelen', 'gatelen', 976, TY, 100, 32, fmt('gatelen', vals.gatelen), '');

  var B0 = 636;
  // THE PATTERN, one full line like the preset in the header: ‹ · the display (a click lists the saved ones) · › · save · clear · shift
  var PY = B0 + 10, px = 24, pw = 260;
  v3btn('pt:prev', 24, PY, 34, 32, '', false, { noLed: true, icon: function (c0, c1) { chev(c0, c1, -1); } });
  var lx0 = 64, lw0 = 1076 - 64 - 40 - 4 * 40, hn = v3hov('pt:name'); R.push({ id: 'pt:name', kind: 'button', x: lx0, y: PY, w: lw0, h: 32 });
  v3lcd(lx0, PY, lw0, 32); if (hn > 0.01 || patBrowse) { rr(lx0 + 0.5, PY + 0.5, lw0 - 1, 31, 3); rgba(V3C.amber, 0.45 * Math.max(hn, patBrowse ? 1 : 0)); g.set_line_width(1); g.stroke(); }
  font(F3B, 11); var chw = g.text_measure('PATTERN')[0] + 7 + 16; fillBox(lx0 + 10, PY + 7, chw, 18, 2, V3C.amber, 0.15); text('PATTERN', lx0 + 10 + chw / 2, PY + 20, F3B, 11, V3C.amber, 1, 0.5, 1);
  var cnt = typeof v3PatCount === 'function' ? v3PatCount() : userPatterns.length ? (curPattern >= 0 ? (curPattern + 1) + '/' + userPatterns.length + ' SAVED' : userPatterns.length + ' SAVED') : 'NOT SAVED';
  glowOn(V3C.amber, 2.8, 0.85); text(fit(patName.toUpperCase(), lw0 - chw - 150, F3S, 16, 1.4), lx0 + chw + 22, PY + 21.5, F3S, 16, V3C.amber, 1, 0, 1.4); glowOff();
  text(cnt, lx0 + lw0 - 12, PY + 20.5, F3NM, 12, V3C.amber, 0.7, 1, 0);
  var bx0 = lx0 + lw0 + 6;
  [['pt:next', function (c0, c1) { chev(c0, c1, 1); }],
   [V3SAVED ? 'pt:save' : '', function (c0, c1) { rr(c0 - 6, c1 - 6, 12, 12, 2); g.stroke(); g.new_path(); g.rectangle(c0 - 3, c1 - 6, 6, 4); g.fill(); g.new_path(); g.rectangle(c0 - 3, c1 + 1.5, 6, 3); g.fill(); }],
   ['b:clear', function (c0, c1) { g.new_path(); g.move_to(c0 - 4.5, c1 - 4.5); g.line_to(c0 + 4.5, c1 + 4.5); g.move_to(c0 + 4.5, c1 - 4.5); g.line_to(c0 - 4.5, c1 + 4.5); g.stroke(); }],
   ['b:left', function (c0, c1) { v3arrow(c0, c1, -1); }], ['b:right', function (c0, c1) { v3arrow(c0, c1, 1); }]].forEach(function (q, j) { if (q[0]) v3btn(q[0], bx0 + j * 40, PY, 34, 32, '', false, { noLed: true, icon: q[1] }); });
  var B1 = B0 + 52, R1 = B1 + 24, R2 = B1 + 56, R3 = B1 + 88, R4 = B1 + 128;
  if (typeof v3SeqLeft === 'function' && (!V3ARPON || (V3SEQ.leftSteps && !arp))) v3SeqLeft(px, pw, B1, R1, R2, R3); else {   // STS-SQ80: its bars there in STEPS
  // ARP (left): the order it plays the held keys in, over how many octaves, HOLD — in charge in ARP mode
  g.save(); if (!arp && g.set_alpha) g.set_alpha(0.5);
  v3title(px, px + pw, B1 + 10, 'ARP');
  text('ORDER', px, R1 + 18.5, F3B, 11, V3C.dim, 1, 0, 1.2); v3stepper('arpm', 'arpmode', px + 66, R1, pw - 66, 28, spec.arpmode.e.length === V3ARP.length ? V3ARP : spec.arpmode.e.map(function (t) { return String(t).toUpperCase(); }), spec.arpmode.e);
  text('OCTAVES', px, R2 + 18.5, F3B, 11, V3C.dim, 1, 0, 1.2); v3seg('sw:arpoct', 'arpoct', px + 66, R2, spec.arprate ? 104 : pw - 66, 28, spec.arpoct.e, 4, { noLed: true }); if (spec.arprate) v3stepper('arpr', 'arprate', px + 176, R2, pw - 176, 28, spec.arprate.e, spec.arprate.e);   // its own rate, when the product has one
  text('KEYS', px, R3 + 18.5, F3B, 11, V3C.dim, 1, 0, 1.2); v3btn('sw:latch', px + 66, R3, pw - 66, 28, (arp && vals.latch > 0.5 && (window.STS_ARP || []).length) ? 'HOLD · ' + window.STS_ARP.length : 'HOLD', vals.latch > 0.5, { kind: 'toggle', extra: 'latch' });
  g.restore();
  }

  // GENERATOR: what to make (style, key, scale) on the left, how much (the four amounts) on the right, a row each; the actions under
  // them — GENERATE first, MUTATE beside how much it changes, and DRAG MIDI to take the pattern out to a track
  var gx = 308, gw = 768, cA = gx, cB = gx + 236, cC = gx + gw - 264;
  v3title(gx, gx + gw, B1 + 10, 'GENERATOR');
  [['STYLE', 'q:style', GEN_STYLES[gen.style]], ['KEY', 'q:root', NAMES[(gen.root + 12) % 12]], ['SCALE', 'q:scale', gen.scale === 0 && gen.info ? 'AUTO · ' + String(gen.info).toUpperCase() : GEN_SCALES[gen.scale]]].forEach(function (q, j) {
    var yy = R1 + j * 34; text(q[0], cA, yy + 17.5, F3B, 11, V3C.dim, 1, 0, 1.2); v3gsel(q[1], cA + 52, yy, 152, 26, q[2]);
  });
  (V3SEQ.genSliders || [['density', 'DENSITY'], ['accents', 'ACCENTS'], [V3SEQ.genSlide || 'glides', 'SLIDES'], ['octaves', 'OCTAVES']]).forEach(function (q, j) { v3gslider(q[0], q[1], cB, R1 - 3 + j * 25, 236); });
  // the actions, stacked: GENERATE (the main key), MUTATE with how much it changes, DRAG MIDI
  var gq = 'g:quick', hq = v3hov(gq), fl0 = genFlash, dq = v3press === gq ? 1 : 0, GY = R1; R.push({ id: gq, kind: 'button', x: cC, y: GY, w: 264, h: 28 });
  v3shadow(2, 1, 0.22); fillBox(cC, GY + dq, 264, 28, 3, mix(V3C.amber, WHITE, 0.15 * hq + 0.3 * fl0), 1); v3noShadow();
  rr(cC + 0.5, GY + 0.5 + dq, 263, 27, 3); rgba(hx('#b07a00'), 1); g.set_line_width(1); g.stroke(); hline(cC + 3, cC + 261, GY + 1.7 + dq, WHITE, 0.45);
  text('GENERATE', cC + 132, GY + 18.5 + dq, F3B, 12, V3C.btnInkOn, 1, 0.5, 1.2); if (fl0 > 0.01) dirty = true;
  v3btn('g:mut', cC, R1 + 34, 128, 26, 'MUTATE', false, { noLed: true });
  v3mutsel(cC + 136, R1 + 34, 128, 26);
  v3btn('midi', cC, R1 + 68, 264, 26, '', false, { noLed: true });
  font(F3S, 11); var mtw = g.text_measure('DRAG MIDI')[0] + 0.8 * 8, mgx = cC + 132 - (8 + 10 + mtw) / 2, mdy = v3press === 'midi' ? 1 : 0;
  rgba(V3C.btnInk, 1); for (var d = 0; d < 6; d++) { v3circle(mgx + 2 + (d % 2) * 4, R1 + 76 + mdy + Math.floor(d / 2) * 5, 1.2); g.fill(); }
  text('DRAG MIDI', mgx + 18, R1 + 85.2 + mdy, F3S, 11, V3C.btnInk, 1, 0, 0.8);

}
