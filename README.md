<div align="center">

<img src="docs/banner.png" alt="STS-808 — Analog-style drum machine with a step sequencer and a groove generator" width="100%">

<p>
<a href="https://github.com/STS-LABS-PROJECTS/sts-808/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/STS-LABS-PROJECTS/sts-808?style=flat-square&label=release&color=ff5a48&labelColor=15191c"></a>
<a href="LICENSE"><img alt="Licence: GPL-3.0-or-later" src="https://img.shields.io/badge/license-GPL--3.0--or--later-ff5a48?style=flat-square&labelColor=15191c"></a>
<img alt="Formats: VST3 and CLAP" src="https://img.shields.io/badge/formats-VST3%20%C2%B7%20CLAP-ff5a48?style=flat-square&labelColor=15191c">
<img alt="Windows 10 / 11, 64-bit" src="https://img.shields.io/badge/Windows-10%20%2F%2011%20%C2%B7%2064--bit-ff5a48?style=flat-square&labelColor=15191c">
<a href="https://github.com/STS-LABS-PROJECTS/sts-808/releases"><img alt="Downloads" src="https://img.shields.io/github/downloads/STS-LABS-PROJECTS/sts-808/total?style=flat-square&color=ff5a48&labelColor=15191c"></a>
</p>

<b>
<a href="https://github.com/STS-LABS-PROJECTS/sts-808/releases/latest">Download</a> ·
<a href="#install">Install</a> ·
<a href="#quick-start">Quick start</a> ·
<a href="#sound-engine">Sound engine</a> ·
<a href="docs/PARAMETERS.md">Parameters</a> ·
<a href="docs/PRESETS.md">Presets</a> ·
<a href="#build-from-source">Build</a>
</b>

</div>

<br>

A sixteen-voice analog-style drum machine: deep bass drum, snappy snare, toms, congas, rim shot, claves, hand clap, maracas, cowbell, cymbal and hats, each with its own tune, tone, decay and drive. A step sequencer with accents and flams, and a generator that writes grooves in twelve styles.

**STS-808** is a free, open-source VST3 / CLAP instrument for Windows by **STS LABS by Stereotape Syndicate** — the full
source, the interface and the build scripts are all here.

<p align="center"><img src="docs/screenshot.png" alt="STS-808's interface" width="100%"></p>

## Highlights

- 16 voices: bass drum, snare, low / mid / high tom, low / mid / high conga, rim shot, claves, hand clap, maracas, cowbell, cymbal, open and closed hat
- Per voice: tune, tone or snappy, decay, drive, level, pan, delay and reverb sends, mute and solo
- Step sequencer up to four bars: accents, flams, ghost notes, repeats inside a step, swing; follows the host transport
- Groove generator in twelve styles (house, tech house, techno, psy trance, nu disco, bossa nova, samba, pop, rock, synthwave, Miami bass, funk carioca) and an EVOLVE mode that varies a playing groove bar by bar
- Patterns as MIDI (drag onto a track or save a .mid); every voice also plays from MIDI notes

## At a glance

| **Type** | Analog-style drum machine |
|:--|:--|
| **Voices** | 16 instruments, all synthesized — no samples |
| **Instruments** | Bass drum, snare, three toms, three congas, rim shot, claves, hand clap, maracas, cowbell, cymbal, open and closed hat |
| **Per voice** | Tune, tone or snappy, decay, drive, level, pan, delay and reverb sends, mute, solo |
| **Master** | Delay (ping-pong) and reverb returns → bus drive → glue compressor → lo-fi |
| **Sequencer** | Up to four bars of 16 steps — accents, flams, repeats inside a step, swing; follows the host |
| **Groove generator** | Twelve styles, and EVOLVE: a groove that changes bar by bar |
| **Factory sounds** | 36 in 8 banks, plus a User bank of your own |
| **Parameters** | 207, all automatable; the whole state is saved with your project |
| **Formats** | VST3 and CLAP — Windows 10 / 11, 64-bit |
| **Interface** | Scalable 75 – 200 %, undo / redo, tooltips, a preset browser with search |
| **Licence** | Free and open source — GPL-3.0-or-later |

## Sound engine

