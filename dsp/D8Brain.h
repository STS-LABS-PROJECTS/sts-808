// STS-808 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// What the M4L STS-808's v8ui brain does that a plugin must do with its editor closed (ui/src/device.js forward /
// changed / gains / strike / midinote / selectVoice, ui/src/device.js writePattern): it forwards the parameters to gen~
// (value × scale + off), works out each voice's two side gains from its level, pan, mute and solo, strikes a voice
// (velocity, then the trigger count + 1 in the voice table — the engine's sequencer counts in the same table), keeps
// the selected voice and the scope's window, and owns the buffers the engine reads: the voice table, the pattern and
// the meter. One thread at a time (the plugin calls it from ProcessBlock).
#pragma once
#include "D8Gen.h"
#include "D8Params.h"

class D8Brain
{
public:
  static constexpr int kMeterBuf = 1024, kVtabBuf = 64, kPatBuf = 2048;   // the device's buffers as the harness sizes them
  explicit D8Brain(D8Gen& e);
  /** the engine's state as when gen~ compiles (sample rate, Params, Histories); then everything forwarded again */
  void reset(double fs);
  /** a parameter changed, in UI units (key as in d8-params.mjs) */
  void setParam(int idx, double uiValue);
  void noteOn(int note, int vel);                 // MIDI: the voice on that note in the map in use
  void strike(int voice, double vel);             // the face's pads (velocity 0–1)
  void select(int voice);                         // the voice the display follows
  int selected() const { return mSel; }
  /** the pattern: bar × voice × step (0 off, 1 hit, 2 accent, 3 flam) */
  void setPattern(const unsigned char* p);
  void setStep(int bar, int voice, int step, int v);
  const unsigned char* pattern() const { return mPatV; }
  const double* meter() const { return mMeter; }
private:
  void forward(int idx);
  void changed(int idx);
  void gains(int voice);
  void gainsAll() { for (int i = 0; i < kD8Voices; i++) gains(i); }
  void scopeWindow();
  void writePattern();
  double voiceGain(int voice) const;
  D8Gen& mE;
  double mVals[kNumParams];
  int mGl[kD8Voices], mGr[kD8Voices];             // the engine's Param indices of each voice's side gains
  int mLv[kD8Voices], mPn[kD8Voices], mMu[kD8Voices], mSo[kD8Voices], mDc[kD8Voices];   // each voice's EParams (looked up once: no allocation on the audio thread)
  int mVoiceOf[kNumParams];                       // EParam → its voice, or -1
  int mGen[kNumParams];                           // EParam → the engine's Param index, or -1
  int mSelIdx = -1, mScdivIdx = -1;
  int mSel = 0;
  unsigned char mPatV[kD8PatLen];
  double mMeter[kMeterBuf] = {}, mVtab[kVtabBuf] = {}, mPat[kPatBuf] = {};
};
