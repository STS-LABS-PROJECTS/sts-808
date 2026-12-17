// STS-808 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
#include "STS808.h"
#include "IPlug_include_in_plug_src.h"
#include "IPlugPaths.h"
#include "shared/win/FileDialogs.h"
#include "shared/win/DragMidi.h"
#include <cmath>
#include <cstring>
#ifdef OS_WIN
#include <windows.h>
#include <shellapi.h>
#endif

#if defined OS_WIN
// the folder of this plugin's own binary (.clap / .exe / .vst3 module), ending with a separator. iPlug's PluginPath
// cuts at the last '\\' only, but hosts may load a module through a path with '/' (REAPER: "…\\CLAP\\STS LABS/STS-808.clap")
static void ModuleDir(WDL_String& dir)
{
  HMODULE m = nullptr; wchar_t w[MAX_PATH * 4] = {};
  GetModuleHandleExW(GET_MODULE_HANDLE_EX_FLAG_FROM_ADDRESS | GET_MODULE_HANDLE_EX_FLAG_UNCHANGED_REFCOUNT, (LPCWSTR) &ModuleDir, &m);
  GetModuleFileNameW(m, w, MAX_PATH * 4);
  int cut = -1; for (int i = 0; w[i]; i++) if (w[i] == L'\\' || w[i] == L'/') cut = i;
  w[cut + 1] = 0;
  char u[MAX_PATH * 12] = {}; WideCharToMultiByte(CP_UTF8, 0, w, -1, u, sizeof u, nullptr, nullptr);
  dir.Set(u);
}
#endif

STS808::STS808(const InstanceInfo& info)
: iplug::Plugin(info, MakeConfig(kNumParams, 0))
{
  std::memcpy(mPat, kD8DefaultPattern, sizeof mPat);
  for (int i = 0; i < kNumParams; i++)
  {
    const D8ParamSpec& s = kD8Params[i];
    const std::string_view unit(s.unit);
    if (s.nEnum > 0)
    {
      IParam* p = GetParam(i);
      p->InitEnum(s.name, (int) s.init, s.nEnum);
      for (int e = 0; e < s.nEnum; e++)
        p->SetDisplayText(e, s.enumLabels[e]);
    }
    else if (unit == "int")
      GetParam(i)->InitInt(s.name, (int) s.init, (int) s.min, (int) s.max);
    else
      GetParam(i)->InitDouble(s.name, s.init, s.min, s.max, 0.01, unit == "pct" ? "%" : unit == "ms" ? "ms" : std::string_view(s.key) == "bpm" ? "BPM" : "");
  }

#ifdef WEBVIEW_EDITOR_DELEGATE
  SetMaxJSStringLength(1 << 16);
  mEditorInitFunc = [&]()
  {
    // the face lives next to the binary: inside the VST3 bundle, or in "STS-808-web" beside the .clap / .exe
    WDL_String webPath;
  #if defined OS_WIN && !defined _DEBUG
    ModuleDir(webPath);
    #ifdef VST3_API
    { // …\\STS-808.vst3\\Contents\\x86_64-win\\ → …\\Contents\\Resources\\web\\index.html
      webPath.SetLen(webPath.GetLength() - 1); webPath.remove_filepart(true);   // keep the separator
      webPath.Append("Resources\\web\\index.html");
    }
    #else
    webPath.Append("STS-808-web\\index.html");
    #endif
  #else
    webPath.Set(__FILE__); webPath.remove_filepart(); webPath.Append("web/index.html");
  #endif
    LoadFile(webPath.Get(), nullptr);
    EnableScroll(false);
    // iPlug sets the WebView's bounds only on a resize; without one they are garbage (65535 px) and nothing shows
    SetWebViewBounds(0, 0, (float) GetEditorWidth(), (float) GetEditorHeight());
  };
#endif
}

void STS808::OnUIOpen()
{
  iplug::Plugin::OnUIOpen();   // current parameter values
  nlohmann::json m; m["t"] = "zoom"; m["z"] = mZoom;
  const std::string s = m.dump();
  SendArbitraryMsgFromDelegate(kMsgJson, (int) s.size(), s.c_str());
  mLastSent = -2;
}