```mermaid
%%{init: {"theme":"base","themeVariables":{"background":"#121518","primaryColor":"#181c20","primaryTextColor":"#f1ede4","primaryBorderColor":"#ff5a48","lineColor":"#ff5a48","secondaryColor":"#181c20","tertiaryColor":"#121518","clusterBkg":"#0f1215","clusterBorder":"#3a4048","edgeLabelBackground":"#121518","fontSize":"14px"}}}%%
flowchart LR
  SEQ["Step sequencer<br/>or MIDI notes"]:::io --> V["16 synthesized voices<br/>bass drum · snare · toms · congas · rim shot · claves<br/>clap · maracas · cowbell · cymbal · hats"]
  GEN["Groove generator<br/>12 styles · EVOLVE"]:::mod -.-> SEQ
  V --> MIX["Mixer<br/>level · pan · mute · solo"]
  V -.->|"send"| DLY["Delay"]
  V -.->|"send"| REV["Reverb"]
  DLY --> MIX
  REV --> MIX
  MIX --> BUS["Bus drive → Glue → Lo-fi"] --> OUT(["Output"]):::io
  classDef mod fill:#121518,stroke:#5d6570,color:#c9c4ba,stroke-dasharray:4 3
  classDef io fill:#ff5a48,stroke:#ff5a48,color:#111111
```

<sub>Solid lines carry the sound; dashed lines are modulation.</sub>

`dsp/D8Gen.cpp` holds the whole sound: every voice synthesized sample by sample (no recorded samples), with a built-in delay and reverb.
It was written in GenExpr (the gen~ language) for the instrument's Max for Live version and translated to C++ by our own translator.
The C++ is now the source: edit it directly, and `node test/smoke.mjs` tells you whether the sound moved.

## Presets

36 factory sounds in 8 banks — sounds only: loading one never touches your pattern:

| Bank | Sounds | A few of them |
|:--|--:|:--|
| Classic | 6 | Long Boom · Tight Box · Bright Studio · Warm Tape |
| House | 5 | Chicago Jack · Deep Garage · Disco Loft · Warehouse Rave |
| Techno | 5 | Detroit Steel · Berlin Rumble · Dub Chamber · Hard Groove |
| Electro | 5 | Planet Box · Miami Sub · Freestyle Night · Robot Cowbell |
| Hip-Hop | 4 | Boom Room · Dusty Crate · G-Funk Whine · Bedroom Tape |
| Trap | 4 | Sub Slide · Atlanta Snap · Memphis Cowbell · Drill Night |
| Pop | 3 | Gated Eighties · Neon Drive · Bedroom R&B |
| Odd | 4 | Tin Can · Deep Sea · Broken Circuit · Echo Canyon |

The full list is in [docs/PRESETS.md](docs/PRESETS.md). The save button keeps a sound in your **User** bank;
**LOAD** imports a bank (`.json`) as a bank of its own and **EXPORT** saves the bank on show, so sounds travel between
computers and people. Saved patterns are kept apart from sounds, in their own file.

## Install

