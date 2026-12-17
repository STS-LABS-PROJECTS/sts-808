// STS-808 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
#include "D8Brain.h"
#include <cmath>
#include <cstring>
#include <string>

static int keyOf(const char* voiceKey, const char* suffix)   // a voice's parameter: "bd" + "lv" → its EParam
{
  const std::string k = std::string(voiceKey) + suffix;
  for (int i = 0; i < kNumParams; i++) if (k == kD8Params[i].key) return i;
  return -1;
}

D8Brain::D8Brain(D8Gen& e) : mE(e)
{
  for (int i = 0; i < kNumParams; i++) mVals[i] = kD8Params[i].init;
  for (int v = 0; v < kD8Voices; v++)
  {
    mGl[v] = mE.paramIndex((std::string(kD8Keys[v]) + "gl").c_str());
    mGr[v] = mE.paramIndex((std::string(kD8Keys[v]) + "gr").c_str());
  }
  for (int v = 0; v < kD8Voices; v++)
  { mLv[v] = keyOf(kD8Keys[v], "lv"); mPn[v] = keyOf(kD8Keys[v], "pn"); mMu[v] = keyOf(kD8Keys[v], "mu"); mSo[v] = keyOf(kD8Keys[v], "so"); mDc[v] = keyOf(kD8Keys[v], "dc"); }
  for (int i = 0; i < kNumParams; i++)
  {
    mVoiceOf[i] = -1; mGen[i] = kD8Params[i].gen ? mE.paramIndex(kD8Params[i].gen) : -1;
    const char* k = kD8Params[i].key;
    if (std::strlen(k) == 4) for (int v = 0; v < kD8Voices; v++) if (k[0] == kD8Keys[v][0] && k[1] == kD8Keys[v][1]) mVoiceOf[i] = v;
  }
  mSelIdx = mE.paramIndex("sel"); mScdivIdx = mE.paramIndex("scdiv");
  std::memcpy(mPatV, kD8DefaultPattern, sizeof mPatV);
  mE.bind("meter", mMeter, kMeterBuf); mE.bind("vtab", mVtab, kVtabBuf); mE.bind("pat", mPat, kPatBuf);
}

// the brain's bufnames(): the pattern into its buffer, every parameter forwarded, the gains, the selected voice
void D8Brain::reset(double fs)
{
  mE.reset(fs);
  std::memset(mMeter, 0, sizeof mMeter); std::memset(mVtab, 0, sizeof mVtab); std::memset(mPat, 0, sizeof mPat);
  writePattern();
  for (int i = 0; i < kNumParams; i++) forward(i);
  gainsAll();
  select(mSel);
}

void D8Brain::forward(int idx)
{
  const D8ParamSpec& p = kD8Params[idx];
  if (mGen[idx] >= 0) mE.setIndex(mGen[idx], mVals[idx] * p.scale + p.off);
}

void D8Brain::setParam(int idx, double v)
{
  if (idx < 0 || idx >= kNumParams) return;
  mVals[idx] = v; forward(idx); changed(idx);
}

// level, pan, mute, solo: the gains; the selected voice's DECAY: the scope's window
void D8Brain::changed(int idx)
{
  const int v = mVoiceOf[idx];
  if (v < 0) return;
  if (v == mSel && idx == mDc[v]) scopeWindow();
  if (idx == mSo[v]) gainsAll(); else if (idx == mLv[v] || idx == mPn[v] || idx == mMu[v]) gains(v);
}

double D8Brain::voiceGain(int v) const
{
  bool any = false; for (int i = 0; i < kD8Voices; i++) if (mVals[mSo[i]] > 0.5) any = true;
  if (mVals[mMu[v]] > 0.5 || (any && mVals[mSo[v]] < 0.5)) return 0;
  const double t = mVals[mLv[v]] / 80; return t * t;
}

void D8Brain::gains(int v)
{
  const double gn = voiceGain(v), a = (mVals[mPn[v]] / 50 + 1) * 3.141592653589793 / 4;
  mE.setIndex(mGl[v], gn * std::cos(a)); mE.setIndex(mGr[v], gn * std::sin(a));
}

void D8Brain::strike(int i, double vel)
{
  if (i < 0 || i >= kD8Voices) return;
  const int b = i * kD8VtStride;
  const double t = mVtab[b + 1];
  mVtab[b] = vel; mVtab[b + 1] = (double) ((int) t + 1);   // (t | 0) + 1
}

void D8Brain::noteOn(int n, int vel)
{
  if (vel <= 0) return;
  const int m = (int) std::floor(mVals[kMap] + 0.5) ? 1 : 0;
  for (int i = 0; i < kD8Voices; i++) if (kD8NoteMaps[m][i] == n) { strike(i, vel / 127.0); return; }
}

void D8Brain::scopeWindow()
{
  const double d = mVals[mDc[mSel]] / 100, w = kD8ScShort[mSel] + (kD8ScLong[mSel] - kD8ScShort[mSel]) * d * d;
  const double div = std::floor(w * mE.fs_ / kD8ScopeLen + 0.5);
  mE.setIndex(mScdivIdx, div < 1 ? 1 : div);
}

void D8Brain::select(int i)
{
  if (i < 0 || i >= kD8Voices) return;
  mSel = i; mE.setIndex(mSelIdx, i); scopeWindow();
}

void D8Brain::writePattern() { for (int i = 0; i < kD8PatLen; i++) mPat[i] = mPatV[i]; }
void D8Brain::setPattern(const unsigned char* p) { std::memcpy(mPatV, p, sizeof mPatV); writePattern(); }
void D8Brain::setStep(int bar, int voice, int step, int v)
{
  if (bar < 0 || bar >= kD8Bars || voice < 0 || voice >= kD8Voices || step < 0 || step >= kD8Steps) return;
  const int i = (bar * kD8Voices + voice) * kD8Steps + step;
  mPatV[i] = (unsigned char) v; mPat[i] = v;
}