bool STS808::OnMessage(int msgTag, int ctrlTag, int dataSize, const void* pData)
{
  if (msgTag != kMsgJson || !pData) return false;
  auto j = nlohmann::json::parse(std::string((const char*) pData, dataSize), nullptr, false);
  if (j.is_discarded()) return false;
  const std::string t = j.value("t", "");
  if (t == "hello") { OnHello(); return true; }
#ifdef OS_WIN
  if (t == "keysUp") { mKeys.ReleaseAll(); return true; }   // the page lost focus: nothing stays down in the host
#endif
  if (t == "strike") { PushCmd(0, j.value("i", 0), j.value("v", 0.8)); return true; }
  if (t == "sel") { PushCmd(1, j.value("i", 0), 0); return true; }
  if (t == "pattern" && j.contains("v") && j["v"].is_array() && j["v"].size() == kD8PatLen)
  {
    std::lock_guard<std::mutex> l(mPatMutex);
    for (int i = 0; i < kD8PatLen; i++) { const int v = j["v"][i].is_number() ? j["v"][i].get<int>() : 0; mPat[i] = (unsigned char) (v < 0 || v > 3 ? 0 : v); }
    mEvoValid = false; mEvoSerial.fetch_add(1, std::memory_order_release);   // a new groove: the old stages are not its own
    mPatSerial.fetch_add(1, std::memory_order_release);
    return true;
  }
  if (t == "evolve")   // { bars: 0 | 8 | 16 | 32, stages: three patterns as "pattern" sends them }
  {
    std::lock_guard<std::mutex> l(mPatMutex);
    const int bars = j.value("bars", 0);
    mEvoBars = bars == 4 || bars == 8 || bars == 16 || bars == 32 ? bars : 0;
    mEvoValid = false;
    if (j.contains("stages") && j["stages"].is_array() && j["stages"].size() == 3)
    {
      bool ok = true;
      for (int s = 0; s < 3 && ok; s++)
      {
        const auto& a = j["stages"][s]; if (!a.is_array() || a.size() != kD8PatLen) { ok = false; break; }
        for (int i = 0; i < kD8PatLen; i++) { const int v = a[i].is_number() ? a[i].get<int>() : 0; mEvo[s][i] = (unsigned char) (v < 0 || v > 3 ? 0 : v); }
      }
      mEvoValid = ok;
    }
    mEvoSerial.fetch_add(1, std::memory_order_release);
    return true;
  }
  if (t == "uiState") { std::lock_guard<std::mutex> l(mUiMutex); mUiState = j.value("json", ""); return true; }
  if (t == "writeFile")
  {
    const std::wstring path = sts::FullPath(sts::Widen(j.value("path", "")));
    const bool ok = Allowed(path) && sts::WriteText(path, j.value("text", ""));
    nlohmann::json r; r["t"] = "file"; r["id"] = j.value("id", 0); r["ok"] = ok; SendJson(r.dump());
    return true;
  }
  if (t == "dragMidi") { sts::DragMidiFile(sts::Base64Decode(j.value("b64", ""))); return true; }   // the system drag runs here, with the button down
  if (t == "dialog" && j.value("kind", "") == "saveMidi")
  {
    const std::wstring path = sts::SaveMidiDialog(mParentWnd, sts::Widen(j.value("name", "")));
    nlohmann::json r; r["t"] = "dialog"; r["id"] = j.value("id", 0); r["path"] = nullptr;
    if (!path.empty())
    {
      const auto smf = sts::Base64Decode(j.value("b64", ""));
      if (sts::WriteText(path, std::string(smf.begin(), smf.end()))) r["path"] = sts::Narrow(path); else r["error"] = true;
    }
    SendJson(r.dump(-1, ' ', false, nlohmann::json::error_handler_t::replace));
    return true;
  }
  if (t == "dialog")
  {
    const bool open = j.value("kind", "") == "open";
    const std::wstring path = open ? sts::OpenJsonDialog(mParentWnd) : sts::SaveJsonDialog(mParentWnd, sts::Widen(j.value("name", "")));
    nlohmann::json r; r["t"] = "dialog"; r["id"] = j.value("id", 0);
    if (path.empty()) r["path"] = nullptr;
    else
    {
      const std::wstring full = sts::FullPath(path); mAllowed.insert(full);
      r["path"] = sts::Narrow(full);
      std::string text; if (open && sts::ReadText(full, text)) r["text"] = text;
      if (open && !r.contains("text")) r["path"] = nullptr;
    }
    SendJson(r.dump(-1, ' ', false, nlohmann::json::error_handler_t::replace));
    return true;
  }
  if (t == "openUrl")   // About's links: only these two, never a URL the page made up
  {
    const std::string u = j.value("url", "");
    if (u == "https://stslabs.tech" || u == "https://instagram.com/sts.labs") ShellExecuteW(nullptr, L"open", sts::Widen(u).c_str(), nullptr, nullptr, SW_SHOWNORMAL);
    return true;
  }
  if (t == "zoom")
  {
    const double z = j.value("z", 1.0);
    if (z == 0.75 || z == 1.0 || z == 1.25 || z == 1.5 || z == 2.0) { mZoom = z; Resize((int) std::lround(kFaceW * z), (int) std::lround(kFaceH * z)); }
    return true;
  }
  return false;
}