**You need:** Windows 10 or 11 (64-bit), a host that loads VST3 or CLAP instruments (tested in Ableton Live and REAPER), and
the Microsoft Edge WebView2 Runtime — already part of Windows 11; on Windows 10 get it from
[Microsoft](https://developer.microsoft.com/microsoft-edge/webview2/) if the plug-in window stays empty.

1. Download `STS-808-<version>-win64.zip` from [Releases](https://github.com/STS-LABS-PROJECTS/sts-808/releases) and unzip it.
2. **VST3:** copy the `STS-808.vst3` folder into `C:\Program Files\Common Files\VST3\`.
3. **CLAP:** copy `STS-808.clap` **and** the `STS-808-web` folder, side by side, into `C:\Program Files\Common Files\CLAP\`
   (or, without admin rights, `%LOCALAPPDATA%\Programs\Common\CLAP\`). The plug-in loads its interface from that folder.
4. Rescan plug-ins in your host and put **STS-808** on an instrument / MIDI track.

Your files — the User bank, imported banks and saved patterns — live in `Documents\STS LABS\STS-808\`.
To uninstall, delete what you copied (and that folder, if you want your sounds gone too).

<details>
<summary><b>Troubleshooting</b></summary>

<br>

| Problem | Fix |
|:--|:--|
| The window opens empty or white | Install the [WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/) (Evergreen), then reopen the plug-in. |
| The host does not list STS-808 | Check the folder (step 2 or 3), then rescan. For CLAP, `STS-808-web` must sit next to `STS-808.clap`. |
| A new build will not install | Close the host first: Windows keeps a loaded plug-in file locked. |
| My computer keyboard stops playing the host | It should not: keys the plug-in does not use go on to the host while its window has focus. Click the host's window and try again, and tell us in an issue. |
| macOS or Linux? | Not yet: the editor uses WebView2 and Windows file dialogs. The engine and the interface are portable — ports are welcome. |

</details>

## Quick start

1. **Play.** Load STS-808 on an instrument track and play it from a MIDI keyboard or your host's computer keyboard — or switch the sequencer on and press play in your host.
2. **Browse.** Step through the sounds with **‹ ›** in the header, or click the sound's name to open the browser (search, categories, every bank).
3. **Shape.** Drag any knob; the five controls on the band are shortcuts to the parameters you use most (right-click one to choose).
4. **Keep it.** The save button stores your sound in the User bank under a name.
5. **Learn.** The **?** button shows every shortcut and the interface scale.

| To… | Do this |
|:--|:--|
| Fine adjustment | Shift + drag |
| Back to default | double-click a control |
| Type a value | click the value under a knob |
| More options | right-click a control |
| Undo · redo | Ctrl+Z · Ctrl+Shift+Z (or Ctrl+Y) |
| Close a panel | Esc |
| Hear a voice | click its pad (higher on the pad = harder) |
| Steps | click: on · accent · off — Shift+click: flam and the sub-steps — drag across to paint |

## Build from source

### What you need

| Tool | Notes |
|:--|:--|
| Windows 10 / 11, 64-bit | the plug-in code is Windows-only for now (WebView2 editor, Windows file dialogs) |
| [Visual Studio 2022](https://visualstudio.microsoft.com/downloads/) | Community or Build Tools, with the **Desktop development with C++** workload |
| [CMake](https://cmake.org/download/) 3.14+ | the one inside Visual Studio works |
| [Git](https://git-scm.com/download/win) | to clone the code and its submodule |
| [Node.js](https://nodejs.org) 18+ | builds the interface (`ui/` → `web/`); no npm packages are needed |

### 1 · Get the code

```powershell
git clone --recursive https://github.com/STS-LABS-PROJECTS/sts-808.git
cd sts-808
```

[iPlug2](https://iplug2.github.io), the plug-in framework, comes in as a submodule at `external/iPlug2`
(cloned without `--recursive`? run `git submodule update --init`).

### 2 · Get the plug-in SDKs (once)

```powershell
powershell -ExecutionPolicy Bypass -File scripts\setup.ps1
```

This clones the [VST3 SDK](https://steinbergmedia.github.io/vst3_dev_portal/) (`v3.8.1_build_84`) and the
[CLAP SDK](https://github.com/free-audio/clap) (`1.2.10`) with clap-helpers into `external\iPlug2\Dependencies\IPlug\`.
The [WebView2 SDK](https://developer.microsoft.com/microsoft-edge/webview2/) and WIL are downloaded by CMake the first time it configures.

### 3 · Build

```powershell
powershell -ExecutionPolicy Bypass -File scripts\build.ps1
```

It builds the interface, then the VST3, the CLAP and the command-line renderer, in Release. You get, in `build\out\`:

| File | What it is |
|:--|:--|
| `STS-808.vst3\` | the VST3 bundle (the interface is inside, in `Contents\Resources\web`) |
| `STS-808.clap` + `STS-808-web\` | the CLAP plug-in and its interface |
| `d8-render.exe` | the engine alone, for tests (see below) |

<details>
<summary>Step by step, without the script</summary>

<br>

```powershell
node ui/build.mjs
cmake -S . -B build -G "Visual Studio 17 2022" -A x64 -DIGRAPHICS_RENDERER=GL2 -DIPLUG_DEPLOY_PLUGINS=OFF
cmake --build build --config Release --target STS-808-vst3
cmake --build build --config Release --target STS-808-clap
cmake --build build --config Release --target d8-render
```

Build the targets one after the other, not in parallel: the VST3 and CLAP targets share intermediate files.
Already have iPlug2 with its SDKs somewhere else? Add `-DIPLUG2_DIR=C:/path/to/iPlug2` to the configure line
(or `-IPlug2Dir C:\path\to\iPlug2` to `build.ps1`).

</details>

### 4 · Install your build

```powershell
powershell -ExecutionPolicy Bypass -File scripts\install.ps1
```

Copies the CLAP (and its `STS-808-web` folder) to `%LOCALAPPDATA%\Programs\Common\CLAP\STS LABS\` and the VST3 to
`C:\Program Files\Common Files\VST3\STS LABS\` (Windows asks for admin rights for this one). Close your host first.

### 5 · Test

```powershell
node test/smoke.mjs
```

Renders the 17 scenarios in `test/scenarios/` with `build\out\d8-render.exe` and compares each one with
`test/expected.json` (length, RMS and peak, within 0.01 dB). If it passes, the sound did not move.

<details>
<summary>The scenario format and the renderer</summary>

<br>

A scenario is a small JSON file — sample rate, length, parameter settings (by key, in the parameter's own units: see
`dsp/D8Params.h`) and timed events, e.g. `test/scenarios/delay-tempo.json`:

```json
{
  "fs": 48000,
  "seconds": 2.5,
  "settings": {"sdsd":100,"dlyfb":50},
  "events": [
    {"t":0.02,"on":37},
    {"t":0.9,"tempo":90},
    {"t":1,"on":37},
    {"t":1.8,"tempo":160}
  ]
}
```

Events (`t` in seconds): `on` with `vel` (note on), `set` (`{ "parameter": value }`), `tempo` (BPM). Also: `transport` (the host's play state: `playing`, `bpm`, `startPpq`, `loop`, `stopAt`), `pattern` (the step pattern).
Run the tool by hand with `d8-render.exe <scenario.json> <out.f64>`: it writes raw little-endian float64 samples
(layout at the top of `tools/d8-render.cpp`), handy for comparing builds or plotting.

</details>

## How it works

```mermaid
%%{init: {"theme":"base","themeVariables":{"primaryColor":"#181c20","primaryTextColor":"#f1ede4","primaryBorderColor":"#ff5a48","lineColor":"#ff5a48","edgeLabelBackground":"#121518","fontSize":"14px"}}}%%
flowchart LR
  HOST(["Your host<br/>VST3 · CLAP"]) <-->|"audio · MIDI · parameters · state"| PLUG["STS808.cpp<br/>iPlug2"]
  PLUG --> BRAIN["D8Brain<br/>notes → voices"]
  BRAIN --> ENG["D8Gen<br/>the sound"]
  PLUG <-->|"message bridge"| UI["Interface<br/>WebView2 · web/"]
  ENG -.->|"meters · scope"| UI
```

- **Plug-in** — `STS808.cpp` on [iPlug2](https://iplug2.github.io): parameters, MIDI, state and the editor window.
  The editor is a WebView2 page (`web/`) that talks to the plug-in through iPlug2's message bridge (`ui/shim/bridge.js`).
- **Engine** — `dsp/D8Gen.cpp`: the sound, sample by sample (see [Sound engine](#sound-engine)).
- **Note handling** — `dsp/D8Brain.cpp`: MIDI notes to voices, each voice's level, pan, mute and solo, and the pattern the engine's sequencer plays — what the plug-in must do while its editor is closed.
- **Parameters** — `dsp/D8Params.h`: the host's parameter list. Its order *is* the parameter ids: add at the end, never
  reorder, or saved projects will load wrong. `ui/params.json` lists the same parameters for the interface.
  Reference: [docs/PARAMETERS.md](docs/PARAMETERS.md).
- **Interface** — plain JavaScript on a 2D canvas, no framework and no bundler: `ui/src/` holds the device's code and the
  STS plug-in layer; motion is GSAP. `node ui/build.mjs` writes `web/`.

## Further reading

A few good places to learn how sounds like these are made:

- [Practical Bass Drum Synthesis](https://www.soundonsound.com/techniques/practical-bass-drum-synthesis) — Gordon Reid, Sound On Sound
- [Practical Snare Drum Synthesis](https://www.soundonsound.com/techniques/practical-snare-drum-synthesis) — Gordon Reid, Sound On Sound
- [Practical Cymbal Synthesis](https://www.soundonsound.com/techniques/practical-cymbal-synthesis) — Gordon Reid, Sound On Sound
- [The Art of VA Filter Design](https://www.dsprelated.com/showabstract/3910.php) — Vadim Zavalishin (free book)
- [Groove MIDI Dataset](https://magenta.tensorflow.org/datasets/groove) — Google Magenta (CC BY 4.0)

Building plug-ins: [iPlug2](https://iplug2.github.io) · [VST3 developer portal](https://steinbergmedia.github.io/vst3_dev_portal/) ·
[CLAP](https://github.com/free-audio/clap) · [WebView2](https://developer.microsoft.com/microsoft-edge/webview2/).

## Project layout

```
STS808.cpp / .h           the plug-in (iPlug2)
config.h                  name, ids, version, channels
dsp/                      D8Brain, D8Gen, D8Params
shared/                   Windows helpers (file dialogs, keys, MIDI drag and drop)
ui/src/                   the interface source
ui/shim/                  the bridge between the interface and the plug-in
ui/vendor/                third-party script (with licences)
ui/fonts/                 fonts (with licences)
ui/build.mjs              builds web/ from ui/
tools/d8-render.cpp       the engine on the command line
test/                     scenarios, expected numbers, smoke test
resources/                icon and Windows version info
scripts/                  setup, build and install (PowerShell)
docs/                     banner, screenshot, parameter and preset references
```

## The STS LABS line

STS-808 is one of sixteen instruments, each in its own repository and all free:

| Instrument | Family | What it is |
|:--|:--|:--|
| [STS-ACID](https://github.com/STS-LABS-PROJECTS/sts-acid) | Bass & mono | Acid bassline synthesizer with a 16-step sequencer |
| [STS-MINI](https://github.com/STS-LABS-PROJECTS/sts-mini) | Bass & mono | Three-oscillator monophonic synthesizer |
| [STS-S101](https://github.com/STS-LABS-PROJECTS/sts-s101) | Bass & mono | One-oscillator monophonic bass and lead synthesizer |
| [STS-M20](https://github.com/STS-LABS-PROJECTS/sts-m20) | Bass & mono | Semi-modular monophonic synthesizer with a patch bay |
| [STS-SQ80](https://github.com/STS-LABS-PROJECTS/sts-sq80) | Polysynths | Eight-voice hybrid synthesizer: digital waves, analog-style filter |
| [STS-J8](https://github.com/STS-LABS-PROJECTS/sts-j8) | Polysynths | Eight-voice two-layer polysynth |
| [STS-P5](https://github.com/STS-LABS-PROJECTS/sts-p5) | Polysynths | Eight-voice polysynth with poly-mod |
| [STS-J106](https://github.com/STS-LABS-PROJECTS/sts-j106) | Polysynths | Six-voice polysynth with one oscillator per voice and a stereo chorus |
| [STS-AJ](https://github.com/STS-LABS-PROJECTS/sts-aj) | Polysynths | Six-voice polysynth with a four-stage envelope and chord memory |
| [STS-W8](https://github.com/STS-LABS-PROJECTS/sts-w8) | Polysynths | Eight-voice 8-bit wavetable synthesizer |
| [STS-DXV](https://github.com/STS-LABS-PROJECTS/sts-dxv) | FM & digital | Six-operator FM synthesizer |
| [STS-TX8](https://github.com/STS-LABS-PROJECTS/sts-tx8) | FM & digital | Four-operator FM synthesizer with eight waveforms |
| [STS-CZ1](https://github.com/STS-LABS-PROJECTS/sts-cz1) | FM & digital | Phase-distortion polysynth |
| [STS-259](https://github.com/STS-LABS-PROJECTS/sts-259) | Complex oscillator | Complex-oscillator synthesizer with a wavefolder |
| **STS-808** (this one) | Drum machines | Analog-style drum machine with a step sequencer and a groove generator |
| [STS-909](https://github.com/STS-LABS-PROJECTS/sts-909) | Drum machines | Hybrid drum machine with a step sequencer and a groove generator |

## Contributing

Issues and pull requests are welcome — bugs, ports, sounds, documentation. Start with
[CONTRIBUTING.md](CONTRIBUTING.md); the one rule that matters most: keep `node test/smoke.mjs` passing, and if a change
is *meant* to change the sound, update `test/expected.json` in the same pull request and say why.

## License

STS-808 is free software: you can redistribute it and/or modify it under the terms of the **GNU General Public License,
version 3 or later** ([LICENSE](LICENSE)), with an additional permission to combine it with GSAP
([LICENSE-EXCEPTION.md](LICENSE-EXCEPTION.md)). Third-party components and their licences:
[THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

Copyright © 2026 STS LABS by Stereotape Syndicate.

VST is a registered trademark of Steinberg Media Technologies GmbH. All other trademarks are the property of their
respective owners.

<br>

<div align="center"><sub><b>STS LABS</b> by Stereotape Syndicate · made for people who make music</sub></div>
