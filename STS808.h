// STS-808 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
#pragma once

#include "IPlug_include_in_plug_hdr.h"
#include "dsp/D8Params.h"
#include "dsp/D8Gen.h"
#include "dsp/D8Brain.h"
#include "IPlugMidi.h"
#include "shared/win/KeyForward.h"
#include <atomic>
#include <memory>
#include <mutex>
#include <set>
#include <string>

using namespace iplug;

enum EMsgTag { kMsgMeter = 1, kMsgJson = 2 };
#include "FaceSize.h"

class STS808 final : public iplug::Plugin
{
public:
  STS808(const InstanceInfo& info);
  bool OnMessage(int msgTag, int ctrlTag, int dataSize, const void* pData) override;
  void OnIdle() override;
  void OnUIOpen() override;
  void* OpenWindow(void* pParent) override;
  void CloseWindow() override;
  // the host's computer MIDI keyboard: plain keys the face gets go on to the host (shared/win/KeyForward.h)
  bool OnKeyDown(const IKeyPress& key) override;
  bool OnKeyUp(const IKeyPress& key) override;
  void OnMessageFromWebView(const char* json) override;
  // the state chunk: the parameters, then "D8P1" + the pattern (bar × voice × step, one byte each), then the face's UI
  // state (preset name, pattern name, generator) as a UTF-8 string
  bool SerializeState(IByteChunk& chunk) const override;
  int UnserializeState(const IByteChunk& chunk, int startPos) override;

#if IPLUG_DSP
  void ProcessBlock(sample** inputs, sample** outputs, int nFrames) override;
  void ProcessMidiMsg(const IMidiMsg& msg) override;
  void OnReset() override;

private:
  void PublishMeter(double hostTempo);
  void ReadParams(bool all);
  void TakeCommands();

  std::unique_ptr<D8Gen> mEngine { new D8Gen() };   // big (delay lines, reverb): on the heap
  D8Brain mBrain { *mEngine };
  IMidiQueue mMidiQueue;
  double mLast[kNumParams];
  int mMeterCountdown = 0;
  double mPlaying = -1;
  int mTempoIdx = -1, mTplayIdx = -1;
  unsigned mPatSeen = 0;
  unsigned char mPatA[kD8PatLen] = {};          // the audio thread's copy of the groove (stage 0)
  unsigned char mEvoA[3][kD8PatLen] = {};
  int mEvoBarsA = 0, mEvoStage = 0; bool mEvoValidA = false; unsigned mEvoSeen = 0;
#endif
  // face → audio thread: strikes and the selected voice, a small ring under a mutex the audio thread only try-locks
  struct Cmd { int kind, a; double v; };          // kind 0 strike (a voice, v velocity), 1 select (a voice)
  std::mutex mCmdMutex;
  Cmd mCmds[256]; int mNCmds = 0;
  // the pattern: the face's copy is the truth for the state chunk; the audio thread takes it when the serial changes
  mutable std::mutex mPatMutex;
  unsigned char mPat[kD8PatLen];
  std::atomic<unsigned> mPatSerial { 1 };
  std::atomic<bool> mPatToFace { false };
  // EVOLVE (the drum generator): three more stages of the generated groove; every mEvoBars bars the
  // audio thread plays the next one (groove → +percussion → other hats → a breath → the groove…), from the host's bar position,
  // with the window closed too. A pattern written by hand clears them (the face sends new ones after GENERATE / MUTATE).
  unsigned char mEvo[3][kD8PatLen] = {};
  int mEvoBars = 0; bool mEvoValid = false;
  std::atomic<unsigned> mEvoSerial { 1 };
  // engine → face: the gen~ meter buffer image (32 + 480 floats; [31] = the host's tempo), double-buffered
  struct MeterFrame { float d[kD8MeterLen]; };
  MeterFrame mFrames[2] {};
  std::atomic<int> mPublished { -1 };
  int mLastSent = -2;
  double mZoom = 1.0;
  mutable std::mutex mUiMutex;
  std::string mUiState;
  std::atomic<bool> mUiStatePending { false };
  std::set<std::wstring> mAllowed;
  void* mParentWnd = nullptr;
  bool mWebKey = false;   // inside OnMessageFromWebView: the key came from the page
#ifdef OS_WIN
  sts::KeyForward mKeys;
#endif
  void SendJson(const std::string& s) { SendArbitraryMsgFromDelegate(kMsgJson, (int) s.size(), s.c_str()); }
  void SendPattern();
  bool Allowed(const std::wstring& path);
  void OnHello();
  void PushCmd(int kind, int a, double v) { std::lock_guard<std::mutex> l(mCmdMutex); if (mNCmds < 256) mCmds[mNCmds++] = { kind, a, v }; }
};