void* STS808::OpenWindow(void* pParent)
{
  mParentWnd = pParent;
#ifdef OS_WIN
  mKeys.SetHostWindow(pParent);
#endif
  return iplug::Plugin::OpenWindow(pParent);
}
void STS808::CloseWindow()
{
#ifdef OS_WIN
  mKeys.ReleaseAll(); mKeys.SetHostWindow(nullptr);
#endif
  iplug::Plugin::CloseWindow();
}
// The same OnKeyDown / OnKeyUp serves two callers: the page (SKPFUI — the WebView has the keyboard) and the host
// (VST3 onKeyDown — the host's window has it, often because of the key we posted to it). Only the page's keys are
// passed on; to the host we always answer "not mine", or it drops the note (Live did: the computer keyboard went
// dead with the plugin in focus; REAPER never asks for letters, so the REAPER test could not see it).
void STS808::OnMessageFromWebView(const char* json)
{
#ifdef OS_WIN
  const bool k = json && std::strstr(json, "\"SKPFUI\"") != nullptr;
  mWebKey = k;
#endif
  iplug::Plugin::OnMessageFromWebView(json);
  mWebKey = false;
}
bool STS808::OnKeyDown(const IKeyPress& key)
{
#ifdef OS_WIN
  if (!mWebKey) return false;   // the host asked (VST3 onKeyDown: its own window has the key) — the key is the host's, never claim it
  if (mKeys.Down(key.VK, key.C, key.A)) return true;
#endif
  return iplug::Plugin::OnKeyDown(key);
}
bool STS808::OnKeyUp(const IKeyPress& key)
{
#ifdef OS_WIN
  if (!mWebKey) return false;
  if (mKeys.Up(key.VK)) return true;
#endif
  return iplug::Plugin::OnKeyUp(key);
}

// the face asked for its files: the presets folder, the User bank and the banks it imports, and the saved UI state
void STS808::OnHello()
{
  const std::wstring dir = sts::PresetsDir();
  nlohmann::json r; r["t"] = "files"; r["dir"] = sts::Narrow(dir); r["files"] = nlohmann::json::object();
  std::string text;
  if (!dir.empty() && sts::ReadText(dir + L"STS-808 User Bank.json", text))
  {
    r["files"][sts::Narrow(dir + L"STS-808 User Bank.json")] = text;
    auto bank = nlohmann::json::parse(text, nullptr, false);
    if (!bank.is_discarded() && bank.contains("imports") && bank["imports"].is_array())
      for (auto& p : bank["imports"]) if (p.is_string())
      {
        const std::wstring full = sts::FullPath(sts::Widen(p.get<std::string>())); std::string t2;
        if (sts::ReadText(full, t2)) { mAllowed.insert(full); r["files"][p.get<std::string>()] = t2; }
      }
  }
  if (!dir.empty() && sts::ReadText(dir + L"STS-808 User Patterns.json", text)) r["files"][sts::Narrow(dir + L"STS-808 User Patterns.json")] = text;   // the saved patterns
  { std::lock_guard<std::mutex> l(mUiMutex); r["ui"] = mUiState; }
  { std::lock_guard<std::mutex> l(mPatMutex); r["pattern"] = std::vector<int>(mPat, mPat + kD8PatLen); }
  mUiStatePending = false; mPatToFace = false;
  SendJson(r.dump(-1, ' ', false, nlohmann::json::error_handler_t::replace));
}

bool STS808::Allowed(const std::wstring& path)
{
  const std::wstring dir = sts::PresetsDir();
  auto lower = [](std::wstring s) { for (auto& c : s) c = (wchar_t) towlower(c); return s; };
  if (!dir.empty() && lower(path).rfind(lower(dir), 0) == 0 && path.find(L"..") == std::wstring::npos) return true;
  for (auto& a : mAllowed) if (lower(a) == lower(path)) return true;
  return false;
}

