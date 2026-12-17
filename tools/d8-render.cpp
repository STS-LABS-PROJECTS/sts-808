// STS-808 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// d8-render <scenario.json> <out.f64> — renders a scenario (see the README) through the plugin's engine
// and brain with no UI, as interleaved stereo little-endian float64.
#include "../dsp/D8Gen.h"
#include "../dsp/D8Brain.h"
#include "../dsp/D8Params.h"
#include "nlohmann/json.hpp"
#include <algorithm>
#include <cmath>
#include <cstdio>
#include <fstream>
#include <string>
#include <vector>

using json = nlohmann::json;

static double hostBeat(const json& sc, double fs, long i, bool& playing)
{
  playing = false;
  if (!sc.contains("transport")) return 0;
  const json& t = sc["transport"];
  if (!t.value("playing", false)) return 0;
  if (t.contains("stopAt") && i >= std::lround(t["stopAt"].get<double>() * fs)) return 0;
  playing = true;
  double b = t.value("startPpq", 0.0) + (i * t["bpm"].get<double>()) / (60 * fs);
  if (t.contains("loop")) { double a = t["loop"][0], z = t["loop"][1]; if (b >= z) b = a + std::fmod(b - a, z - a); }
  return b;
}
static int keyIndex(const std::string& k) { for (int i = 0; i < kNumParams; i++) if (k == kD8Params[i].key) return i; return -1; }

int main(int argc, char** argv)
{
  if (argc < 3) { std::fprintf(stderr, "usage: d8-render <scenario.json> <out.f64>\n"); return 2; }
  std::ifstream in(argv[1]); if (!in) { std::fprintf(stderr, "cannot read %s\n", argv[1]); return 1; }
  json sc = json::parse(in);
  const double fs = sc["fs"]; const long n = std::lround(sc["seconds"].get<double>() * fs);
  const json set = sc.value("settings", json::object());

  static D8Gen e;   // big (delay lines): not on the stack
  D8Brain brain(e);
  for (int i = 0; i < kNumParams; i++) if (set.contains(kD8Params[i].key)) brain.setParam(i, set[kD8Params[i].key].get<double>());
  brain.reset(fs);
  if (sc.contains("pattern"))   // bars beyond the scenario's repeat it (the device's loadPattern)
  {
    const json& bars = sc["pattern"]; unsigned char p[kD8PatLen];
    for (int b = 0; b < kD8Bars; b++) for (int v = 0; v < kD8Voices; v++) for (int s = 0; s < kD8Steps; s++) p[(b * kD8Voices + v) * kD8Steps + s] = (unsigned char) bars[b % bars.size()][v][s].get<int>();
    brain.setPattern(p);
  }
  e.set("tempo", sc.contains("transport") ? sc["transport"]["bpm"].get<double>() : 120.0);

  struct Ev { long at; json j; };
  std::vector<Ev> evs;
  if (sc.contains("events")) for (const json& j : sc["events"]) evs.push_back({ std::lround(j["t"].get<double>() * fs), j });
  std::stable_sort(evs.begin(), evs.end(), [](const Ev& x, const Ev& y) { return x.at < y.at; });

  std::vector<double> out(n * 2);
  size_t ev = 0; double playing = -1, inp[1] = { 0 }, o[2];
  for (long i = 0; i < n; i++)
  {
    while (ev < evs.size() && evs[ev].at == i)
    {
      const json& j = evs[ev++].j;
      if (j.contains("on")) brain.noteOn(j["on"].get<int>(), j.value("vel", 100));
      else if (j.contains("set")) for (auto it = j["set"].begin(); it != j["set"].end(); ++it) { int k = keyIndex(it.key()); if (k >= 0) brain.setParam(k, it.value().get<double>()); }
      else if (j.contains("tempo")) e.set("tempo", j["tempo"].get<double>());
    }
    bool pl; double b = hostBeat(sc, fs, i, pl);
    const double p = pl ? 1 : 0;
    if (p != playing) { e.set("tplay", p); playing = p; }
    inp[0] = 0;
    if (pl) { e.set("tpos", b); inp[0] = b - std::floor(b); }
    e.tick(inp, o); out[i * 2] = o[0]; out[i * 2 + 1] = o[1];
  }
  std::FILE* f = std::fopen(argv[2], "wb"); if (!f) { std::fprintf(stderr, "cannot write %s\n", argv[2]); return 1; }
  std::fwrite(out.data(), sizeof(double), out.size(), f); std::fclose(f);
  return 0;
}
