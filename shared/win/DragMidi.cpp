// STS-808 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
#include "DragMidi.h"
#include "FileDialogs.h"
#ifndef NOMINMAX
#define NOMINMAX
#endif
#include <windows.h>
#include <ole2.h>
#include <shlobj.h>
#include <shobjidl.h>

namespace sts
{
std::vector<unsigned char> Base64Decode(const std::string& in)
{
  auto val = [](char c) -> int { if (c >= 'A' && c <= 'Z') return c - 'A'; if (c >= 'a' && c <= 'z') return c - 'a' + 26; if (c >= '0' && c <= '9') return c - '0' + 52; if (c == '+') return 62; if (c == '/') return 63; return -1; };
  std::vector<unsigned char> out; int acc = 0, bits = 0;
  for (char c : in) { const int v = val(c); if (v < 0) continue; acc = (acc << 6) | v; bits += 6; if (bits >= 8) { bits -= 8; out.push_back((unsigned char) ((acc >> bits) & 0xFF)); } }
  return out;
}

namespace
{
/** the drag's source: drops when the button goes up, cancels on Escape, default cursors */
class DropSource : public IDropSource
{
  LONG mRef = 1;
public:
  HRESULT STDMETHODCALLTYPE QueryInterface(REFIID riid, void** ppv) override
  {
    if (riid == IID_IUnknown || riid == IID_IDropSource) { *ppv = static_cast<IDropSource*>(this); AddRef(); return S_OK; }
    *ppv = nullptr; return E_NOINTERFACE;
  }
  ULONG STDMETHODCALLTYPE AddRef() override { return InterlockedIncrement(&mRef); }
  ULONG STDMETHODCALLTYPE Release() override { const LONG r = InterlockedDecrement(&mRef); if (!r) delete this; return r; }
  HRESULT STDMETHODCALLTYPE QueryContinueDrag(BOOL escape, DWORD keys) override
  {
    if (escape) return DRAGDROP_S_CANCEL;
    if (!(keys & (MK_LBUTTON | MK_RBUTTON))) return DRAGDROP_S_DROP;
    return S_OK;
  }
  HRESULT STDMETHODCALLTYPE GiveFeedback(DWORD) override { return DRAGDROP_S_USEDEFAULTCURSORS; }
};
}

std::wstring DragMidiFile(const std::vector<unsigned char>& smf)
{
  if (smf.size() < 14) return L"";
  wchar_t tmp[MAX_PATH] = {}; GetTempPathW(MAX_PATH, tmp);
  std::wstring dir = std::wstring(tmp) + STS_PRODUCT_W; CreateDirectoryW(dir.c_str(), nullptr);
  const std::wstring path = dir + L"\\" STS_PRODUCT_W L" Pattern.mid";
  if (!WriteText(path, std::string(smf.begin(), smf.end()))) return L"";
  // the drag needs the button still down (the face asks once the mouse has moved with it pressed); if it was already
  // released, the system drag would wait for the next mouse event — skip it, the file is written
  if (!(GetAsyncKeyState(GetSystemMetrics(SM_SWAPBUTTON) ? VK_RBUTTON : VK_LBUTTON) & 0x8000)) return path;
  const HRESULT oi = OleInitialize(nullptr);
  // the file as the shell sees it: a data object with CF_HDROP and the shell's own formats (what Explorer drags)
  IShellItem* item = nullptr; IDataObject* data = nullptr;
  if (SUCCEEDED(SHCreateItemFromParsingName(path.c_str(), nullptr, IID_PPV_ARGS(&item))))
  {
    item->BindToHandler(nullptr, BHID_DataObject, IID_PPV_ARGS(&data));
    item->Release();
  }
  if (data)
  {
    DropSource* src = new DropSource(); DWORD effect = 0;
    DoDragDrop(data, src, DROPEFFECT_COPY, &effect);
    src->Release(); data->Release();
  }
  if (SUCCEEDED(oi)) OleUninitialize();
  return data ? path : L"";
}
}