bool STS808::SerializeState(IByteChunk& chunk) const
{
  if (!SerializeParams(chunk)) return false;
  { std::lock_guard<std::mutex> l(mPatMutex); chunk.PutBytes("D8P1", 4); chunk.PutBytes(mPat, kD8PatLen); }
  { std::lock_guard<std::mutex> l(mUiMutex); chunk.PutStr(mUiState.c_str()); }
  {
    std::lock_guard<std::mutex> l(mPatMutex);
    const unsigned char hdr[2] = { (unsigned char) mEvoBars, (unsigned char) (mEvoValid ? 1 : 0) };
    chunk.PutBytes("D8E1", 4); chunk.PutBytes(hdr, 2); chunk.PutBytes(mEvo, (int) sizeof mEvo);
  }
  return true;
}

int STS808::UnserializeState(const IByteChunk& chunk, int startPos)
{
  int pos = UnserializeParams(chunk, startPos);
  if (pos < 0) return pos;
  char tag[4] = {};
  if (chunk.Size() >= pos + 4 + kD8PatLen && chunk.GetBytes(tag, 4, pos) > 0 && !std::memcmp(tag, "D8P1", 4))
  {
    std::lock_guard<std::mutex> l(mPatMutex);
    chunk.GetBytes(mPat, kD8PatLen, pos + 4);
    for (auto& v : mPat) if (v > 3) v = 0;
    pos += 4 + kD8PatLen;
    mPatSerial.fetch_add(1, std::memory_order_release); mPatToFace = true;
  }
  WDL_String s; const int next = chunk.GetStr(s, pos);
  { std::lock_guard<std::mutex> l(mUiMutex); mUiState = next >= 0 ? s.Get() : ""; }   // an older chunk without the string: defaults
  mUiStatePending = true;
  int end = next >= 0 ? next : pos;
  {
    std::lock_guard<std::mutex> l(mPatMutex);
    mEvoBars = 0; mEvoValid = false;
    if (next >= 0 && chunk.Size() >= end + 6 + (int) sizeof mEvo && chunk.GetBytes(tag, 4, end) > 0 && !std::memcmp(tag, "D8E1", 4))
    {
      unsigned char hdr[2] = {}; chunk.GetBytes(hdr, 2, end + 4); chunk.GetBytes(mEvo, (int) sizeof mEvo, end + 6);
      for (auto& st : mEvo) for (auto& v : st) if (v > 3) v = 0;
      mEvoBars = hdr[0] == 4 || hdr[0] == 8 || hdr[0] == 16 || hdr[0] == 32 ? hdr[0] : 0; mEvoValid = hdr[1] != 0;
      end += 6 + (int) sizeof mEvo;
    }
    mEvoSerial.fetch_add(1, std::memory_order_release);
  }
  return end;
}

// UI thread: the newest meter frame to the face, ~30 per second (OnIdle runs at the host's idle rate)
void STS808::SendPattern()
{
  nlohmann::json m; m["t"] = "pattern"; { std::lock_guard<std::mutex> l(mPatMutex); m["v"] = std::vector<int>(mPat, mPat + kD8PatLen); }
  SendJson(m.dump());
}

void STS808::OnIdle()
{
  if (mPatToFace.exchange(false)) SendPattern();   // a state was restored while the window is open
  if (mUiStatePending.exchange(false))   // a state was restored while the window is open: the face takes its UI part
  {
    nlohmann::json m; m["t"] = "uiState"; { std::lock_guard<std::mutex> l(mUiMutex); m["json"] = mUiState; }
    SendJson(m.dump(-1, ' ', false, nlohmann::json::error_handler_t::replace));
  }
  const int p = mPublished.load(std::memory_order_acquire);
  if (p < 0 || p == mLastSent) return;
  MeterFrame f = mFrames[p & 1];
  mLastSent = p;
  SendArbitraryMsgFromDelegate(kMsgMeter, (int) sizeof f.d, f.d);
}

#if IPLUG_DSP
static_assert(std::is_same<sample, double>::value, "the engine renders double samples");

void STS808::OnReset()
{
  mMidiQueue.Resize(GetBlockSize());
  mMidiQueue.Clear();
  mMeterCountdown = 0; mPlaying = -1;
  mTempoIdx = mEngine->paramIndex("tempo"); mTplayIdx = mEngine->paramIndex("tplay");
  ReadParams(true);                       // the brain's values first: reset() forwards them all
  mBrain.reset(GetSampleRate());
  mPatSeen = 0; TakeCommands();           // the pattern
}

void STS808::ProcessMidiMsg(const IMidiMsg& msg) { mMidiQueue.Add(msg); }

// parameters → brain → engine, as the M4L brain forwards them (value × scale + off); only what changed
void STS808::ReadParams(bool all)
{
  for (int i = 0; i < kNumParams; i++)
  {
    const double v = GetParam(i)->Value();
    if (!all && v == mLast[i]) continue;
    mLast[i] = v;
    mBrain.setParam(i, v);
  }
}

