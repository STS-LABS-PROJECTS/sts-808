// STS-808 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// A Standard MIDI File writer for the pattern: format 0, one track named "STS-ACID", channel 1.
//   writeSmf(notes, { ppq: 96, bpm, beats }) → Uint8Array
// notes: [{ pitch, start_time, duration, velocity }] in beats (as the device's patternNotes() builds them); the file is
// `beats` long, so a DAW makes a clip of exactly the pattern's length.
/* exported writeSmf */
function writeSmf(notes, opt) {
  const ppq = (opt && opt.ppq) || 96, bpm = (opt && opt.bpm) || 120, beats = (opt && opt.beats) || 4;
  // a slide onto the same pitch is a tie: one long note (a file cannot hold two overlapping notes of one pitch unambiguously)
  const list = notes.map((n) => ({ ...n })).sort((a, b) => a.start_time - b.start_time), merged = [];
  list.forEach((n) => { const prev = merged.find((m) => m.pitch === n.pitch && m.start_time + m.duration > n.start_time + 1e-9); if (prev) prev.duration = Math.max(prev.duration, n.start_time + n.duration - prev.start_time); else merged.push(n); });
  const ev = [];   // [tick, order, bytes] — at one tick, note-offs before note-ons (a slide's overlap stays an overlap)
  merged.forEach((n) => {
    const on = Math.round(n.start_time * ppq), off = Math.max(on + 1, Math.round((n.start_time + n.duration) * ppq)), p = Math.max(0, Math.min(127, n.pitch | 0)), v = Math.max(1, Math.min(127, n.velocity | 0));
    ev.push([on, 1, [0x90, p, v]], [off, 0, [0x80, p, 0]]);
  });
  ev.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const trk = [], vlq = (v) => { const b = [v & 127]; while ((v >>= 7)) b.unshift((v & 127) | 128); return b; };
  const meta = (type, data) => [0, 0xff, type, ...vlq(data.length), ...data];
  const name = Array.from('STS-ACID').map((c) => c.charCodeAt(0)), us = Math.round(60000000 / bpm);
  trk.push(...meta(0x03, name), ...meta(0x51, [(us >> 16) & 255, (us >> 8) & 255, us & 255]), ...meta(0x58, [4, 2, 24, 8]));
  let t = 0;
  ev.forEach((e) => { trk.push(...vlq(e[0] - t), ...e[2]); t = e[0]; });
  const end = Math.max(t, Math.round(beats * ppq));
  trk.push(...vlq(end - t), 0xff, 0x2f, 0);
  const be32 = (v) => [(v >>> 24) & 255, (v >>> 16) & 255, (v >>> 8) & 255, v & 255];
  return Uint8Array.from([0x4d, 0x54, 0x68, 0x64, ...be32(6), 0, 0, 0, 1, (ppq >> 8) & 255, ppq & 255, 0x4d, 0x54, 0x72, 0x6b, ...be32(trk.length), ...trk]);
}
if (typeof window !== 'undefined') window.writeSmf = writeSmf;