// the face's strikes, selected voice and pattern; never waits for the face (try-lock, else the next block)
void STS808::TakeCommands()
{
  if (mCmdMutex.try_lock())
  {
    for (int i = 0; i < mNCmds; i++) { const Cmd& c = mCmds[i]; if (c.kind == 0) mBrain.strike(c.a, c.v); else mBrain.select(c.a); }
    mNCmds = 0;
    mCmdMutex.unlock();
  }
  const unsigned s = mPatSerial.load(std::memory_order_acquire);
  if (s != mPatSeen && mPatMutex.try_lock()) { std::memcpy(mPatA, mPat, sizeof mPatA); mBrain.setPattern(mPatA); mPatSeen = s; mEvoStage = 0; mPatMutex.unlock(); }
  const unsigned es = mEvoSerial.load(std::memory_order_acquire);
  if (es != mEvoSeen && mPatMutex.try_lock()) { std::memcpy(mEvoA, mEvo, sizeof mEvoA); mEvoBarsA = mEvoBars; mEvoValidA = mEvoValid; mEvoSeen = es; mPatMutex.unlock(); }
}

void STS808::ProcessBlock(sample** inputs, sample** outputs, int nFrames)
{
  ReadParams(false);
  TakeCommands();
  const bool playing = mTimeInfo.mTransportIsRunning;
  const double tempo = mTimeInfo.mTempo > 0 ? mTimeInfo.mTempo : 120.0, ppq0 = mTimeInfo.mPPQPos;
  const double ppqPerSample = tempo / (60.0 * GetSampleRate());
  // EVOLVE: the stage of the bar this block ends in (the switch lands in the block that holds the bar line: no step of
  // the bar before can start in it — a 16th is longer than any block)
  {
    int want = 0;
    if (playing && mEvoValidA && mEvoBarsA > 0)
    {
      const double qBar = 4.0 * (mTimeInfo.mNumerator > 0 ? mTimeInfo.mNumerator : 4) / (mTimeInfo.mDenominator > 0 ? mTimeInfo.mDenominator : 4);
      const double ppqEnd = ppq0 + nFrames * ppqPerSample;
      const long long bar = (long long) std::floor(ppqEnd / qBar + 1e-9);
      want = (int) (((bar / mEvoBarsA) % 4 + 4) % 4);
    }
    if (want != mEvoStage) { mBrain.setPattern(want ? mEvoA[want - 1] : mPatA); mEvoStage = want; }
  }
  D8Gen& e = *mEngine;
  e.setIndex(mTempoIdx, tempo);
  const double p = playing ? 1 : 0;
  if (p != mPlaying) { e.setIndex(mTplayIdx, p); mPlaying = p; }
  double in[1], out[2];
  for (int i = 0; i < nFrames; i++)
  {
    while (!mMidiQueue.Empty() && mMidiQueue.Peek().mOffset <= i)
    {
      const IMidiMsg& m = mMidiQueue.Peek();
      if (m.StatusMsg() == IMidiMsg::kNoteOn) mBrain.noteOn(m.NoteNumber(), m.Velocity());
      mMidiQueue.Remove();
    }
    in[0] = 0;
    if (playing) { const double b = ppq0 + i * ppqPerSample; e.g_tpos = b; in[0] = b - std::floor(b); }   // tpos: no range to clamp
    e.tick(in, out);
    outputs[0][i] = out[0]; outputs[1][i] = out[1];
  }
  while (!mMidiQueue.Empty()) { const IMidiMsg& m = mMidiQueue.Peek(); if (m.StatusMsg() == IMidiMsg::kNoteOn) mBrain.noteOn(m.NoteNumber(), m.Velocity()); mMidiQueue.Remove(); }
  mMidiQueue.Flush(nFrames);
  if ((mMeterCountdown -= nFrames) <= 0) { mMeterCountdown += (int) (GetSampleRate() / 30); PublishMeter(mTimeInfo.mTempo > 0 ? mTimeInfo.mTempo : 0); }
}

// audio thread: write the frame the face is not reading, then publish it (no locks, no allocation)
void STS808::PublishMeter(double hostTempo)
{
  const int pb = mPublished.load(std::memory_order_relaxed), w = pb + 1;
  MeterFrame& f = mFrames[w & 1];
  const double* m = mBrain.meter();
  for (int i = 0; i < kD8MeterLen; i++) f.d[i] = (float) m[i];
  f.d[31] = (float) hostTempo;   // the face shows it in HOST
  mPublished.store(w, std::memory_order_release);
}
#endif
