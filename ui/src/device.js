// STS-808 — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// STS-808 · STS LABS by Stereotape Syndicate
// made by the plugin build
var VERSION = "1.0.0";
var STS_MARK = [["M",0.5,0],["C",0.63261,0,0.75978,0.05268,0.85355,0.14645],["C",0.94732,0.24021,1,0.36739,1,0.5],["C",1,0.63261,0.94732,0.75978,0.85355,0.85355],["C",0.75978,0.94732,0.63261,1,0.5,1],["C",0.36739,1,0.24021,0.94732,0.14645,0.85355],["C",0.05268,0.75978,0,0.63261,0,0.5],["C",0,0.36739,0.05268,0.24021,0.14645,0.14645],["C",0.24021,0.05268,0.36739,0,0.5,0],["Z"],["M",0.5,0.11803],["C",0.45831,0.11803,0.41733,0.12485,0.37854,0.13786],["L",0.43927,0.31893],["C",0.41505,0.32705,0.3927,0.33996,0.37355,0.35687],["L",0.24711,0.21374],["C",0.24122,0.21894,0.23549,0.22433,0.22991,0.22991],["C",0.17643,0.28338,0.14045,0.35108,0.12565,0.42412],["L",0.31282,0.46206],["C",0.30775,0.4871,0.30775,0.5129,0.31282,0.53794],["L",0.12565,0.57588],["C",0.14045,0.64891,0.17643,0.71661,0.22991,0.77009],["C",0.23549,0.77567,0.24123,0.78106,0.24711,0.78626],["L",0.37355,0.64313],["C",0.3927,0.66004,0.41505,0.67295,0.43927,0.68107],["L",0.37854,0.86214],["C",0.41733,0.87515,0.45831,0.88197,0.5,0.88197],["C",0.54169,0.88197,0.58267,0.87515,0.62146,0.86214],["L",0.56073,0.68107],["C",0.58495,0.67295,0.6073,0.66004,0.62645,0.64313],["L",0.75289,0.78626],["C",0.75877,0.78106,0.76451,0.77567,0.77009,0.77009],["C",0.82357,0.71661,0.85955,0.64891,0.87435,0.57588],["L",0.68718,0.53794],["C",0.69225,0.5129,0.69225,0.4871,0.68718,0.46206],["L",0.87435,0.42412],["C",0.85955,0.35108,0.82357,0.28338,0.77009,0.22991],["C",0.76451,0.22433,0.75877,0.21894,0.75289,0.21374],["L",0.62645,0.35687],["C",0.6073,0.33996,0.58495,0.32705,0.56073,0.31893],["L",0.62146,0.13786],["C",0.58267,0.12485,0.54168,0.11803,0.5,0.11803],["Z"]];
var D = {"VOICES":16,"STEPS":16,"BARS":4,"KEYS":["bd","sd","lt","mt","ht","lc","mc","hc","rs","cl","cp","ma","cb","cy","oh","ch"],"VT_STRIDE":2,"M_VOICE":0,"M_STEP":16,"M_STEPN":17,"M_FS":18,"M_L":19,"M_R":20,"M_GR":21,"M_SCPOS":22,"M_SCN":23,"SCOPE":32,"SCOPE_LEN":240,"PAT_LEN":1024};
var PARAMS = [{"k":"bdtu","n":"Bass Drum Tune","s":"BD Tune","type":"float","min":-50,"max":50,"init":0,"gen":"bdtu","scale":0.02,"unit":"st"},{"k":"bdto","n":"Bass Drum Click","s":"BD Click","type":"float","min":0,"max":100,"init":30,"gen":"bdto","scale":0.01,"unit":"pct"},{"k":"bddc","n":"Bass Drum Decay","s":"BD Decay","type":"float","min":0,"max":100,"init":45,"gen":"bddc","scale":0.01,"unit":"pct"},{"k":"bdsn","n":"Bass Drum Punch","s":"BD Punch","type":"float","min":0,"max":100,"init":42,"gen":"bdsn","scale":0.01,"unit":"pct"},{"k":"bddr","n":"Bass Drum Drive","s":"BD Drive","type":"float","min":0,"max":100,"init":0,"gen":"bddr","scale":0.01,"unit":"pct"},{"k":"bdlv","n":"Bass Drum Level","s":"BD Level","type":"float","min":0,"max":100,"init":80,"gen":null,"scale":0.01,"unit":"pct"},{"k":"bdpn","n":"Bass Drum Pan","s":"BD Pan","type":"float","min":-50,"max":50,"init":0,"gen":null,"scale":1,"unit":"pan"},{"k":"bdsd","n":"Bass Drum Delay Send","s":"BD Delay","type":"float","min":0,"max":100,"init":0,"gen":"bdsd","scale":0.01,"unit":"pct"},{"k":"bdsr","n":"Bass Drum Reverb Send","s":"BD Reverb","type":"float","min":0,"max":100,"init":0,"gen":"bdsr","scale":0.01,"unit":"pct"},{"k":"bdmu","n":"Bass Drum Mute","s":"BD Mute","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"bdso","n":"Bass Drum Solo","s":"BD Solo","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"sdtu","n":"Snare Drum Tune","s":"SD Tune","type":"float","min":-50,"max":50,"init":0,"gen":"sdtu","scale":0.02,"unit":"st"},{"k":"sdto","n":"Snare Drum Tone","s":"SD Tone","type":"float","min":0,"max":100,"init":50,"gen":"sdto","scale":0.01,"unit":"pct"},{"k":"sddc","n":"Snare Drum Decay","s":"SD Decay","type":"float","min":0,"max":100,"init":45,"gen":"sddc","scale":0.01,"unit":"pct"},{"k":"sdsn","n":"Snare Drum Snappy","s":"SD Snappy","type":"float","min":0,"max":100,"init":50,"gen":"sdsn","scale":0.01,"unit":"pct"},{"k":"sddr","n":"Snare Drum Drive","s":"SD Drive","type":"float","min":0,"max":100,"init":0,"gen":"sddr","scale":0.01,"unit":"pct"},{"k":"sdlv","n":"Snare Drum Level","s":"SD Level","type":"float","min":0,"max":100,"init":72,"gen":null,"scale":0.01,"unit":"pct"},{"k":"sdpn","n":"Snare Drum Pan","s":"SD Pan","type":"float","min":-50,"max":50,"init":0,"gen":null,"scale":1,"unit":"pan"},{"k":"sdsd","n":"Snare Drum Delay Send","s":"SD Delay","type":"float","min":0,"max":100,"init":0,"gen":"sdsd","scale":0.01,"unit":"pct"},{"k":"sdsr","n":"Snare Drum Reverb Send","s":"SD Reverb","type":"float","min":0,"max":100,"init":0,"gen":"sdsr","scale":0.01,"unit":"pct"},{"k":"sdmu","n":"Snare Drum Mute","s":"SD Mute","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"sdso","n":"Snare Drum Solo","s":"SD Solo","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"lttu","n":"Low Tom Tune","s":"LT Tune","type":"float","min":-50,"max":50,"init":0,"gen":"lttu","scale":0.02,"unit":"st"},{"k":"ltto","n":"Low Tom Tone","s":"LT Tone","type":"float","min":0,"max":100,"init":35,"gen":"ltto","scale":0.01,"unit":"pct"},{"k":"ltdc","n":"Low Tom Decay","s":"LT Decay","type":"float","min":0,"max":100,"init":45,"gen":"ltdc","scale":0.01,"unit":"pct"},{"k":"ltsn","n":"Low Tom Noise","s":"LT Noise","type":"float","min":0,"max":100,"init":40,"gen":"ltsn","scale":0.01,"unit":"pct"},{"k":"ltdr","n":"Low Tom Drive","s":"LT Drive","type":"float","min":0,"max":100,"init":0,"gen":"ltdr","scale":0.01,"unit":"pct"},{"k":"ltlv","n":"Low Tom Level","s":"LT Level","type":"float","min":0,"max":100,"init":66,"gen":null,"scale":0.01,"unit":"pct"},{"k":"ltpn","n":"Low Tom Pan","s":"LT Pan","type":"float","min":-50,"max":50,"init":-12,"gen":null,"scale":1,"unit":"pan"},{"k":"ltsd","n":"Low Tom Delay Send","s":"LT Delay","type":"float","min":0,"max":100,"init":0,"gen":"ltsd","scale":0.01,"unit":"pct"},{"k":"ltsr","n":"Low Tom Reverb Send","s":"LT Reverb","type":"float","min":0,"max":100,"init":0,"gen":"ltsr","scale":0.01,"unit":"pct"},{"k":"ltmu","n":"Low Tom Mute","s":"LT Mute","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"ltso","n":"Low Tom Solo","s":"LT Solo","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"mttu","n":"Mid Tom Tune","s":"MT Tune","type":"float","min":-50,"max":50,"init":0,"gen":"mttu","scale":0.02,"unit":"st"},{"k":"mtto","n":"Mid Tom Tone","s":"MT Tone","type":"float","min":0,"max":100,"init":35,"gen":"mtto","scale":0.01,"unit":"pct"},{"k":"mtdc","n":"Mid Tom Decay","s":"MT Decay","type":"float","min":0,"max":100,"init":45,"gen":"mtdc","scale":0.01,"unit":"pct"},{"k":"mtsn","n":"Mid Tom Noise","s":"MT Noise","type":"float","min":0,"max":100,"init":40,"gen":"mtsn","scale":0.01,"unit":"pct"},{"k":"mtdr","n":"Mid Tom Drive","s":"MT Drive","type":"float","min":0,"max":100,"init":0,"gen":"mtdr","scale":0.01,"unit":"pct"},{"k":"mtlv","n":"Mid Tom Level","s":"MT Level","type":"float","min":0,"max":100,"init":66,"gen":null,"scale":0.01,"unit":"pct"},{"k":"mtpn","n":"Mid Tom Pan","s":"MT Pan","type":"float","min":-50,"max":50,"init":0,"gen":null,"scale":1,"unit":"pan"},{"k":"mtsd","n":"Mid Tom Delay Send","s":"MT Delay","type":"float","min":0,"max":100,"init":0,"gen":"mtsd","scale":0.01,"unit":"pct"},{"k":"mtsr","n":"Mid Tom Reverb Send","s":"MT Reverb","type":"float","min":0,"max":100,"init":0,"gen":"mtsr","scale":0.01,"unit":"pct"},{"k":"mtmu","n":"Mid Tom Mute","s":"MT Mute","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"mtso","n":"Mid Tom Solo","s":"MT Solo","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"httu","n":"Hi Tom Tune","s":"HT Tune","type":"float","min":-50,"max":50,"init":0,"gen":"httu","scale":0.02,"unit":"st"},{"k":"htto","n":"Hi Tom Tone","s":"HT Tone","type":"float","min":0,"max":100,"init":35,"gen":"htto","scale":0.01,"unit":"pct"},{"k":"htdc","n":"Hi Tom Decay","s":"HT Decay","type":"float","min":0,"max":100,"init":45,"gen":"htdc","scale":0.01,"unit":"pct"},{"k":"htsn","n":"Hi Tom Noise","s":"HT Noise","type":"float","min":0,"max":100,"init":40,"gen":"htsn","scale":0.01,"unit":"pct"},{"k":"htdr","n":"Hi Tom Drive","s":"HT Drive","type":"float","min":0,"max":100,"init":0,"gen":"htdr","scale":0.01,"unit":"pct"},{"k":"htlv","n":"Hi Tom Level","s":"HT Level","type":"float","min":0,"max":100,"init":66,"gen":null,"scale":0.01,"unit":"pct"},{"k":"htpn","n":"Hi Tom Pan","s":"HT Pan","type":"float","min":-50,"max":50,"init":12,"gen":null,"scale":1,"unit":"pan"},{"k":"htsd","n":"Hi Tom Delay Send","s":"HT Delay","type":"float","min":0,"max":100,"init":0,"gen":"htsd","scale":0.01,"unit":"pct"},{"k":"htsr","n":"Hi Tom Reverb Send","s":"HT Reverb","type":"float","min":0,"max":100,"init":0,"gen":"htsr","scale":0.01,"unit":"pct"},{"k":"htmu","n":"Hi Tom Mute","s":"HT Mute","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"htso","n":"Hi Tom Solo","s":"HT Solo","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"lctu","n":"Low Conga Tune","s":"LC Tune","type":"float","min":-50,"max":50,"init":0,"gen":"lctu","scale":0.02,"unit":"st"},{"k":"lcto","n":"Low Conga Tone","s":"LC Tone","type":"float","min":0,"max":100,"init":30,"gen":"lcto","scale":0.01,"unit":"pct"},{"k":"lcdc","n":"Low Conga Decay","s":"LC Decay","type":"float","min":0,"max":100,"init":40,"gen":"lcdc","scale":0.01,"unit":"pct"},{"k":"lcsn","n":"Low Conga Slap","s":"LC Slap","type":"float","min":0,"max":100,"init":35,"gen":"lcsn","scale":0.01,"unit":"pct"},{"k":"lcdr","n":"Low Conga Drive","s":"LC Drive","type":"float","min":0,"max":100,"init":0,"gen":"lcdr","scale":0.01,"unit":"pct"},{"k":"lclv","n":"Low Conga Level","s":"LC Level","type":"float","min":0,"max":100,"init":66,"gen":null,"scale":0.01,"unit":"pct"},{"k":"lcpn","n":"Low Conga Pan","s":"LC Pan","type":"float","min":-50,"max":50,"init":14,"gen":null,"scale":1,"unit":"pan"},{"k":"lcsd","n":"Low Conga Delay Send","s":"LC Delay","type":"float","min":0,"max":100,"init":0,"gen":"lcsd","scale":0.01,"unit":"pct"},{"k":"lcsr","n":"Low Conga Reverb Send","s":"LC Reverb","type":"float","min":0,"max":100,"init":0,"gen":"lcsr","scale":0.01,"unit":"pct"},{"k":"lcmu","n":"Low Conga Mute","s":"LC Mute","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"lcso","n":"Low Conga Solo","s":"LC Solo","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"mctu","n":"Mid Conga Tune","s":"MC Tune","type":"float","min":-50,"max":50,"init":0,"gen":"mctu","scale":0.02,"unit":"st"},{"k":"mcto","n":"Mid Conga Tone","s":"MC Tone","type":"float","min":0,"max":100,"init":30,"gen":"mcto","scale":0.01,"unit":"pct"},{"k":"mcdc","n":"Mid Conga Decay","s":"MC Decay","type":"float","min":0,"max":100,"init":40,"gen":"mcdc","scale":0.01,"unit":"pct"},{"k":"mcsn","n":"Mid Conga Slap","s":"MC Slap","type":"float","min":0,"max":100,"init":35,"gen":"mcsn","scale":0.01,"unit":"pct"},{"k":"mcdr","n":"Mid Conga Drive","s":"MC Drive","type":"float","min":0,"max":100,"init":0,"gen":"mcdr","scale":0.01,"unit":"pct"},{"k":"mclv","n":"Mid Conga Level","s":"MC Level","type":"float","min":0,"max":100,"init":66,"gen":null,"scale":0.01,"unit":"pct"},{"k":"mcpn","n":"Mid Conga Pan","s":"MC Pan","type":"float","min":-50,"max":50,"init":6,"gen":null,"scale":1,"unit":"pan"},{"k":"mcsd","n":"Mid Conga Delay Send","s":"MC Delay","type":"float","min":0,"max":100,"init":0,"gen":"mcsd","scale":0.01,"unit":"pct"},{"k":"mcsr","n":"Mid Conga Reverb Send","s":"MC Reverb","type":"float","min":0,"max":100,"init":0,"gen":"mcsr","scale":0.01,"unit":"pct"},{"k":"mcmu","n":"Mid Conga Mute","s":"MC Mute","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"mcso","n":"Mid Conga Solo","s":"MC Solo","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"hctu","n":"Hi Conga Tune","s":"HC Tune","type":"float","min":-50,"max":50,"init":0,"gen":"hctu","scale":0.02,"unit":"st"},{"k":"hcto","n":"Hi Conga Tone","s":"HC Tone","type":"float","min":0,"max":100,"init":30,"gen":"hcto","scale":0.01,"unit":"pct"},{"k":"hcdc","n":"Hi Conga Decay","s":"HC Decay","type":"float","min":0,"max":100,"init":40,"gen":"hcdc","scale":0.01,"unit":"pct"},{"k":"hcsn","n":"Hi Conga Slap","s":"HC Slap","type":"float","min":0,"max":100,"init":35,"gen":"hcsn","scale":0.01,"unit":"pct"},{"k":"hcdr","n":"Hi Conga Drive","s":"HC Drive","type":"float","min":0,"max":100,"init":0,"gen":"hcdr","scale":0.01,"unit":"pct"},{"k":"hclv","n":"Hi Conga Level","s":"HC Level","type":"float","min":0,"max":100,"init":66,"gen":null,"scale":0.01,"unit":"pct"},{"k":"hcpn","n":"Hi Conga Pan","s":"HC Pan","type":"float","min":-50,"max":50,"init":-6,"gen":null,"scale":1,"unit":"pan"},{"k":"hcsd","n":"Hi Conga Delay Send","s":"HC Delay","type":"float","min":0,"max":100,"init":0,"gen":"hcsd","scale":0.01,"unit":"pct"},{"k":"hcsr","n":"Hi Conga Reverb Send","s":"HC Reverb","type":"float","min":0,"max":100,"init":0,"gen":"hcsr","scale":0.01,"unit":"pct"},{"k":"hcmu","n":"Hi Conga Mute","s":"HC Mute","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"hcso","n":"Hi Conga Solo","s":"HC Solo","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"rstu","n":"Rim Shot Tune","s":"RS Tune","type":"float","min":-50,"max":50,"init":0,"gen":"rstu","scale":0.02,"unit":"st"},{"k":"rsto","n":"Rim Shot Tone","s":"RS Tone","type":"float","min":0,"max":100,"init":50,"gen":"rsto","scale":0.01,"unit":"pct"},{"k":"rsdc","n":"Rim Shot Decay","s":"RS Decay","type":"float","min":0,"max":100,"init":40,"gen":"rsdc","scale":0.01,"unit":"pct"},{"k":"rssn","n":"Rim Shot Hard","s":"RS Hard","type":"float","min":0,"max":100,"init":45,"gen":"rssn","scale":0.01,"unit":"pct"},{"k":"rsdr","n":"Rim Shot Drive","s":"RS Drive","type":"float","min":0,"max":100,"init":0,"gen":"rsdr","scale":0.01,"unit":"pct"},{"k":"rslv","n":"Rim Shot Level","s":"RS Level","type":"float","min":0,"max":100,"init":66,"gen":null,"scale":0.01,"unit":"pct"},{"k":"rspn","n":"Rim Shot Pan","s":"RS Pan","type":"float","min":-50,"max":50,"init":8,"gen":null,"scale":1,"unit":"pan"},{"k":"rssd","n":"Rim Shot Delay Send","s":"RS Delay","type":"float","min":0,"max":100,"init":0,"gen":"rssd","scale":0.01,"unit":"pct"},{"k":"rssr","n":"Rim Shot Reverb Send","s":"RS Reverb","type":"float","min":0,"max":100,"init":0,"gen":"rssr","scale":0.01,"unit":"pct"},{"k":"rsmu","n":"Rim Shot Mute","s":"RS Mute","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"rsso","n":"Rim Shot Solo","s":"RS Solo","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"cltu","n":"Claves Tune","s":"CL Tune","type":"float","min":-50,"max":50,"init":0,"gen":"cltu","scale":0.02,"unit":"st"},{"k":"clto","n":"Claves Tone","s":"CL Tone","type":"float","min":0,"max":100,"init":20,"gen":"clto","scale":0.01,"unit":"pct"},{"k":"cldc","n":"Claves Decay","s":"CL Decay","type":"float","min":0,"max":100,"init":40,"gen":"cldc","scale":0.01,"unit":"pct"},{"k":"clsn","n":"Claves Hard","s":"CL Hard","type":"float","min":0,"max":100,"init":20,"gen":"clsn","scale":0.01,"unit":"pct"},{"k":"cldr","n":"Claves Drive","s":"CL Drive","type":"float","min":0,"max":100,"init":0,"gen":"cldr","scale":0.01,"unit":"pct"},{"k":"cllv","n":"Claves Level","s":"CL Level","type":"float","min":0,"max":100,"init":66,"gen":null,"scale":0.01,"unit":"pct"},{"k":"clpn","n":"Claves Pan","s":"CL Pan","type":"float","min":-50,"max":50,"init":-14,"gen":null,"scale":1,"unit":"pan"},{"k":"clsd","n":"Claves Delay Send","s":"CL Delay","type":"float","min":0,"max":100,"init":0,"gen":"clsd","scale":0.01,"unit":"pct"},{"k":"clsr","n":"Claves Reverb Send","s":"CL Reverb","type":"float","min":0,"max":100,"init":0,"gen":"clsr","scale":0.01,"unit":"pct"},{"k":"clmu","n":"Claves Mute","s":"CL Mute","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"clso","n":"Claves Solo","s":"CL Solo","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"cptu","n":"Hand Clap Tune","s":"CP Tune","type":"float","min":-50,"max":50,"init":0,"gen":"cptu","scale":0.02,"unit":"st"},{"k":"cpto","n":"Hand Clap Tone","s":"CP Tone","type":"float","min":0,"max":100,"init":50,"gen":"cpto","scale":0.01,"unit":"pct"},{"k":"cpdc","n":"Hand Clap Decay","s":"CP Decay","type":"float","min":0,"max":100,"init":45,"gen":"cpdc","scale":0.01,"unit":"pct"},{"k":"cpsn","n":"Hand Clap Spread","s":"CP Spread","type":"float","min":0,"max":100,"init":45,"gen":"cpsn","scale":0.01,"unit":"pct"},{"k":"cpdr","n":"Hand Clap Drive","s":"CP Drive","type":"float","min":0,"max":100,"init":0,"gen":"cpdr","scale":0.01,"unit":"pct"},{"k":"cplv","n":"Hand Clap Level","s":"CP Level","type":"float","min":0,"max":100,"init":70,"gen":null,"scale":0.01,"unit":"pct"},{"k":"cppn","n":"Hand Clap Pan","s":"CP Pan","type":"float","min":-50,"max":50,"init":0,"gen":null,"scale":1,"unit":"pan"},{"k":"cpsd","n":"Hand Clap Delay Send","s":"CP Delay","type":"float","min":0,"max":100,"init":0,"gen":"cpsd","scale":0.01,"unit":"pct"},{"k":"cpsr","n":"Hand Clap Reverb Send","s":"CP Reverb","type":"float","min":0,"max":100,"init":0,"gen":"cpsr","scale":0.01,"unit":"pct"},{"k":"cpmu","n":"Hand Clap Mute","s":"CP Mute","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"cpso","n":"Hand Clap Solo","s":"CP Solo","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"matu","n":"Maracas Tune","s":"MA Tune","type":"float","min":-50,"max":50,"init":0,"gen":"matu","scale":0.02,"unit":"st"},{"k":"mato","n":"Maracas Tone","s":"MA Tone","type":"float","min":0,"max":100,"init":50,"gen":"mato","scale":0.01,"unit":"pct"},{"k":"madc","n":"Maracas Decay","s":"MA Decay","type":"float","min":0,"max":100,"init":40,"gen":"madc","scale":0.01,"unit":"pct"},{"k":"masn","n":"Maracas Length","s":"MA Length","type":"float","min":0,"max":100,"init":30,"gen":"masn","scale":0.01,"unit":"pct"},{"k":"madr","n":"Maracas Drive","s":"MA Drive","type":"float","min":0,"max":100,"init":0,"gen":"madr","scale":0.01,"unit":"pct"},{"k":"malv","n":"Maracas Level","s":"MA Level","type":"float","min":0,"max":100,"init":60,"gen":null,"scale":0.01,"unit":"pct"},{"k":"mapn","n":"Maracas Pan","s":"MA Pan","type":"float","min":-50,"max":50,"init":18,"gen":null,"scale":1,"unit":"pan"},{"k":"masd","n":"Maracas Delay Send","s":"MA Delay","type":"float","min":0,"max":100,"init":0,"gen":"masd","scale":0.01,"unit":"pct"},{"k":"masr","n":"Maracas Reverb Send","s":"MA Reverb","type":"float","min":0,"max":100,"init":0,"gen":"masr","scale":0.01,"unit":"pct"},{"k":"mamu","n":"Maracas Mute","s":"MA Mute","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"maso","n":"Maracas Solo","s":"MA Solo","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"cbtu","n":"Cowbell Tune","s":"CB Tune","type":"float","min":-50,"max":50,"init":0,"gen":"cbtu","scale":0.02,"unit":"st"},{"k":"cbto","n":"Cowbell Tone","s":"CB Tone","type":"float","min":0,"max":100,"init":40,"gen":"cbto","scale":0.01,"unit":"pct"},{"k":"cbdc","n":"Cowbell Decay","s":"CB Decay","type":"float","min":0,"max":100,"init":45,"gen":"cbdc","scale":0.01,"unit":"pct"},{"k":"cbsn","n":"Cowbell Ring","s":"CB Ring","type":"float","min":0,"max":100,"init":40,"gen":"cbsn","scale":0.01,"unit":"pct"},{"k":"cbdr","n":"Cowbell Drive","s":"CB Drive","type":"float","min":0,"max":100,"init":0,"gen":"cbdr","scale":0.01,"unit":"pct"},{"k":"cblv","n":"Cowbell Level","s":"CB Level","type":"float","min":0,"max":100,"init":62,"gen":null,"scale":0.01,"unit":"pct"},{"k":"cbpn","n":"Cowbell Pan","s":"CB Pan","type":"float","min":-50,"max":50,"init":-10,"gen":null,"scale":1,"unit":"pan"},{"k":"cbsd","n":"Cowbell Delay Send","s":"CB Delay","type":"float","min":0,"max":100,"init":0,"gen":"cbsd","scale":0.01,"unit":"pct"},{"k":"cbsr","n":"Cowbell Reverb Send","s":"CB Reverb","type":"float","min":0,"max":100,"init":0,"gen":"cbsr","scale":0.01,"unit":"pct"},{"k":"cbmu","n":"Cowbell Mute","s":"CB Mute","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"cbso","n":"Cowbell Solo","s":"CB Solo","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"cytu","n":"Cymbal Tune","s":"CY Tune","type":"float","min":-50,"max":50,"init":0,"gen":"cytu","scale":0.02,"unit":"st"},{"k":"cyto","n":"Cymbal Tone","s":"CY Tone","type":"float","min":0,"max":100,"init":50,"gen":"cyto","scale":0.01,"unit":"pct"},{"k":"cydc","n":"Cymbal Decay","s":"CY Decay","type":"float","min":0,"max":100,"init":55,"gen":"cydc","scale":0.01,"unit":"pct"},{"k":"cysn","n":"Cymbal Attack","s":"CY Attack","type":"float","min":0,"max":100,"init":45,"gen":"cysn","scale":0.01,"unit":"pct"},{"k":"cydr","n":"Cymbal Drive","s":"CY Drive","type":"float","min":0,"max":100,"init":0,"gen":"cydr","scale":0.01,"unit":"pct"},{"k":"cylv","n":"Cymbal Level","s":"CY Level","type":"float","min":0,"max":100,"init":62,"gen":null,"scale":0.01,"unit":"pct"},{"k":"cypn","n":"Cymbal Pan","s":"CY Pan","type":"float","min":-50,"max":50,"init":12,"gen":null,"scale":1,"unit":"pan"},{"k":"cysd","n":"Cymbal Delay Send","s":"CY Delay","type":"float","min":0,"max":100,"init":0,"gen":"cysd","scale":0.01,"unit":"pct"},{"k":"cysr","n":"Cymbal Reverb Send","s":"CY Reverb","type":"float","min":0,"max":100,"init":0,"gen":"cysr","scale":0.01,"unit":"pct"},{"k":"cymu","n":"Cymbal Mute","s":"CY Mute","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"cyso","n":"Cymbal Solo","s":"CY Solo","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"ohtu","n":"Open Hat Tune","s":"OH Tune","type":"float","min":-50,"max":50,"init":0,"gen":"ohtu","scale":0.02,"unit":"st"},{"k":"ohto","n":"Open Hat Tone","s":"OH Tone","type":"float","min":0,"max":100,"init":50,"gen":"ohto","scale":0.01,"unit":"pct"},{"k":"ohdc","n":"Open Hat Decay","s":"OH Decay","type":"float","min":0,"max":100,"init":42,"gen":"ohdc","scale":0.01,"unit":"pct"},{"k":"ohsn","n":"Open Hat Attack","s":"OH Attack","type":"float","min":0,"max":100,"init":35,"gen":"ohsn","scale":0.01,"unit":"pct"},{"k":"ohdr","n":"Open Hat Drive","s":"OH Drive","type":"float","min":0,"max":100,"init":0,"gen":"ohdr","scale":0.01,"unit":"pct"},{"k":"ohlv","n":"Open Hat Level","s":"OH Level","type":"float","min":0,"max":100,"init":62,"gen":null,"scale":0.01,"unit":"pct"},{"k":"ohpn","n":"Open Hat Pan","s":"OH Pan","type":"float","min":-50,"max":50,"init":-6,"gen":null,"scale":1,"unit":"pan"},{"k":"ohsd","n":"Open Hat Delay Send","s":"OH Delay","type":"float","min":0,"max":100,"init":0,"gen":"ohsd","scale":0.01,"unit":"pct"},{"k":"ohsr","n":"Open Hat Reverb Send","s":"OH Reverb","type":"float","min":0,"max":100,"init":0,"gen":"ohsr","scale":0.01,"unit":"pct"},{"k":"ohmu","n":"Open Hat Mute","s":"OH Mute","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"ohso","n":"Open Hat Solo","s":"OH Solo","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"chtu","n":"Closed Hat Tune","s":"CH Tune","type":"float","min":-50,"max":50,"init":0,"gen":"chtu","scale":0.02,"unit":"st"},{"k":"chto","n":"Closed Hat Tone","s":"CH Tone","type":"float","min":0,"max":100,"init":50,"gen":"chto","scale":0.01,"unit":"pct"},{"k":"chdc","n":"Closed Hat Decay","s":"CH Decay","type":"float","min":0,"max":100,"init":40,"gen":"chdc","scale":0.01,"unit":"pct"},{"k":"chsn","n":"Closed Hat Attack","s":"CH Attack","type":"float","min":0,"max":100,"init":30,"gen":"chsn","scale":0.01,"unit":"pct"},{"k":"chdr","n":"Closed Hat Drive","s":"CH Drive","type":"float","min":0,"max":100,"init":0,"gen":"chdr","scale":0.01,"unit":"pct"},{"k":"chlv","n":"Closed Hat Level","s":"CH Level","type":"float","min":0,"max":100,"init":66,"gen":null,"scale":0.01,"unit":"pct"},{"k":"chpn","n":"Closed Hat Pan","s":"CH Pan","type":"float","min":-50,"max":50,"init":-6,"gen":null,"scale":1,"unit":"pan"},{"k":"chsd","n":"Closed Hat Delay Send","s":"CH Delay","type":"float","min":0,"max":100,"init":0,"gen":"chsd","scale":0.01,"unit":"pct"},{"k":"chsr","n":"Closed Hat Reverb Send","s":"CH Reverb","type":"float","min":0,"max":100,"init":0,"gen":"chsr","scale":0.01,"unit":"pct"},{"k":"chmu","n":"Closed Hat Mute","s":"CH Mute","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"chso","n":"Closed Hat Solo","s":"CH Solo","type":"enum","e":["Off","On"],"init":0,"gen":null},{"k":"mtune","n":"Metal Tune","s":"Metal","type":"float","min":-50,"max":50,"init":0,"gen":"mtune","scale":0.02,"unit":"st"},{"k":"chkon","n":"Hat Choke","s":"Choke","type":"enum","e":["Off","On"],"init":1,"gen":"chkon"},{"k":"vsens","n":"Velocity","s":"Velocity","type":"float","min":0,"max":100,"init":70,"gen":"vsens","scale":0.01,"unit":"pct"},{"k":"age","n":"Age","s":"Age","type":"float","min":0,"max":100,"init":25,"gen":"age","scale":0.01,"unit":"pct"},{"k":"map","n":"MIDI Map","s":"MIDI Map","type":"enum","e":["Pads","GM"],"init":0,"gen":null},{"k":"dlydiv","n":"Delay Time","s":"Dly Time","type":"enum","e":["1/16","1/8T","1/8","1/4T","1/8D","1/4","1/4D","1/2"],"init":4,"gen":"dlydiv"},{"k":"dlyfb","n":"Delay Feedback","s":"Dly Fb","type":"float","min":0,"max":100,"init":35,"gen":"dlyfb","scale":0.01,"unit":"pct"},{"k":"dlytone","n":"Delay Tone","s":"Dly Tone","type":"float","min":0,"max":100,"init":55,"gen":"dlytone","scale":0.01,"unit":"pct"},{"k":"dlyret","n":"Delay Return","s":"Dly Ret","type":"float","min":0,"max":100,"init":50,"gen":"dlyret","scale":0.02,"unit":"pct"},{"k":"dlypp","n":"Ping-Pong","s":"Ping-Pong","type":"enum","e":["Off","On"],"init":1,"gen":"dlypp"},{"k":"revsize","n":"Reverb Size","s":"Rev Size","type":"float","min":0,"max":100,"init":35,"gen":"revsize","scale":0.01,"unit":"pct"},{"k":"revdamp","n":"Reverb Damp","s":"Rev Damp","type":"float","min":0,"max":100,"init":50,"gen":"revdamp","scale":0.01,"unit":"pct"},{"k":"revret","n":"Reverb Return","s":"Rev Ret","type":"float","min":0,"max":100,"init":50,"gen":"revret","scale":0.02,"unit":"pct"},{"k":"drvon","n":"Drive On","s":"Drive On","type":"enum","e":["Off","On"],"init":0,"gen":"drvon"},{"k":"drv","n":"Bus Drive","s":"Bus Drive","type":"float","min":0,"max":100,"init":30,"gen":"drv","scale":0.01,"unit":"pct"},{"k":"drvtone","n":"Bus Drive Tone","s":"Drv Tone","type":"float","min":0,"max":100,"init":60,"gen":"drvtone","scale":0.01,"unit":"pct"},{"k":"cmpon","n":"Glue On","s":"Glue On","type":"enum","e":["Off","On"],"init":0,"gen":"cmpon"},{"k":"cmp","n":"Glue Amount","s":"Glue","type":"float","min":0,"max":100,"init":40,"gen":"cmp","scale":0.01,"unit":"pct"},{"k":"cmprel","n":"Glue Release","s":"Glue Rel","type":"float","min":0,"max":100,"init":40,"gen":"cmprel","scale":0.01,"unit":"pct"},{"k":"lofon","n":"Lo-Fi On","s":"Lo-Fi On","type":"enum","e":["Off","On"],"init":0,"gen":"lofon"},{"k":"lofbits","n":"Lo-Fi Bits","s":"Bits","type":"float","min":0,"max":100,"init":40,"gen":"lofbits","scale":0.01,"unit":"pct"},{"k":"lofrate","n":"Lo-Fi Rate","s":"Rate","type":"float","min":0,"max":100,"init":30,"gen":"lofrate","scale":0.01,"unit":"pct"},{"k":"vol","n":"Volume","s":"Volume","type":"float","min":0,"max":100,"init":40,"gen":"master","scale":0.02,"unit":"pct"},{"k":"seqon","n":"Sequencer","s":"Seq","type":"enum","e":["Off","On"],"init":0,"gen":"seqon"},{"k":"seqsync","n":"Sequencer Sync","s":"Sync","type":"enum","e":["Free","Live"],"init":1,"gen":"ssync"},{"k":"bpm","n":"Free Tempo","s":"BPM","type":"float","min":40,"max":220,"init":120,"gen":"bpm","scale":1,"unit":"float"},{"k":"seqlen","n":"Steps","s":"Steps","type":"float","min":1,"max":16,"init":16,"gen":"seqlen","scale":1,"unit":"int"},{"k":"bars","n":"Pattern Bars","s":"Bars","type":"enum","e":["1","2","4"],"init":0,"gen":"pbars"},{"k":"swing","n":"Swing","s":"Swing","type":"float","min":0,"max":100,"init":0,"gen":"swing","scale":0.01,"unit":"pct"},{"k":"accv","n":"Accent","s":"Accent","type":"float","min":0,"max":100,"init":55,"gen":"accv","scale":0.01,"unit":"pct"},{"k":"flam","n":"Flam Time","s":"Flam","type":"float","min":5,"max":60,"init":22,"gen":"flam","scale":0.001,"unit":"ms"}];
var VOICE_NAMES = ["Bass Drum","Snare Drum","Low Tom","Mid Tom","Hi Tom","Low Conga","Mid Conga","Hi Conga","Rim Shot","Claves","Hand Clap","Maracas","Cowbell","Cymbal","Open Hat","Closed Hat"];
var VOICE_TAGS = ["BD","SD","LT","MT","HT","LC","MC","HC","RS","CL","CP","MA","CB","CY","OH","CH"];
var KNOB_NAMES = {"bd":{"to":"CLICK","dc":"DECAY","sn":"PUNCH"},"sd":{"to":"TONE","dc":"DECAY","sn":"SNAPPY"},"lt":{"to":"TONE","dc":"DECAY","sn":"NOISE"},"mt":{"to":"TONE","dc":"DECAY","sn":"NOISE"},"ht":{"to":"TONE","dc":"DECAY","sn":"NOISE"},"lc":{"to":"TONE","dc":"DECAY","sn":"SLAP"},"mc":{"to":"TONE","dc":"DECAY","sn":"SLAP"},"hc":{"to":"TONE","dc":"DECAY","sn":"SLAP"},"rs":{"to":"TONE","dc":"DECAY","sn":"HARD"},"cl":{"to":"TONE","dc":"DECAY","sn":"HARD"},"cp":{"to":"TONE","dc":"DECAY","sn":"SPREAD"},"ma":{"to":"TONE","dc":"DECAY","sn":"LENGTH"},"cb":{"to":"TONE","dc":"DECAY","sn":"RING"},"cy":{"to":"TONE","dc":"DECAY","sn":"ATTACK"},"oh":{"to":"TONE","dc":"DECAY","sn":"ATTACK"},"ch":{"to":"TONE","dc":"DECAY","sn":"ATTACK"}};
var KIT_KNOBS = {"bd":["to","dc"],"sd":["to","sn"],"lt":["tu","dc"],"mt":["tu","dc"],"ht":["tu","dc"],"lc":["tu","dc"],"mc":["tu","dc"],"hc":["tu","dc"],"rs":["tu","dc"],"cl":["tu","dc"],"cp":["to","dc"],"ma":["to","dc"],"cb":["tu","dc"],"cy":["to","dc"],"oh":["to","dc"],"ch":["to","dc"]};
var NOTE_MAPS = [[36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51],[36,38,41,45,48,64,63,62,37,75,39,70,56,49,46,42]];
var FACTORY = [{"name":"Classic","presets":[{"n":"Init","s":{"bdtu":0,"bdto":30,"bddc":45,"bdsn":42,"bddr":0,"bdlv":80,"bdpn":0,"bdsd":0,"bdsr":0,"sdtu":0,"sdto":50,"sddc":45,"sdsn":50,"sddr":0,"sdlv":72,"sdpn":0,"sdsd":0,"sdsr":0,"lttu":0,"ltto":35,"ltdc":45,"ltsn":40,"ltdr":0,"ltlv":66,"ltpn":-12,"ltsd":0,"ltsr":0,"mttu":0,"mtto":35,"mtdc":45,"mtsn":40,"mtdr":0,"mtlv":66,"mtpn":0,"mtsd":0,"mtsr":0,"httu":0,"htto":35,"htdc":45,"htsn":40,"htdr":0,"htlv":66,"htpn":12,"htsd":0,"htsr":0,"lctu":0,"lcto":30,"lcdc":40,"lcsn":35,"lcdr":0,"lclv":66,"lcpn":14,"lcsd":0,"lcsr":0,"mctu":0,"mcto":30,"mcdc":40,"mcsn":35,"mcdr":0,"mclv":66,"mcpn":6,"mcsd":0,"mcsr":0,"hctu":0,"hcto":30,"hcdc":40,"hcsn":35,"hcdr":0,"hclv":66,"hcpn":-6,"hcsd":0,"hcsr":0,"rstu":0,"rsto":50,"rsdc":40,"rssn":45,"rsdr":0,"rslv":66,"rspn":8,"rssd":0,"rssr":0,"cltu":0,"clto":20,"cldc":40,"clsn":20,"cldr":0,"cllv":66,"clpn":-14,"clsd":0,"clsr":0,"cptu":0,"cpto":50,"cpdc":45,"cpsn":45,"cpdr":0,"cplv":70,"cppn":0,"cpsd":0,"cpsr":0,"matu":0,"mato":50,"madc":40,"masn":30,"madr":0,"malv":60,"mapn":18,"masd":0,"masr":0,"cbtu":0,"cbto":40,"cbdc":45,"cbsn":40,"cbdr":0,"cblv":62,"cbpn":-10,"cbsd":0,"cbsr":0,"cytu":0,"cyto":50,"cydc":55,"cysn":45,"cydr":0,"cylv":62,"cypn":12,"cysd":0,"cysr":0,"ohtu":0,"ohto":50,"ohdc":42,"ohsn":35,"ohdr":0,"ohlv":62,"ohpn":-6,"ohsd":0,"ohsr":0,"chtu":0,"chto":50,"chdc":40,"chsn":30,"chdr":0,"chlv":66,"chpn":-6,"chsd":0,"chsr":0,"mtune":0,"chkon":1,"vsens":70,"age":25,"dlydiv":4,"dlyfb":35,"dlytone":55,"dlyret":50,"dlypp":1,"revsize":35,"revdamp":50,"revret":50,"drvon":0,"drv":30,"drvtone":60,"cmpon":0,"cmp":40,"cmprel":40,"lofon":0,"lofbits":40,"lofrate":30,"vol":40}},{"n":"Long Boom","s":{"bdtu":-5,"bdto":14,"bddc":76,"bdsn":30,"bdlv":84,"sdto":45,"sdsn":52,"vol":35.3}},{"n":"Tight Box","s":{"bdto":42,"bddc":22,"bdsn":52,"sddc":26,"sdsn":44,"ltdc":26,"mtdc":26,"htdc":26,"lcdc":26,"mcdc":26,"hcdc":26,"cpdc":22,"cbdc":26,"cydc":30,"ohdc":24,"chdc":22,"vol":36.8}},{"n":"Bright Studio","s":{"bdto":36,"bddc":42,"sdto":68,"sdsn":66,"cpto":62,"mato":72,"cyto":78,"ohto":72,"chto":72,"vol":33.7}},{"n":"Warm Tape","s":{"bdto":22,"bddc":48,"sdto":36,"sdsn":48,"cyto":30,"ohto":34,"chto":34,"chlv":62,"drvon":1,"drv":26,"drvtone":42,"cmpon":1,"cmp":28,"cmprel":55,"vol":32.2}},{"n":"Worn Belt","s":{"bdtu":4,"bddr":18,"sdtu":-5,"lttu":-4,"httu":5,"cbtu":-3,"chtu":4,"age":85,"vol":35.5}},{"n":"Live Room","s":{"sdsr":34,"ltsr":22,"mtsr":22,"htsr":22,"rssr":28,"cpsr":40,"ohsr":12,"revsize":24,"revdamp":40,"revret":55,"vol":45.6}}]},{"name":"House","presets":[{"n":"Chicago Jack","s":{"bdto":46,"bddc":34,"bdsn":48,"bddr":12,"rslv":70,"cpdc":30,"cpsn":40,"cplv":76,"ohto":62,"ohdc":26,"chto":60,"chdc":20,"vol":37.8}},{"n":"Deep Garage","s":{"bdto":18,"bddc":52,"bdsn":30,"lcsr":18,"hcsr":18,"rssr":22,"cpto":36,"cpdc":46,"cplv":66,"cpsr":26,"ohto":44,"ohdc":36,"ohlv":56,"chto":42,"chlv":58,"revsize":34,"revdamp":62,"cmpon":1,"cmp":18,"vol":28.6}},{"n":"Disco Loft","s":{"bddc":40,"sdto":58,"sddc":34,"sdsn":64,"lttu":8,"mttu":8,"httu":8,"lctu":6,"hctu":6,"madc":46,"malv":66,"ohdc":34,"cmpon":1,"cmp":30,"vol":27.6}},{"n":"Warehouse Rave","s":{"bdto":40,"bddc":46,"bdsn":50,"bddr":32,"cpdc":52,"cplv":74,"cpsr":44,"cblv":66,"cbsd":18,"ohto":66,"revsize":58,"revdamp":48,"revret":45,"drvon":1,"drv":14,"vol":28.4}},{"n":"Tech Shuffle","s":{"bdtu":3,"bdto":50,"bddc":24,"bdsn":58,"bddr":10,"lcdc":26,"hcdc":26,"rsdc":25,"rssn":62,"rslv":72,"cpdc":18,"cpsn":30,"ohto":64,"ohdc":22,"chto":66,"chdc":18,"chsn":42,"cmpon":1,"cmp":34,"cmprel":26,"vol":29.2}}]},{"name":"Techno","presets":[{"n":"Detroit Steel","s":{"bdto":44,"bddc":40,"bdsn":56,"bddr":22,"rssn":74,"cbsn":54,"cblv":68,"ohto":76,"ohdc":34,"chto":76,"chsn":50,"mtune":6,"drvon":1,"drv":16,"drvtone":70,"vol":29}},{"n":"Berlin Rumble","s":{"bdtu":-6,"bddc":62,"bddr":44,"bdlv":78,"bdsr":34,"cplv":58,"cpsr":30,"ohlv":54,"ohsr":16,"chto":58,"chlv":60,"revsize":44,"revdamp":74,"revret":62,"cmpon":1,"cmp":36,"vol":36.3}},{"n":"Dub Chamber","s":{"bdto":22,"bddc":42,"rssd":54,"rssr":26,"cllv":56,"clsd":46,"cplv":56,"cpsd":28,"cpsr":34,"ohlv":54,"ohsd":22,"ohsr":18,"dlyfb":52,"dlytone":34,"dlyret":58,"revsize":54,"revdamp":72,"vol":48.8}},{"n":"Hard Groove","s":{"bdto":48,"bddc":34,"bdsn":60,"bddr":28,"bdlv":84,"ltdc":30,"ltdr":26,"cpdr":24,"cplv":66,"ohto":72,"ohlv":60,"chto":70,"chsn":46,"chlv":62,"drvon":1,"drv":36,"drvtone":66,"cmpon":1,"cmp":62,"cmprel":22,"vol":35.4}},{"n":"Minimal Click","s":{"bdtu":8,"bdto":56,"bddc":16,"bdsn":70,"bdlv":74,"rsdc":14,"rslv":62,"rssd":14,"cldc":14,"cllv":58,"clsd":18,"cpdc":8,"cpsn":20,"cplv":54,"ohdc":14,"ohlv":50,"chto":74,"chdc":8,"chlv":54,"dlydiv":2,"dlyfb":30,"dlytone":62,"dlyret":40,"vol":58.2}}]},{"name":"Electro","presets":[{"n":"Planet Box","s":{"bdto":26,"bddc":56,"bdsn":40,"bdlv":84,"sdto":60,"sddc":36,"sdsn":74,"sdlv":76,"ltdc":54,"ltlv":72,"mtdc":54,"mtlv":72,"htdc":54,"htlv":72,"cblv":66,"vol":30.6}},{"n":"Miami Sub","s":{"bdtu":-11,"bdto":8,"bddc":94,"bdsn":26,"bdlv":88,"sddc":22,"sdsn":56,"cpdc":18,"cplv":66,"cbdc":24,"cblv":56,"ohdc":22,"ohlv":52,"chdc":16,"chlv":56,"vol":30.9}},{"n":"Freestyle Night","s":{"sdto":64,"sddc":28,"sdsr":36,"lclv":74,"mclv":72,"hclv":74,"cpsr":26,"cblv":58,"ohto":72,"chto":72,"revsize":16,"revdamp":34,"revret":62,"vol":43.4}},{"n":"Robot Cowbell","s":{"bddc":36,"lttu":18,"ltdc":34,"mttu":18,"mtdc":34,"httu":18,"htdc":34,"clsn":40,"cllv":72,"cbtu":4,"cbsn":58,"cblv":74,"chto":60,"chdc":26,"age":0,"vol":36.9}},{"n":"Breaker Heat","s":{"bdto":46,"bddc":32,"bddr":20,"sdto":58,"sdsn":58,"sddr":46,"sdlv":78,"rssd":34,"ohto":70,"chto":68,"dlydiv":2,"dlyfb":34,"dlytone":56,"dlyret":44,"cmpon":1,"cmp":36,"vol":27.7}}]},{"name":"Hip-Hop","presets":[{"n":"Boom Room","s":{"bdto":28,"bddc":38,"bdsn":44,"bddr":16,"bdlv":84,"sdto":34,"sddc":40,"sdsn":62,"sddr":18,"sdlv":78,"rslv":62,"ohto":44,"ohdc":30,"ohlv":52,"chto":44,"chdc":28,"chlv":56,"drvon":1,"drv":22,"drvtone":46,"cmpon":1,"cmp":30,"cmprel":50,"vol":29.5}},{"n":"Dusty Crate","s":{"bdto":24,"bddc":44,"bddr":12,"sdto":30,"sdsn":54,"sddr":14,"ohto":36,"ohlv":54,"chto":36,"chlv":58,"drvon":1,"drv":18,"drvtone":38,"lofon":1,"lofbits":34,"lofrate":22,"vol":35.2}},{"n":"G-Funk Whine","s":{"bdtu":-3,"bdto":16,"bddc":66,"bdsn":34,"bdlv":84,"sdlv":58,"cpto":58,"cpdc":36,"cplv":74,"cpsr":18,"malv":62,"chto":54,"chdc":22,"chlv":56,"revsize":26,"revret":40,"vol":49.1}},{"n":"Bedroom Tape","s":{"bdto":12,"bddc":36,"bdsn":28,"bdlv":76,"sdto":22,"sddc":30,"sdsn":38,"sdlv":68,"sdsr":18,"rslv":58,"rssr":20,"ohto":20,"ohdc":22,"ohlv":48,"chto":20,"chdc":20,"chlv":52,"age":70,"revsize":16,"revdamp":80,"revret":45,"drvon":1,"drv":14,"drvtone":28,"lofon":1,"lofbits":20,"lofrate":14,"vol":49.6}}]},{"name":"Trap","presets":[{"n":"Sub Slide","s":{"bdtu":-8,"bdto":12,"bddc":100,"bdsn":32,"bddr":30,"bdlv":84,"sdto":58,"sddc":28,"sdsn":70,"cpdc":26,"cpsn":28,"cplv":74,"ohto":72,"ohdc":22,"ohlv":52,"chto":74,"chdc":12,"chlv":58,"vol":28.9}},{"n":"Atlanta Snap","s":{"bdtu":-4,"bdto":18,"bddc":84,"bdsn":38,"bddr":18,"bdlv":84,"sdto":72,"sddc":22,"sdsn":80,"cpto":66,"cpdc":20,"cpsn":26,"cplv":78,"chto":80,"chdc":10,"chsn":40,"chlv":60,"cmpon":1,"cmp":22,"cmprel":30,"vol":22.7}},{"n":"Memphis Cowbell","s":{"bdtu":-2,"bdto":26,"bddc":72,"bddr":52,"cpdc":26,"cpdr":24,"cplv":72,"cbsn":64,"cbdr":32,"cblv":76,"ohdr":22,"ohlv":54,"chto":68,"chdr":26,"chlv":62,"drvon":1,"drvtone":54,"lofon":1,"lofbits":18,"lofrate":8,"vol":25}},{"n":"Drill Night","s":{"bdtu":-9,"bdto":20,"bddc":88,"bdsn":44,"bddr":22,"bdlv":84,"rsdc":26,"rssn":76,"rslv":74,"cpdc":16,"cpsn":22,"cplv":66,"ohto":76,"ohdc":18,"ohlv":50,"chto":80,"chdc":8,"chlv":56,"vol":29.5}}]},{"name":"Pop","presets":[{"n":"Gated Eighties","s":{"bdto":44,"bddc":26,"sdto":60,"sddc":30,"sdsn":64,"sdlv":78,"sdsr":62,"ltdc":46,"ltlv":72,"ltsr":44,"mtdc":46,"mtlv":72,"mtsr":44,"htdc":46,"htlv":72,"htsr":44,"cpsr":44,"revsize":30,"revdamp":28,"revret":72,"vol":32.3}},{"n":"Neon Drive","s":{"bdto":44,"bddc":38,"bdsn":50,"sdto":62,"sdsr":34,"ltsr":30,"mtsr":30,"htsr":30,"cplv":76,"cpsd":26,"cpsr":30,"ohto":74,"ohdc":40,"ohsr":14,"chto":74,"dlyfb":30,"dlytone":62,"dlyret":38,"revsize":42,"revdamp":36,"revret":54,"vol":45.3}},{"n":"Bedroom R&B","s":{"bdtu":-3,"bdto":10,"bddc":58,"bdsn":24,"rslv":62,"rssr":24,"cpto":72,"cpdc":12,"cpsn":16,"cplv":68,"cpsr":24,"madc":26,"malv":56,"ohlv":46,"chto":46,"chlv":50,"revsize":32,"revdamp":60,"revret":42,"vol":37.4}}]},{"name":"Odd","presets":[{"n":"Tin Can","s":{"bdtu":36,"bdto":52,"bddc":14,"bdsn":60,"sdtu":40,"sddc":12,"lttu":42,"ltdc":14,"mttu":42,"mtdc":14,"httu":42,"htdc":14,"lctu":34,"mctu":34,"hctu":34,"cpdc":8,"cpsn":10,"mtune":40,"vol":40.7}},{"n":"Deep Sea","s":{"bdtu":-22,"bddc":80,"sdtu":-28,"sddc":62,"sdsr":30,"lttu":-30,"ltdc":74,"ltsr":26,"mttu":-30,"mtdc":74,"mtsr":26,"httu":-30,"htdc":74,"htsr":26,"cbtu":-26,"cbdc":76,"cytu":-30,"cysr":20,"ohtu":-30,"ohdc":56,"mtune":-50,"revsize":74,"revdamp":80,"revret":58,"vol":34.4}},{"n":"Broken Circuit","s":{"bddr":62,"sddr":68,"ltdr":60,"mtdr":60,"htdr":60,"rsdr":76,"cpdr":56,"cbdr":70,"ohdr":40,"chdr":40,"age":100,"lofon":1,"lofbits":30,"lofrate":46,"vol":38.5}},{"n":"Echo Canyon","s":{"ltsd":34,"ltsr":30,"mtsd":34,"mtsr":30,"htsd":34,"htsr":30,"lcsd":30,"hcsd":30,"rssd":60,"rssr":40,"clsd":60,"clsr":40,"cbsd":44,"dlydiv":6,"dlyfb":60,"dlytone":44,"dlyret":62,"revsize":66,"revdamp":56,"revret":54,"vol":29.9}}]}];
var SOUND_KEYS = ["bdtu","bdto","bddc","bdsn","bddr","bdlv","bdpn","bdsd","bdsr","sdtu","sdto","sddc","sdsn","sddr","sdlv","sdpn","sdsd","sdsr","lttu","ltto","ltdc","ltsn","ltdr","ltlv","ltpn","ltsd","ltsr","mttu","mtto","mtdc","mtsn","mtdr","mtlv","mtpn","mtsd","mtsr","httu","htto","htdc","htsn","htdr","htlv","htpn","htsd","htsr","lctu","lcto","lcdc","lcsn","lcdr","lclv","lcpn","lcsd","lcsr","mctu","mcto","mcdc","mcsn","mcdr","mclv","mcpn","mcsd","mcsr","hctu","hcto","hcdc","hcsn","hcdr","hclv","hcpn","hcsd","hcsr","rstu","rsto","rsdc","rssn","rsdr","rslv","rspn","rssd","rssr","cltu","clto","cldc","clsn","cldr","cllv","clpn","clsd","clsr","cptu","cpto","cpdc","cpsn","cpdr","cplv","cppn","cpsd","cpsr","matu","mato","madc","masn","madr","malv","mapn","masd","masr","cbtu","cbto","cbdc","cbsn","cbdr","cblv","cbpn","cbsd","cbsr","cytu","cyto","cydc","cysn","cydr","cylv","cypn","cysd","cysr","ohtu","ohto","ohdc","ohsn","ohdr","ohlv","ohpn","ohsd","ohsr","chtu","chto","chdc","chsn","chdr","chlv","chpn","chsd","chsr","mtune","chkon","vsens","age","dlydiv","dlyfb","dlytone","dlyret","dlypp","revsize","revdamp","revret","drvon","drv","drvtone","cmpon","cmp","cmprel","lofon","lofbits","lofrate","vol"];
var PRODUCT = 'STS-808', ON_ACCENT = [0.14, 0.03, 0.02];
// STS LABS by Stereotape Syndicate — the drum generator's phrase data
// Real drummers' 4-bar phrases from the Groove MIDI Dataset by Google Magenta, licensed CC BY 4.0
// (https://magenta.tensorflow.org/datasets/groove), quantised and written as drum-machine lines (X accent, x hit, g ghost).
var DRUMGEN_PHRASES = {"ROCK":[{"l":{"SD":["..g.x.g.g.g.x.g.","g.g.X.g.g.g.X.g.","g.g.x.g.g.x.X.x.","g.g.x.g.g.g.X.g."],"BD":["....x...x.......","x.......x.......","x.......x.......","x.......x......."],"CH":["...x........x...","....x.......x...","....x......x....","...x........x..."]},"n":26},{"l":{"BD":["..........x...x.","..x.....x.x...x.","..x.....x.x...x.","..x.....x.x...x."],"SD":["............x...","....x.......x...","....x.......x...","....x.......x..."],"CR":["..............x.","................","..............x.","................"],"OH":["................","x...x.x.x...x...","x...x...x.......","x...x...x...x..."]},"n":35},{"l":{"HT":["..X.x.x.X.......","................","................","................"],"BD":["....x...x...x...","x...x...x...x...","x...x..x....x...","x..x....x...x..."],"SD":["............X...","..g.x.g.g.g.x.g.","g.g.X.g.g.x.X.xg","..g.x.g...g.X.g."],"CR":["............x...","................","................","................"],"CH":["....x......x....","...x........x...","...x.......x....","...x.......x...."],"RS":["................","................","................","........x......."]},"n":38},{"l":{"RD":["....X...x...x...","x...x...x...x...","x...X...x.......","................"],"SD":["....X.......X...","....x.......x...","....X......xggx.","....X.....X.ggx."],"BD":["........x.x.....","x.......x..x....","x.......x.......","X.....X........."],"CR":["................","................","................","x.....x........."],"CH":["...x.......x....","....x.......x...","....x.......x...","....x......x...."],"RS":["......x.........","................","................","................"]},"n":40},{"l":{"SD":["..g.X.g.gx.xxxx.","x.ggX..gg.g.x.g.","g..gX.g.g.gxxx.x","x..gx.g.X.g.X.x."],"BD":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."],"CH":["....x.......x...","....x.......x...","....x.......x...","....x.......x..."]},"n":42},{"l":{"BD":["...x....x...x...","x.......x.......","x.......x...x...","x.......x......."],"CH":["....X.x.x...X.x.","x...x.x.x...X..x","x...x..xx...x..x","x...X..xx...X..x"],"SD":["....x.g...x.x...","....X.g.....X.g.","......g....xx..g","....X.......x.x."],"RS":["................","................","....x...........","................"]},"n":44},{"l":{"SD":["..x.x.X.x.X...x.","x.x.X.g.x.x.x.x.","x.x.X.x.x.......","..g.X.x.x.x.x.g."],"BD":["........x.......","x..xx...x.......","x.......x...x...","x.......x......."],"LT":["............x...","................","............x...","................"],"OH":["................","................","..........x.....","................"],"CH":["....x.......x...","....x.......x...","....x.......x...","....x.......x..."],"RS":["................","................","..............x.","x..............."]},"n":46},{"l":{"SD":["...gx......gx...","...gx......gx...","...gx......gX...","...gX......gX..."],"RD":["....X..xx...X..x","x...X..xx...X..x","x...x..xx...X..x","x...X..xx...x..x"],"BD":[".......gX.....g.","X.....g.x......g","x......xx......g","x......X.......g"],"CH":["....x.......x...","....x.......x...","....x.......x...","x...x.......x..."]},"n":48},{"l":{"CH":["..x.x.x.x.x.x.x.","x.x.x.x.x.x.....","x.x.x.x.x.x.x.x.","x.x.x.x.x.x....."],"SD":["....x.......x...","....x......xx...","....x.......x...","....x......xx..."],"BD":[".......gx.......","x......xx....X..","X......gx.......","x......gx....X.."],"OH":["................",".............x..","................",".............x.."]},"n":49},{"l":{"BD":["x...x...x...x...","x.x.x.x.x.X.X.X.","X...x...x...x...","x...x...x...x..."],"CH":["..x...x...x...X.","............X...","..x...x...X...x.","..x...x...x...x."],"SD":["....x.......x...",".x..x.x......xx.","....x.......x...","....x.......x..."],"OH":["................","..x...x...x.....","................","................"],"RD":["................","................","................","x..............."],"RS":["................",".........x......","................","................"]},"n":49},{"l":{"SD":["g...X.....g.X...","x...X.gg....X...","....X.......X...","..g.X.gg.ggXX..."],"CH":["x.x...x.x.x.....","........x.x...x.","x.x...X.x.....X.","X..............."],"BD":["..x...x.x.x...x.","x.x.x...x.x...x.","x.x...x..x....x.","x.....x.x.....x."],"OH":["..............x.","................","..........x.....","..x.X.x.X......."]},"n":50},{"l":{"SD":[".g..X..x.g.gxx..","....X..g.g..X..g","gg..X..x...xX.X.",".gg.X..g.g..X..g"],"CH":["..x...X.x.X.....","................","................","................"],"BD":["..X.............","x.x.....x.x.....","x.X.....xx......","X.......x.x....."],"OH":["....x...........","................","................","................"],"MT":["..............x.","................","................","................"],"HT":["...............x",".x..............","................","................"],"CR":["................","x...............","................","x..............."],"RD":["................","..X....x......x.","x.x...x...X.....","......x........x"],"RS":["................","................",".........x......","................"],"CB":["................","......x...x.....","................","..x...x...x...x."]},"n":51},{"l":{"CH":["X.x.X.x.X.x.X.x.","X.x.X.x.X...X.x.","X.x.X.x.X.x.X.x.","X.x.X.x........."],"BD":["X..x....x...g...","x..g....x.x.....","X..g....x..x....","X..g...x........"],"SD":["....x.......x...","....x.......x...","....x.......x...","....x...xxx.xx.."],"OH":["................","..........x.....","................","................"],"HT":["................","................","................","..............x."]},"n":52},{"l":{"CH":["x.x.X.x.x.x.X.x.","X.x.X.x.X.X.X.X.","X.x.X.x.x.X.X...","x.x.X.x.X.x.X.X."],"BD":["xx........x.....","x.........x...x.","x.........x...x.","x..........x..x."],"SD":["....x.......x...","....x.......x...","....x.......x...","....x....x..x..."],"OH":["................","................","..............x.","................"]},"n":53},{"l":{"CH":["...x.x.x.x......","x.x..xx..x......","x.x..xx..x......","x.x..x.x........"],"SD":["....x.......x...","....x......x..x.","....x......x....","....x....x...x.."],"BD":["....x...x...x...","x...x...x...x...","x...x...x...X...","x...x...X...X..."],"OH":["............x.x.","............xx..","............x..x","........x.x.x.x."]},"n":53},{"l":{"SD":[".g.X.Xx....gX..g",".x..X..X.g..X..g",".g.x.g......X..g",".xXg.xXg....X..g"],"OH":[".......x.x......","................","................","................"],"BD":["........x..x....","........x..x....","........x..x....","....x...x.x....."],"CR":["........x.......","................","................","................"],"RD":["..........x.....","..xx............","X.x.x.X.x.x.X.x.","X...X...X...X.x."],"CH":["................","................",".......x.x......","................"],"CB":["..X...........x.","x....xx.x.x.X.x.","................","................"]},"n":54},{"l":{"RD":["..x.X.x.x.x.X.x.","x.x.X.x.x.x.X.x.","x.x.X.x.x.x.X..X","..X..X..X.x..x.."],"BD":["...........x..x.","x..........x..x.","x..x.......x..x.",".x..x..x........"],"SD":["............x...","....x....x..X...","....X....x..x..x","..X...x.X..X..x."],"RS":["....x...........","................","................","...............x"]},"n":55},{"l":{"BD":["X...x...x...x...","x...x...x...X...","x...x...x...X...","x...x...x...x..."],"CH":["...X.x.X.x......","x..x.x.X.x......","x..x.x.X.X......","................"],"SD":["....x.......x..x","....x.....x.x...","....x.....x.x...","......xx....x..x"],"OH":["............x..x","............X...","............X...","................"],"CR":["................","................","................","x..............."],"HT":["................","................","................","..xxx....x......"],"MT":["................","................","................",".........x......"],"LT":["................","................","................","............x.x."]},"n":55},{"l":{"SD":["....X.......X..g","g...x.......X.gX","....X.........X.","....X..gggxXxX.."],"CR":["....X...x...X...","x...X...x...x...","x...x...x...x...","x...x..........."],"BD":["......x..x......","x.....x...x.....","x.....x...x.....","..x...x.x.x.x..."],"HT":["................","................","................","........x......."],"LT":["................","................","................","..............xx"],"CH":["....x...x..x....","x...x...x...x...","x...x...x...x...","x...x...x...x..."]},"n":56},{"l":{"CH":["x.x.X.x.x.X.X...","..x.x.x.x.x.x.x.","x.x.x.x.x.x.x.x.","x.x.x.x.x.x.X..."],"BD":["x..x...x..x.....","x..x....x.x.....","x..x....x.x.....","x..x....x.x....."],"SD":["g...x.......Xgxx","...gX..gg...X..g","....X.gg....x..g",".g..x..gg.g.X..g"],"CR":["................","x...............","................","................"],"OH":["................","................","................","..............x."]},"n":57},{"l":{"CH":["..x........x....","......xxx.x.X.xx","..x.X.x.x.x.X...","x.x.X.x.x.x.X.x."],"BD":["...x....x...x...","x.x.....x.x.....","x..x....x.x.....","x..x....x.x....."],"SD":["....X.X..gXg.xX.","....X..gg...X..g","....X..gg...X..g","g...X..g....X..g"],"OH":["....x.x.x...X...","....X...........","x.............x.","................"],"HT":["...............x","................","................","................"],"CR":["................","x...............","................","................"]},"n":58},{"l":{"BD":["x.......x.x...x.","x.......x.x...x.","x.......x.x...x.","x.........x...x."],"RD":["X.x.X.x.x.x.x.x.","x.x.x.x.x.x.x.x.","x.x.x.x.x.x.X.x.","x.x.X.x.x.x.X.x."],"SD":["....x.......x...","....x.......x...","....x.......x...","....x.......x..."],"CH":["................","................","...x........x...",".......x....x..."]},"n":59},{"l":{"BD":["x..x..x...x.....","x..x..x........x","x..x..x....x....","x..x.x........x."],"CH":["x.x...X.x.X..xxX","xxx...X.x.X.....","..x...X..xXx..Xx","xxx.....X......."],"SD":[".g..x....g..x...","....x..g.x.gX...","....x.......Xg..","....x.x.ggXxx..."],"HT":["................",".............x..","................",".............x.."],"LT":["................","..............x.","................","..............x."],"CR":["................","...............x","................","...............x"],"RD":["................","................","x...............","................"]},"n":60},{"l":{"SD":["..g.x.x.....X...","..g.x.....g.x.g.","..g.X.......x.g.","..g.X.......x.g."],"LT":["..x.x.x.........","................","................","................"],"CR":["........x.......","................","................","................"],"BD":["........x.....x.","........x.....x.","........x.....x.","........x.....x."],"RD":["............X.x.","x.x.x.x.x.x.x.x.","x.x.x.x.x.x.X.x.","x.x.X...x.x.X.x."],"CH":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."]},"n":61},{"l":{"SD":[".g..x.xX.X..X.x.","....X....g..Xg..","g...xg..g...xg..","g...xg......xg.."],"BD":["..x.x..xx..xx.x.","x.x.x.x.x.x.x..x","x.x.x.x.x.x.x.x.","x.x.x..xx.x.x..x"],"CH":["....x...........",".......x.x..x..x",".x..x.x..x..x...",".x..X..X.x..x..X"],"OH":["................","x...............","..............x.","................"],"CR":["................","....x...........","................","................"],"RS":["..........x.....","................","................","................"]},"n":63},{"l":{"LT":["..x.x.x.x.x.x.x.","x.x.x.x.X.X.....","....x.x.x.x.X.x.","...x.....x......"],"SD":["....X.......X...","............X...","....X..g.g..X...","X.x...x.x...X..."],"BD":["......g.X.x.....","X.x.X.x.X.x...g.","X.....g.X.x.....","....X.....X...x."],"HT":[".......X.X......","................","................","...x.....x......"],"OH":["................","x.x.x.x.X.X.....","................","................"],"CR":["................","................","x...............","................"],"CH":["....x...x...x...","............x.x.","....x.......X.x.","Xx.............."]},"n":66},{"l":{"BD":["..x.....x.....x.","..x.....x.....x.","..x.....x.x...x.","..x.....x.x....."],"RD":["..x.x.x...x.X.x.","X.x.x.x.x.x.x.x.","x.x.x...x.x.x.x.","x.x.X...x.x.X.x."],"SD":["....x.......x...",".x..x.......x...","....x.......x...","....x.......xx.x"],"CR":["........x.......","................","................","................"],"CH":["........x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."]},"n":67},{"l":{"OH":["xxxx.xx......xxx","Xxx..xxxx.X..x.x","X..x.xx...X..x..","................"],"SD":["....x...........","....X.......x...","....x.......x...","....x.....Xxxx.."],"CH":[".......xxxXx....",".........x....X.",".xx....xxx....xx","xxxx.xXxXx......"],"BD":["...........x....","x..x......x..x..","x.........x.....","x..............."],"RS":["............x...","................","................","..............x."]},"n":68},{"l":{"RD":["..x.x.x.X.x.x.x.","..x.x.x.x.X.x.X.","x.X.x.X.x.X.....","..x.x.x.x.x.x..."],"SD":["....X.gx....X...","....X.gx....X...","....X...X..gXX..","....X...X...XgXx"],"BD":["........x.x...x.","x.......x.x..x.x","x.x.......x.....","x.x....x..x....."],"CR":["................","x...............","................","x..............."],"HT":["................","................","..............xx","................"],"CH":["....x.x.....x...","....x.x.........","............x.x.","....x.x.......x."]},"n":70},{"l":{"RD":["x.xxxxxxx.x.X.x.","X.x.x.X.........","x.x.x.x.........","........X.x.X.x."],"BD":["x.......x.x...x.","x.x....x.x..x..x","x...........xx..","x.....x.x......."],"SD":["....x.......x..g","g...xg..x.xx.xx.","....X..gxxXx..gx","....X.......X..g"],"LT":["................","........x.xx.xx.","................","................"],"HT":["................","................","............XXx.","................"],"CR":["................","................","................","x..............."],"OH":["................","................","................","....x..........."],"CH":["............x...","....x.x.........","....x.X.X.......","................"]},"n":71},{"l":{"RD":[".x.xXxx.X.......","X.xxX.xxx.xxX.xx","x..xXx.xxx.xXx.x","xx.xXx.xxx.xXx.x"],"BD":["...x...x.....x.x","x..x...xx..x...x","x..x...xx..x..x.","x..x..x.x..x..x."],"SD":["....x.......x...","....x.......x...","....x.......x...","....x.......x..."],"OH":["........x.......","................","................","................"],"CH":["...........x....","................","................","................"]},"n":73},{"l":{"RD":["..x.x.x.x.x.x.x.","x.x.x.x.........","x.......x.x.x.x.","x.x.x.x.x.x....."],"BD":["...x...x..x..x..","x..x...x........","x.x....x..x....x","x.x....xx.x....."],"SD":["....X.......X...","....X...gxxxxxxX","..g.X..g....X...","....X.......xxxx"],"LT":["................","........xxxxxxxx","................","............xxxx"],"CR":["................","................","x...x...........","................"],"CH":["................","............XXx.","................","..............x."]},"n":74},{"l":{"SD":["..xgx.gxx.......","...XggxgX.xxXxxx","xxg.xxxgXxxxXxxx","xgxXxxxg.xxxX.gx"],"BD":["...x..x........x","x.....x...x..x..","x.....x...x..x..","x.....x...x..x.."],"LT":["..........x.XX..","................","................","................"],"RD":["...............x","................","................","................"],"CR":["................","x...............","................","................"],"CH":["x...x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."],"RS":[".....x..........","................","...x............","........x......."]},"n":76},{"l":{"BD":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...xx..xx..x..."],"SD":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."],"CR":["....X...x.x.x.x.","x.x.x.x.x.x.x.x.","x.x.X.x.x.x.x.x.","x.x.X.X.x.xxx.x."],"CH":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."]},"n":77},{"l":{"CH":["xxxx.xxxxxXx....","X....xxXxxxx.xxX","xxxx.xxxxxxx.XxX","xxXx.xxxxxxx.xxx"],"BD":["x...x...x...x...","x.......x.x..x..","x.......x.x..x..","x.......x.x..x.."],"SD":["....x.......xxxx","....x.......x...","....x.......x...","....x.......x..."],"OH":["................",".xx.............","................","................"]},"n":79},{"l":{"BD":["g.xg..x.x.......","g.xx..x.X.......","g.xx..x.X.......","g.xx..x.X......."],"SD":[".x...x......X..g",".x..gx......Xx.g",".x...x......xx..",".x...x......X..x"],"RD":["..x.x.x.x.xxx.x.","X.x.x.x.xxx.x.x.","X.x.x...x.xxx.x.","X.x.x.X.xx.xX.x."],"CH":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."],"CB":["................","................","......x.........","................"]},"n":80},{"l":{"RD":["x.xxxx.xXx.xxxx.","xx.xxx.xxx.xxx.x","Xx.xXx.xXx.xxx.x","Xx.xXx.xXx.x...."],"SD":["....x.......x...","....x.......x...","....x.......x...","....x.......x..."],"BD":["........x..x....","X..x....x..x....","X.......x..x....","x..x....X..x...."],"LT":["................","................","................","............x..."],"CH":["x...x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."]},"n":83},{"l":{"OH":["x.........x.....","......x...xx....","..x.......x.....","................"],"RD":["xx..X.x.xx.x..x.","xx..X.x.x.......","....x.x.xx.x..x.","xx..X.x.xx.x..X."],"HT":["X......xx......x","X...............",".......xx......x","x......xX......x"],"BD":["x...x..x..x.x..x","..x.x..x..x.....","....x..x..x.x..x","..x.x..x..x.x..x"],"SD":["....X.......x...",".......g.gxgxgxx","x...X.......X...","....x.......x..."],"CH":["x.....x...x.....","x.....x...x...x.","..x...x...x...x.","..x...x.......x."]},"n":92},{"l":{"BD":["x..x.x.xx..x...x","x..x.x.x.xx..xx.","x..x.....xx..xx.","x..x......x....."],"CH":["xxxxxxxxxxxxxxxx","XxxxxxXxxxxxxxxx","xxxxXxxxXxxxXxXx","xxxxXxxxxxxxXxxx"],"SD":["............x...","....x.......x...","....x...........","............x..."],"RS":["....x...........","................","............x...","....x..........."]},"n":96},{"l":{"HT":["X......xx......x","x......xx......x","X......xx......x","X......xx......x"],"RD":["xx..X.x.xx.X..x.","xxx.X.x.xx.x..x.","xx..X.x.xx.x..x.","xx..X.x.xx.xx.xx"],"BD":["..x.x..x..x.X..x","..x.x..x..x.X..x","..x.x..x..x.X.X.","....x..x..x.x..x"],"SD":["....x.......x...","....x.......x...","....x.......x...","....x.......x..."],"OH":["................","..........x.x...","x...............","..........x....."],"CR":["................","................","................","...........x...."],"CH":["......x...x...x.","..x...x...x.x...","x.....x...x...x.","..x...x...x...x."]},"n":102},{"l":{"RD":["..xxxxxxxxxxx...","x.xxxx..xxxxX...","X.xxXxXxxxxxX...","..xxx.x.XxXxxx.."],"BD":["..x....x.xx.....","x..x.xx..xx....x","x..x..x..xx.....","x......x........"],"SD":["....x.......x...","....x.......X...","....x.......Xggx","....Xgg.....X..."],"HT":[".............x..","................","................","................"],"LT":["..............xx","..............Xx","................","..............Xx"],"CR":["................","......x.........","................","x..............."],"MT":["................",".............x..","................","................"],"CH":["....x.x.x.x.x.x.","x.x.x.x.x.x.x.x.","x.x.x.x.x.x.x.x.","x.x.x.x.x.x.x.x."]},"n":110},{"l":{"SD":["xxxxxxxxxxxxxxxx","xxxxxxxxxxxxxxxx","xxxxxxxxxxxxxxxx","xxxxxxxxxxxxxxxx"],"BD":["x...xx..x...xx..","x...xx..x...xx..","x...xx..x...x...","xx..xx..xx..x..."],"OH":[".x.x.x.x.x.x.x.x","...x.x.x...x.x.x",".x.x.x...x.x.x.x",".x...x...x...x.x"],"CH":["x.x.x.X.x.x.x.x.","x.x.x.x.x.x.x.X.","x.x.x.X.x.x.x.x.","x.X.x.X.X.x.x.X."]},"n":146}],"POP":[{"l":{"RD":["x...............","................","................","................"],"BD":["x.....x...x.....","x.....x.........","x.....x.........","x.....x........."],"SD":["....x.......x...","............x...","................","....x.......x..."],"CH":["....x...x...x.x.","x...X...x...X...","....x...x...X...","x...x...x...x..."],"CR":["................","................","x...............","................"],"RS":["................","....x...........","....x.......x...","................"]},"n":34},{"l":{"CH":["x...x...x...x...","x...x.x.x...x...","....x.x.x...x...","................"],"SD":["....x.......x...","............x...","............x...","..g.x.x.XgxX...."],"BD":["......x.........","x.....x.......x.","x.....x.........","x..............."],"CR":["................","................","x...............","................"],"OH":["................","................","................","X.x.x.X........."],"LT":["................","................","................","............xXX."],"RS":["................","....x...........","....x...........","................"]},"n":39},{"l":{"BD":["........x..x....","xx....x...x.....","x.x...x...x.....","x.x...x...x....."],"CH":["........X.x.X...","Xx..X...X...Xx..","X...X...X.x.X...","X.x.X...X.x.X.x."],"SD":["............x...",".x..x.......x...","....x.......x...","....x.......x..."]},"n":43},{"l":{"CH":["..X...xx.xx...xx","x.x...xx.xx.....","x.X...xx.xX...xx","..x...xx.xX....."],"SD":["....x.......x...","....x.....x.x...","....x.......x...","....x.......x..."],"BD":["........x.......","x.......x.......","x.......x.......","x.......x......."],"OH":["................","..............x.","................","..............x."]},"n":44},{"l":{"SD":[".gg.X....g..X..g","....X.......xg..","ggg.x....gg.x...","ggg.x....gg.X..."],"CH":["..x.x.x.x.x.X.x.","x.x.X.x...x.X.x.","x.x.X.x.x.x...x.","x.x.X.x.x.x.X.x."],"BD":["..........x....g","X.........x....g","x.........x....g","x.........X....g"],"OH":["................","........x.......","............x...","................"]},"n":46},{"l":{"SD":["..g.X.......x...","....x.......x...","....X.....g.x...","..g.X.....g.x..."],"CH":["..x.X.x.x.x.x.x.","x.x.x.x.x.x.X.x.","x.x.X.x.x.x.X.x.","x.x.x.x.x.x.x.x."],"BD":["..........x....g","x.........X....g","X.........x....g","x.........x....g"]},"n":46},{"l":{"CH":["X.x.x.x.x.x.x.x.","x.x.X.x.x.x.x.x.","x.x.x.x.x.x.X.x.","x.x.X.x.x.x.X.x."],"BD":["X.........X....g","x.........X....g","x.........X....g","g.........X....g"],"SD":["....Xg......Xg..","....X.......X...","....Xg...g..Xg..","....X....g..X..."]},"n":47},{"l":{"SD":[".g..xg.g.g..X...","gg..X.......x...","gg..x.....g.x...","..g.x..g.x.gXg.X"],"CH":["..x.X.x.x.x.X.x.","x.x.x...x.x.X.x.","x.x.X.x.x.x.x.x.","x.x.x...x.x....."],"BD":["..........x....g","x.........x....g","X.........x....g","x.........X....."],"OH":["................","......x.........","................","......x........."],"LT":["................","................","................","..............x."]},"n":47},{"l":{"BD":["..x.x.x.x....x..","..x..x..x.......","x.x...x.x.......","x.x...x...x....."],"SD":["..g.X.g.....X...","g...X...g...X..g",".g..X.......x.g.",".g..X..g.g..X..."],"CR":["........x.......","................","................","................"],"CH":["............x...","X.x.X...x.x.x.x.","X.x.X.......X.x.","x..............."],"OH":["................","................","........x.......","..x.X.x.x.x.X..."],"CB":["....x...........","................","................","................"]},"n":47},{"l":{"BD":["g.........x....g","x.........X.....","X.........x....g","x.........x....."],"SD":["..g.x..g....x...","....x..g.x.gXg.X",".gg.xg......Xg..","gg..x....x.g.gXX"],"CH":["..x.X.x.x.x...x.","..x.x...x.x.....","X.x...x.x.x.X.x.","x.x.x...x......."],"OH":["............x...","x.....x.........","....x...........","......x........."],"LT":["................","..............x.","................","................"],"HT":["................","................","................","..........x....."],"MT":["................","................","................","............x..."]},"n":48},{"l":{"CH":["..x.x.x.X.x.x.x.","X.x.x.x.X.x.x.x.","x.x.x.X.x.x.x.x.","x.x.x.x.X.x.x.x."],"SD":["....X.......x.g.","....x.g.....x...","....x.......X...","....x.......x..."],"BD":["..........x....x","x.........x....g","x.........X....g","x.........X....x"]},"n":48},{"l":{"SD":[".g..x..ggg..x..g","...x..g.gXx.....","....X.g..g..x..g",".g.gxgXx.Xx..xx."],"CH":["..x.x.x.x.x...X.","xX...x..........","..X...Xxx.......","................"],"BD":["....x...x...x...","x..x............","x...x...x...x...","xx..x..........x"],"OH":["................",".......x........","..........X...X.","x.x............."],"MT":["................","................","................","........x...x..."],"HT":["................","................","................","...........x...."]},"n":48},{"l":{"SD":["g...x.ggg...Xx..","....x..g....x..g","....x..gg...Xx.g","gg..Xx.gggg.X..."],"CH":["..x.x.x.x.x.x...","x.x.x.x...x.x.x.","x.x.X.x.x.x.X.x.","x.x.X.x.x.x.X.x."],"BD":["........x.......","x.........x.....","x.......x.......","x.........x....."],"OH":["................","........x.......","................","................"],"RS":["................","................","................","..x............."]},"n":49},{"l":{"CH":["..x.X.x.x.x.x.x.","x.x.X.x.x.x.X.X.","x.x.x.x.x.x.x.x.","x.x.x.x.x.x.x.x."],"SD":["....X..g.g..X...","....X....g..X..g","....X..g.g..X...","....X....g..X..."],"BD":["..........X....x","x.........x....x","X.........x....x","x.........x....x"]},"n":50},{"l":{"CH":["..x.X.x.X.x.x.x.","x.x.x.x.x.x.x.x.","x.x.x.x.x.x.x.x.","x.x.X.x.X.x.x.x."],"SD":["....x...........","....x...........","............x...","....x.......x..."],"BD":["........x...x...","x.........x.x...","x.......x...x...","x.........x.x..."],"RS":["............x...","............x...","....x...........","................"]},"n":50},{"l":{"SD":["..g.x....g..x...","....xg......X...","..g.x....gg.x..g",".gg.Xg.g....X..."],"CH":["..x...x.x.x.x.x.","x.x.X.x.x.x.X...","x.x...x.x.x.X.x.","x.x...x...x.X..."],"OH":["....x...........","..............X.","....x...........","....x...x.....X."],"BD":["..........x...x.","x........xx.....","x.........x...x.","x........xx....."]},"n":50},{"l":{"CH":["x.x.X.x.x.x.x.x.","x.x.x.x.X.x.x.x.","x.x.x.x.x.x.x.x.","X.x.X.x.X.x.x.x."],"SD":["....X...........","....X.......x...","....x.......x...","....x.......x..."],"BD":["........x...x...","x........x..x...","x.......x..x...x","..........x.x..."],"RS":["............x...","................","................","................"]},"n":51},{"l":{"CH":["x.x.X.X.X.x.X.x.","x.x.x.x.X.x.X.x.","x.x.X.x.X.x.X.x.","x.x.X.X.X.x.X.X."],"SD":["....x.......x...","....x.......x...","....x.......x...","....x.......x..."],"BD":["..........X....x","X.........x....x","x.........X....x","x.........x....x"]},"n":51},{"l":{"BD":["x........xx.....","x........xx.....","x........xx.....","x........xx....."],"SD":["....x.......x...","....x.......x...","....x.......x...","....x.......x..."],"CH":["x.x.x.x.x.x.x.x.","x.x.x.x.x.x.x.x.","x.x.x.x.x.x.x.x.","x.x.x.x.x.x.x.x."]},"n":52},{"l":{"SD":[".g..X..g.g..X...",".g..x.......X..g",".g.XX.......x...",".g..X.....g.X..."],"CH":["..x.X.x.X.x.X.x.","X.x.X.x.X.x.X.x.","............X...","X.x.X.x.x.x.X.x."],"BD":["..x...x...x...x.","x.x...x...x...x.","x....x..x.....x.","..x...x...x....."],"OH":["................","................","x.x.............","................"],"CR":["................","................","........x.......","................"]},"n":52},{"l":{"BD":["x.........x....x","X.........X....x","X.........x....x","x.........X....x"],"CH":["x.x.x.x.x.x.X.x.","x.x.x.x.x.x.X.x.","x.x.x.x.X.x.X.x.","x.x.x.x.x.x.X.x."],"SD":["....x.......x...","....x.......x...","....x.......x...","....x.......x..."]},"n":52},{"l":{"CH":["..x.X.x.X.x.X.x.","X.x.X.x.X.x.X.x.","X...X.x.X.x.X.x.","X.x.X.x.X.x.X.x."],"BD":["..x...x...x.....","x.x...x...x.....","x.x...x...x.....","x.x...x...x....."],"SD":["....X....g..X...","....X.......X...","....X.....g.X...","..g.X....g..X..."]},"n":53},{"l":{"BD":["x.......x.......","x.......x.......","x.......x.......","X.......X......."],"CH":["x.x.x.xx.xx.x.Xx","x.X.x.xx.xx.x...","x.x.x.xx.xx.x.xx","x.X.X.xx.xX.x..."],"SD":["....x.......x...","....x.......x...","....x.......x...","....x.......x..."],"OH":["................","..............x.","................","..............x."]},"n":54},{"l":{"SD":["..gxX.g.....x...","....X.g.....x.g.","....x..g....x...","....X.g.....X..g"],"BD":["......x.x.......","x.x...x...x.....","x.x...x.x.....x.","..x.....x.x...x."],"CR":["........x.......","....x...........","................","................"],"RD":["................","................","................","....X...x...X..."],"CH":["x.......x...x...","x...x...x..x....","x..x....x...x...","x...x...x...x..."],"CB":["............x...","x...x...x...X...","X...x...x...x...","x..............."]},"n":54},{"l":{"SD":[".g..X.g..g..X.g.",".g..x.g..g..X.gg",".g..X.g..g..xg..",".g..x.x...xg.xXg"],"CH":["..x...xx......Xx","x.X...xxx.x...xx","x.x...xxx.x..x.x","x.X...X.x.x....."],"BD":["....x...x...x...","x...x...x...x...","x...x...x..x...x","....x...x...x..."],"OH":["..........x.....","................","................","............x..."]},"n":54},{"l":{"RD":["x...x....x......","x...x...x.......","x...x...........","x...x...x.x.x..."],"SD":["....x....g..x...","....x.......x...","....x...xx......","....X.....g.X..."],"BD":["......x.........","x.....x.........","x.....x.........","x.....x.......x."],"CR":["........x.......","............x...","................","................"],"LT":["............x.x.","................","............xxx.","................"],"MT":["................","................","..........xx....","................"],"CH":["....x...X...x...","x...X...x...x...","x...x...x...X...","X...x...x...x..."],"RS":["..............x.","................","................","................"]},"n":55},{"l":{"CH":["..x.X...X.x.X...","X.x.X.x.X.x.X.x.","x.x.X.x.X.x.X.x.","x.x.X.x.X.x.X.x."],"BD":["..x...x...x.....","x.x...x...x.....","x.x...x...x.....","x.x...x...x...x."],"SD":["....x.......x...","....x.......x...",".x..x....x..x...",".x..x.......x..."]},"n":56},{"l":{"CH":["..x.x.x.x.X.x.X.","................","......Xxx...x.x.","x.....xxx.x.x.xx"],"BD":["..x...x...x.....","x.x.....x.x....x",".....x....x...x.","x.........x....."],"SD":["....x..ggx...x.g",".gg...xg.gxxxX..","....x..g.g..Xg.g","gg..X.x..g..X..g"],"OH":["................","x.x.x.x.x.x.....","..x.......x.....","..x............."],"CR":["................","...............x","................","................"],"RS":["................","....x...........","................","................"]},"n":57},{"l":{"SD":[".gg.x..g.x..x.g.",".g..X.xg.g.gXxXg","....X.g..g..x...",".gg...x..g..x..g"],"OH":["..X.............","..X.....x.X.....","..x.............","......x........."],"BD":["....x...x.x.x...","x.x...x.x.x.....","x...x...x.x.....","x..x....x...x..."],"CH":["......x.x.X...Xx","x...x.X.........","......xxx.x...x.","x.x....xx.x.x.xx"],"CR":["................","................","x...............","................"],"RS":["................","................","................","....x..........."]},"n":58},{"l":{"BD":["x.....x...x...x.","xx....x.........","......x...x...x.","xx....x...x...x."],"CH":["....X.x.x.x.x.x.","..x.x.x.x.x.x.x.","x.x.x.x.x.x.x.x.","X.x.X.x.x.x.X.x."],"SD":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."],"OH":["................","x...............","................","................"]},"n":60},{"l":{"BD":[".g..X...x...x...","g.....x...X...x.","X.........x...x.","X....x..x.x.g.x."],"CH":["..x.x.x.X.x.X.x.","X.x.x.x.X.x.X.x.","..x.X.x.x.x.x.x.","..x.X.x........."],"SD":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x..xxxx."],"OH":["................","................","x...............","X.......X.x....."]},"n":61},{"l":{"SD":[".g..x.xg...gxxxx","....X.x..g..X.x.",".g..x.x..g..X.x.",".g....x..g..X..."],"BD":[".x..x.x.x.x.x..x","....x...x...x...","x...x...x...x...","x...x...x.x...x."],"OH":["..x.x.x.x.x.....",".x........x.....","..x.......x.....","..x.......x...x."],"HT":["............x...","................","................","................"],"CR":["...............x","................","................","................"],"CH":["................","......x.......Xx","x.....X.x.....Xx","x.....xxx...x..."],"RS":[".........x......","................","................","....x..........."]},"n":64},{"l":{"CH":["..x.x.x.x.x.X.x.","X.x.x.x.X.x.X.x.","X.x.X.x.x.x.x.x.","x.x.x.x.X......."],"SD":["....X...X...X...","x...x...X...x...","x...x...x...x...","x...x...x.gxX..."],"BD":["....x...x...x...","x.x...x...xx..x.","x...x...x.x.x.x.","x.x.x.x.xx...x.."]},"n":66},{"l":{"SD":[".g..x.xg.gxxxxxx","....xg.g.g..X..g",".g..X.x..g..X.x.",".g..X.xg.gg.X.gg"],"OH":["..x.x.x.x.......","..x.......x.....","..x.......x.....","..x.....x.x...x."],"BD":["....x.x.xx......","x...x...x...x...","x...x...x...xx..","x...x.x.x.x.x.x."],"CR":["................","x...............","................","................"],"CH":["................","....x.X.x.....x.","x...x.Xxx...x.Xx","x...x.x.....x..."]},"n":66},{"l":{"OH":["..Xx...x........","................","..........Xx....","................"],"BD":["..x.x.x.x..x.x..","x...x...x...x...","x...x...x...x...","x...x...x...x..x"],"SD":["....x.X..xx..gxx","....X.......X...","....X........xxg","....X.......X..."],"HT":["........x.......","................","................","................"],"MT":["............x...","................","................","................"],"CR":["................","x...............","................","..x............."],"CH":["................","..x...xxxxX...xx","xxX..xXxxx......",".x...xxxxxXx.xxx"],"RD":["................","................","................","x..............."]},"n":69},{"l":{"SD":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...x.x...x.x..."],"BD":["......x...x...x.","X.........x...x.","X.....x.......x.","g.x...x.X.....x."],"RD":["......x...x...x.","X.x.X.x.........","................","................"],"CR":["................","................","x...............","................"],"LT":["................","................","................","..........x.x..."],"CH":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."],"CB":["....x...x...x...","..........x...x.","....X.x.x.xxx.x.","x.x.X.x.X......."]},"n":71},{"l":{"BD":["..x.x...xx.x....","x...x.x.x.x...x.","x.x...x...x...x.","..x...x...x...x."],"OH":["..x.x.x.x.X.X...","..x.............","................","................"],"SD":["....g.X.g.xg.X..","....x.xg.g..X.g.",".g..x.g..g..x...","....xg.ggx..X.gg"],"CR":["................","x...............","................","................"],"RD":["................","........x...X.xx","x...x..xx...X..x","....X...X...X..."],"CH":[".............x..","....x...x...x...","x...x...x...x...","x...x...x..x...."],"CB":["................","......x...x.....","..X...x...x...x.","..X...x...x...x."]},"n":74},{"l":{"BD":["..x...xx..x....x","......x...x..x..","x.....x.x.x.....","x...x...x...xx.x"],"RD":["..X.....X.......",".x......x...x.X.","..x...x...x...x.","..x...x.x...x..."],"SD":["....Xg.g.xxxxxxx","....X..ggx..X..g",".g.x.ggg.x..Xg.g","gg...g.g.g..X.xg"],"HT":["..........x.....","................","................","................"],"CR":["...............x","................","................","................"],"CH":["....X..X....x...","...x....x...x...","x...X...x...x...","x...x...x...x..x"],"RS":["................","................","................","....x..........."],"CB":["....x.x.........","......x...x.....","x...x...x...x...","x...x.....x...x."]},"n":78},{"l":{"CH":[".xxxXxxxXxxxXxxx","XxxxxxxxXxxxXxxx","XxxxXxxxxxxxxxxx","xxxxxxxxXxxxXxxx"],"SD":["..g.X..x....x...","....x..x....x...","....X..x....X...","....x..x....x..."],"BD":[".........gX..x.g","X..x.....gx..x.g","X..x.....xx..x.g","x..x.....gx..X.g"]},"n":90},{"l":{"CH":[".xxxXxxxxxxxXxxx","xxxxXxxxxxXxxxxx","XxxxXxxxxxXxXxxx","xxxxXxxxxxxxxxxx"],"BD":["...x...x.xx..x.x","x..x...x.xx..x.x","x..x...x.xx..x.x","x..x...x.xx..x.x"],"SD":["....X.......Xg..",".g..x.......X.g.","....X..g....xgg.",".gg.x.......xg.."]},"n":98},{"l":{"CH":[".xxxXxxxXxxxxxxx","xxxxXxxxxxxxXxxx","XxxxxxxxxxxxXxxx","XxxxxxxxxxxxXxxx"],"BD":["...x.....xx..x.x","x..x.....xx..x.x","x..x.....xx..x.x","x..x.....xx..x.x"],"SD":["....x..x...gx...","..g.x..x...gx...","...gX..x....X...","...gX..x...gx..."]},"n":98},{"l":{"CH":["xxxxXxxxxxxxXxxx","xxxxXxxx.xxxxxxx","xxxxXxxxxxXxx.xx","XxxxXxxx.xxxxxxx"],"BD":["x..x...x.xx..x.x","x..x...x.xx..x.x","x..x...x.xx..x.x","x..x...x.xx..x.x"],"SD":["..g.x.....ggX...",".g..........x.g.","....x...........",".g..X.......Xg.."],"OH":["................","........x.......",".............x..","........x......."],"RS":["................","....x...........","............x...","................"]},"n":100},{"l":{"CH":[".xxxxxxxxxxxxxxx","xxxxxxxxxxxxxxxx","xxxxxxxxxxxxxxxx","xxxxxxxxxxxxxxxx"],"SD":[".gx.X.gx.x..X..x",".xx.x.gx.g.....x",".xx.x..x.x..X.gx",".xx.X..x.x.....x"],"BD":["...x.....xx..x..","x..x.....xx..x..","x..x.....xx..x..","x..x.....xx..x.."],"RS":["................","....x.......x...","................","............x..."]},"n":109}],"SAMBA":[{"l":{"SD":["ggxg..gxgxgx.ggx","gg.X.ggxggxX.ggx","ggxX.ggxggXX.gx.","gg.X.gxxg.gg.ggx"],"BD":["...gX..gX.g.X..g","X..gx..xx..xx..g","x..xx..gx..gx..g","x.g.X..xx..gx..x"],"LT":["....x.......x...","....x.......X...","....x.......x...","....x.......X..."],"HT":[".....x..........","................","................","................"],"OH":["................","................","................",".........x......"],"CH":["..x...x...x...x.","..x...X...X...x.","..x...x...x...x.","..x...x...x...X."],"RS":["................","..x..........x..","...............x","..x........x...."]},"n":71},{"l":{"SD":["..xx.gxggXxx.xxx","xgxxXXXx.......x","..xx.gxggxxx.xxx","xxxxxXxgxXxxgg.x"],"BD":["...xx..gx..gx...","X...............","X..xx..xx..gx..g","x....x...x..X.x."],"LT":["....x.......x...","..............x.","....x.......x...","................"],"HT":["................","X.......xxx.....","................","............X..."],"MT":["................","...........XxX..","................","..............x."],"RD":["................","................","x...............","................"],"CH":["x.....x...x...x.","X...............","......x...X...x.","............x..."]},"n":78},{"l":{"SD":[".xxX.x.x........","..xX.x.x.xxX....",".xxXgx..x.......","...x.x.x.x......"],"BD":["....x...x...x...","x...x...x...x...","x...x...x...xx..","x...x...x......."],"LT":["....x.x.......xx","....x.x.....xxxx","....x.xx........","....x.x........."],"MT":["........x...XX..","................",".........x......","................"],"HT":[".........xxx....","........x.......","x........xX.....","........X......."],"CR":["................","x...............","................","x..............."],"CH":["..x...x...X...x.","..X...x...x...x.","..x...x...x...X.","..x...x........."],"RS":["................",".x..............","................","................"]},"n":80},{"l":{"SD":[".gxx.g.g.ggx..xg","..xx.g.g.gxX..xg","g.xx.XxxXXxgxXxx","ggxX.g.x.gxx...."],"LT":["....x.x.....xx.x","....x.X.....xx.x","....x...........","....X.x.....xxXx"],"BD":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."],"HT":["........x.......","........x.......","................","........x......."],"MT":["................","x...............","x...............","................"],"CR":["................","................","................","x..............."],"CH":["..x...x...x...x.","..x...x...x...x.","..x...x...x...x.","..x...x...x...x."],"RS":["................","................",".........x...x..","................"]},"n":82},{"l":{"SD":["..g..gxgxXgx.gxx","xxxxXX.....xXx.x","..gx.gxgg.gx.gxx","xxxxxxxxgxXx.xXx"],"BD":["...gx..xx..gx...","X.............x.","X..gx..gx..gx..x","x..gx..g....X..."],"LT":["....x.......x...","......x.xx....x.","....X.......x...","....x.......X..."],"MT":["................","x...............","................","................"],"HT":["................",".......xx.......","................","................"],"CR":["................","................","x...............","................"],"CH":["..x...x...x...x.","X..xX.xx.x..X...","......x...x...x.","..x...x.......x."],"RS":["...X............","...............g",".........X......","................"]},"n":82},{"l":{"SD":[".xxx.xxggXgx.gxx","gxxx.xxx.......x","gxxx.xxxgXgx.xgx","gxx..xxxXxxXXxXx"],"BD":["...xX..xx..gX..g","x..gx...X.......","X..xx..gx..gx..g","x..gx..........."],"LT":["....X.......x...","....x...........","....x.......x...","....x....X......"],"HT":["................","........xxxXXx..","................","................"],"MT":["................","..............x.","................","..............x."],"CH":["......x...x...x.","..x...X.....x...","......x...X...x.","..x...x........."],"RS":["x...............","................","x...............","...x............"]},"n":83},{"l":{"SD":["xxxx.xxxxxgg.xxx","xxxx.......xXX.x","..gx.gx.gxxx.xxx","xxxxXXXxX.xxx.x."],"BD":["...gx..gx..gx...","X.......x.x.x...","X..gx..gx.g.x...","X..............."],"LT":["....x.......x...","..........X...x.","....x.......x...","...............X"],"HT":["................","....xxxx........","................","x..............."],"OH":["................",".......x........","................","................"],"MT":["................","........x.......","................",".........xx.xx.."],"CR":["................","................","x...............","................"],"CH":["..X...x...x...x.","................","..x.......x...x.","...........xX..."],"RS":["................",".........x......",".......X.X......","................"]},"n":84},{"l":{"SD":["...x.g.g.gxx....",".........xXx....","...x.g.g.gxx....",".xXx........xXXx"],"BD":["....x...x...x...","x...x...x...x...","xx..x...x...x...","x...x...x...xx.."],"LT":["....X.x.........","......Xxx.....xx","....x.x.....xxxx","..........Xx...."],"MT":["........x.......",".xxxxx......xx..","........x.......","x......xxx......"],"HT":["............xxXx","................","................","....Xxx........."],"CR":["................","................","x...............","................"],"CH":["..x...x...x...x.","..x...x...x...x.","..x...x...x...x.","..x...x...x...x."]},"n":85},{"l":{"BD":[".x..x...x...x...","x...x...x...x...","xx..x...x...x...","x...x...x...x..."],"SD":["..gx.g.g.gxx....",".........X.x.g.x",".ggx.g.g.gxx.g.x","xxxxXXXx........"],"LT":["....x.x.....xxxx","......Xxx.x...X.","....x.X.....x.x.","................"],"MT":["........x.......","xxx.x.......x...","........x.......","x.............xx"],"HT":["................","...x.x..........","................","........xxXxXx.."],"CR":["................","................","x...............","................"],"RD":["................","................","................","..............x."],"CH":["..x...x...x...x.","..x...x...x...x.","..x...x...x...x.","..x...x...x...x."]},"n":86},{"l":{"BD":[".x..x...x...x...","xx..xx..x...x...","x...x...x...x...","xx..x...x...x..."],"SD":["..gx.g.g.gxx....",".X.xx.xXxxxxx..x","..gx.g.g.gxx....",".xx.X..xXx......"],"LT":["....X.x.....xxxx","................","....X.x.....Xxxx","..............Xx"],"MT":["........x.......",".............Xx.","........x.......","......x...xxxX.."],"CR":["................","................","x...............","................"],"HT":["................","................","................","...x.x.........."],"CH":["..x...x...x...x.","..x...x...x...x.","..x...x...x...x.","..x...x...x...x."],"RS":["................","..X..X..........","xg..............","................"]},"n":87},{"l":{"SD":["xxx.gxx.Xx..x..x","xxxXgxx.Xgxxx..g",".xxXgxxxxxXx..g.","xgxXgxxxxxg.gx.g"],"BD":["X..xX..gx..gX..g","X..gX..gX..gX..g","x..gX..gX..gX..g","X..gX..gx..gx..g"],"LT":["...x............",".............Xx.","................","..............X."],"MT":["..........xx....","................","................","................"],"HT":[".............xx.","................","................","................"],"OH":["................","................",".............x..","................"],"CH":["..x...x...x..x..","..x...x...x...x.","..x...x...x...x.","..x...X...xX..X."],"RS":[".......x........",".......x.......x","x...........x..x","................"]},"n":87},{"l":{"SD":["g.xX.x.x.gxx....",".xxX.x.x.xxx....",".xxX.x.g.xxx....","...............X"],"BD":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...x...xx..x..."],"LT":["....X.x.....xxxx","............xxxX","............xxxx","............X.x."],"HT":["........x.......","x.......x.......","x.......x.......",".xxxxx.........."],"MT":["................","....x.x.........","....x.x.........","......xXxx.X...."],"CH":["..x...x...x...x.","..x...x...x...x.","..x...x...x...x.","..x...x...x...x."]},"n":89},{"l":{"BD":["X..gX..gx..gX..g","x..xX..gX..gX..g","x..gX..gx..gX..g","x..xx..gx..gX..g"],"SD":[".Xgx.ggXgxXX.xx.","gxXx.xxxxx...xxx","x.gx.gxxxxxx.xxx","xXxxxxxgxXxxggxx"],"LT":["....X.......x...","....x.......x...","....x.......x...","............X..."],"CH":["..x...X...X...x.","..x...x...x...x.",".Xx...x...x...x.","..x...x...x...x."],"RS":[".........x.....x","..........xx....","................",".......x........"]},"n":90},{"l":{"HT":["x.......X.......","x.......x.......","X.......x.......","x.x.....x......."],"SD":[".XxX.g.x.xxx....",".xgx.gxX.xx.....",".xxx.x.x.xxx....",".X.X.x.x.gxx...."],"MT":["....x.x.........","....x...........","....x.x.........","....x.x........."],"BD":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."],"LT":["............xxxX","............xxxx","............xxxx","............XxxX"],"CH":["..x...x...x...x.","..x...x...x...x.","..x...x...x...x.","..x...x...x...x."],"RS":["................","...........x....","................","................"]},"n":91},{"l":{"SD":["xxx..xxxxxxxxXxx","xXxxggxxxXg..gx.","x.gg.xx.xxxX.xxX","gXgX.xxxxxxX.xxx"],"BD":["...gX..gX..gX..x","x..xx..gx..gx.g.","X..gx..gx..gx..g","x..gx..gx..gx..g"],"LT":["....x...........","....X.......X...","....x.......x...","....x.......x..."],"CH":["..x...x...x...x.","..x...x...x...x.",".xx...x...x...x.",".x....x...x...x."],"RS":["...x............","...........x..x.","...x...x........","................"]},"n":91},{"l":{"SD":[".xgxxxxgxgxg...X","..xx.g.gxgx...gX","xxx..g.gXgXx..gX","xxxX.g.gxgxg..gX"],"BD":["...xx..xx..xx..x","x..xx..xx..xx..x","x..xx..xx..xx..x","x..xx..xx..xx..x"],"HT":["............xxx.","................","................","................"],"CR":["...............x","................","................","................"],"LT":["................","....x.X.....xx..","....x.X.....xx..","....x.X.....xx.."],"CH":[".x...x...x...x..","..x...x...x...x.","..x...x...x...x.","..x...x...x...x."],"RS":["................","...........x....","...x............","................"]},"n":92},{"l":{"BD":["x...x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."],"SD":[".x.X.x.xXxxx..x.","xxgx.x.gXxxx..x.","XxxX.x.x........","..gx.x.x.xxx..x."],"LT":["....x.x.....xx.x","....x.x.....xx.x","..............xx","x...x.x.....xx.x"],"MT":["................","................","....X.x.....Xx..","................"],"HT":["................","................",".........xxx....","........x......."],"CR":["................","................","................","x..............."],"CH":["..X...x...x...x.","..x...x...x...x.","..x...x...X...x.","..X...x...x...x."],"RS":["..X.............","..........Xg....","................","................"]},"n":92},{"l":{"SD":["..gXgxXgxxgXgxg.","xxxxgx..XxxXgxxx","xxxxgxxgxgxxgXxg","gxgXgXxgxxggxxxg"],"BD":["...xx..xx..xx..x","x..xx..xx..xx..x","x..xx..xx..xx..x","x..xx..xx..xx..x"],"CH":["..x...x...x...x.","..x...x...x...x.","..x...x...x...x.","..x...x...x...x."],"RS":[".x.............x","......xx........","................","x...........x..."]},"n":92},{"l":{"SD":["xxxx.xg.gXgx.xxx","..gX.xxXxxXX.xx.","xxxx.xx.gXgx.xx.","xxxx..g...gx.xg."],"BD":["...gX..xx..gx..x","X..gX..gx..xx..x","x..xx..xx..xX..g","x..gX..gX..gX..x"],"LT":["....x.......x...","x...x.......x...","....x.......x...","....x.......x..."],"HT":["................",".x..............","................",".....x.x........"],"CH":["..x...x...x...x.","..x...x...x...x.","..x...x...x...x.","..x...x...x...x."],"RS":[".......x........","...............X",".......x.......X","........gX.....x"]},"n":93},{"l":{"SD":["..xx.x.g.xxx....",".xxx.x.x.xxX.x.x","xxxx.x.x.xxX....",".xxX.x.xXxgX..x."],"BD":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...xx..x...x..."],"MT":["....x.x.........","....x.x.........","................","....x.x........."],"HT":["........x.......","x.......x.......","x.......x.......","x..............."],"LT":["............xxxx","............x.x.","....x.X.....xxxX","............xX.x"],"CH":["..x...x...x...x.","..x...x...x...x.","..x...x...x...x.","..x...x...x...x."],"RS":["................","................","..x.............","................"]},"n":94},{"l":{"SD":["xxxxxxx.x.g..xxx","xxxx.xxxgXg..xxX","xxXx.xxxgXg..xx.","xxXx.xx.g.gX.xx."],"BD":["...xx..gx..gx..x","x..xX..xx..gX..x","x..xx..gx..gX..g","x..gX..gx..gX..g"],"LT":["............x...","....x.......x...","....x.......x...","....x.......x..."],"CH":["..x...x...x...x.","..x...x...x...x.","..x...x...x...x.","..x...x...x...x."],"RS":[".......x.x.x....","...........x....","...........x...x",".......x.x.....x"]},"n":94},{"l":{"SD":[".xxXgxg.Xgxx...x","xg.XggxxXgx...xx","xgxXggxxXgXg..g.","x.xXgx..Xgxxxxxg"],"BD":["...xx..xx..xx..x","x..xx..xx..xx..x","x..xx..xx..xx..x","x..xx..xx..xx..x"],"CH":["..X...x...x.X.x.","..x...x...x.X.x.","..x...x...x...x.","..x...x...x...x."],"LT":[".............x..",".............x..","............x...","................"],"OH":["................","................",".............x..","................"],"RS":[".......x......x.","..x........x....","...............x",".x....xx........"]},"n":94},{"l":{"BD":["x...x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."],"SD":[".xxX.x.x.xxx....",".xxX.x.x.xx.....",".xxx..x..xxx....",".xxx.x.x.xXX..x."],"MT":["....x.x.........","....x.x.........","....xx.x........","....x.x........x"],"HT":["........x.......","x.......x.......","x.......x.......","x.......x......."],"LT":["............xxxx","............xxxx","............xxxx","............xx.x"],"CH":["..x...x...x...x.","..X...X...X...x.","..x...x...x...x.","..x...x...x...x."],"RS":["................","...........x....","................","................"]},"n":96},{"l":{"BD":["x...x...x...xx..","xx..x...x...x...","x...x...x...x...","x...x...x...x..."],"SD":[".xxX.x.x..xX.x.x",".xxX.x.x.xxx....",".xxX.x.x.xxx...x",".xxX.x.x.xxx...."],"MT":["....x.x.........","....x.x.........","....x.x.........","....x.x........."],"HT":["........xx......","x.......x.......","x.......x.......","x.......x......."],"LT":["............x.x.","............xxxx","............xxx.","............xxxx"],"CH":["..x...x...x...x.","..x...x...x...x.","..x...x...x...x.","..x...x...x...x."]},"n":97},{"l":{"SD":["xxx.xxXxXxxx.xxX","xxxxgxXxxxx..xxx","xxxxxxXxxxXxxxx.","Xx.gxxXxxxxx.xxx"],"BD":["x..x..x.x..x....","x..x....x..x....","x..x....x..x....","x..x....x..xx..."],"LT":["............x...","............x...","............x...","............x..."],"CH":["..x...x...x...x.","..x...x...x...x.","..x...x...x...x.","..x...x...x...x."],"RS":["...X............",".....x.....X....","................","...x............"]},"n":97},{"l":{"BD":["x..xx..xx..xx..x","x..xx..xx..xx..x","x..xx..xx..xx..x","x..xx..xx..xx..x"],"SD":[".xggxXxggxggxxxg","xxgXgxxxXgxxxxxg","g.gxgx..Xgx.x..x","Xx.XgxxxXgxx.xxx"],"LT":["................","................",".............x..","................"],"CH":["..x...x...x...x.","..x...x...x...x.","..x...x...x...x.","..x...x...x...x."],"RS":[".x......x.......","................","xx....xx...x....","..x.........xx.."]},"n":97},{"l":{"SD":[".xgXgxxx.xg.x...","x.xxgx.gXgx.xXxx","gxgxgxxxXgxxgxxx","xxgxgXxxxXxgxXxx"],"BD":["...xx..xx..xx..x","x..xx..xx..xx..x","x..xx..xx..xx..x","x..xx..xx..xx..x"],"HT":["........X.xX..x.","................","................","................"],"CH":["..x...x...xx..x.","..x...x...x...x.","..x...x...x...x.","..x...x...x...x."],"CR":[".............x..","................","................","................"],"RS":["................",".x....x....x....","x...............","................"]},"n":98},{"l":{"RD":[".xx.x.x.x.X.xx.x",".xx.x.x.X.X.xx.X",".xx.x.x.x.x.xx.x",".Xx.x.x.x.x.xx.x"],"SD":["....gg.....g.x.x",".xxx......Xg.x.x",".X.x.g....Xg.x.x",".Xx..g.g..xg.x.x"],"BD":["....x.x.x..xx..x","x...x.x.x..xx..x","x...x.x.x..xx..x","x..xx.x.x..xx..x"],"CH":["..x...x...x...x.","x.x...x...x...x.","..x...x...x...x.","..x...x...x...x."],"RS":[".x........x.....","................","................","................"]},"n":101},{"l":{"SD":["xxxx.gxX.Xgx.xxx","xxxx.gxxgXgx.xx.","xxxx.xx.g.gX.xx.","xxxX.xx.g.gX.xx."],"BD":["x..xx..xx..xx..x","x..xx..xx..xx..x","x..xx..xx..xx..x","x..xx..xx..xx..x"],"LT":["....x.......x...","....x.......x...","....x.......x...","....x.......x..."],"CH":["..x...x...x...x.","..x...x...x...x.","..x...x...x...x.","..x...x...x...x."],"RS":["................","...............x",".......x.x.....x",".......x.x.....x"]},"n":102},{"l":{"BD":["x..xx..xx..xx..x","x..xx..xx..xx..x","x..xx..xx..xx..x","x..xx..xx..xx..x"],"SD":[".Xxxgxxx.xxxgxxx","g.xxgx..Xgxxx..x","xxxXgx.xx.xx.gxx","XxxXgxx.Xgxx...x"],"LT":["................",".............x..","............x...",".............x.."],"HT":["................","................",".........x......","................"],"CH":["..x...x...x...x.","..x...x...x...x.","..x...x...x...x.","..x...x...x...x."],"RS":["........x....x..","xx....xx........","......x.........",".......x....x..."]},"n":102},{"l":{"SD":[".xxx.xxxxXX..x..","...X.xxxxxxx.xx.","gxxx.xxXxxxx.xxX","gxxx.xx.gxxx.xxX"],"BD":["...xx..xx.x.x..x","x..xx..xx..xx..x","x..xx..xx..xx..x","x..xx..xx..xx..x"],"LT":["....x.......x...","....x.......x...","....x.......x...","....x.......x..."],"CR":["...............x","................","................","................"],"CH":["..x...x...x...x.","..x...x...x...x.","..x...x...x...x.","..x...x...x...x."],"RS":["...........X...X","...............x","................",".......x........"]},"n":104},{"l":{"SD":["gxxxgxxxxgx.xxxx","..xxgxx.xgxx.xxx","gxgxgxxxXxgxxXx.","Xx.X.gx.XgXgxXxx"],"BD":["x..xx..xx..xx..x","x..xx..xx..xx..x","x..xx..xx..xx..x","x..xx..xx..xx..x"],"LT":["................","................","..........x.....","....x..........."],"CH":["..x...x...x...x.","..x...x...x...x.","..x...x...x...x.","..x...x...x...x."],"RS":["x..........x.x..","xx.....x....xx..","x..............x","..x............."]},"n":104},{"l":{"RD":[".xx.xxx.xxx.....","..X.x.X.x.X.xx.x","Xx..x.x.x.x.xx.x",".Xx.x.x.x.x.xx.x"],"HT":["..x.....x.......","................","................","................"],"BD":["...xx..xx..xx..x","x..xx..xx..xx..x","x..x..x.x..xx..x","x...x.x.x..xx..x"],"LT":[".....x.....XX...","................","................","................"],"CR":["...............x","................","................","................"],"SD":["...............X","....x.x...Xx.x.x",".Xx....g.....x.x",".x.x.g.g..xg.x.x"],"CH":["..x...x.x.x...x.","..x...x...x...x.",".x...x...x.x..xx","..x...x...x...x."],"RS":["................","................","..........x.....","................"]},"n":105},{"l":{"SD":["gxx..xx.x.g..xxX","xxxX.xxXgXg..xxX","xx...xx.xXx..xx.","xxx..xx.gx.X..x."],"BD":["...xx..xx..xx..x","x..xx..xx..xx..x","x..xx..xx..xx..x","x..xx..xx..xx..x"],"LT":["....x.......X...","....x.......X...","....x.......x...","....x.......x..."],"CH":["..x...x..xx...x.","..x...x...x...x.","..x...x...x...x.","..x...x...x...x."],"OH":["................","................","................",".............x.."],"RS":["...x...x...x....","...........x....","..xx...x...x...x","...x...x..x....x"]},"n":106},{"l":{"OH":[".x...x...x...x..",".x...x...x...x..",".x...x...x...x..",".x...x...x...x.."],"CH":["..xxx.xxx.xxx.xx","x.xxx.xxx.xxx.xx","..xxx.xxx.xxx.xx","x.xxx.xxx.xxx.xx"],"BD":["...xx..xx..xx..x","x..xx..xx..xx..x","x..xx..xx..xx..x","x..xx..xx..xx..x"],"RS":[".x.x..x.x.x.x..x","........x...x..x","..........x.x..x","........x...x..x"]},"n":109},{"l":{"RD":[".xx.x.x.x.x.....","................","................","................"],"BD":["...xx..xx..xx..x","x..xx..xx..xx.x.","x..xx..xx..xx..x","x..xx..xx..xx..x"],"HT":["........x.......","................","................","................"],"LT":["...........xx...","................","................","................"],"SD":["...............x","................","................","................"],"CR":["...............x","................","................","................"],"CH":["..X...X...X...X.","..X.xxxxx.xx.x.x","x.xxxxxxx.xxx.xx","x.xxx.xxx.xxx.xx"],"OH":["................",".........x..xx..",".x.......x...x..",".x...x...x...x.."],"RS":[".x..x...........","..........x..x.x",".x..x...x..xx..x","x..xx..xx.x..x.x"]},"n":110},{"l":{"BD":["x..xx..xx..xx..x","x..xx..xx..xx..x","x..xx..xx..xx..x","x..xx..xx..xx..x"],"RD":[".xx.xxx.xxx.xxx.","x.x.xxx.x.X.xx.X",".Xx.x.X.xxx.xX.X",".xx.x.x.x.X.xx.x"],"SD":[".xgXx..xxx......","...g....g.Xg.x.x",".X..x...........","................"],"CH":["..x...x...x...x.","..x...x...x...x.","..x...x..x...x..","..x.x.x...x...x."],"RS":["................","X...............","......X...X..x.x",".x..g.x.x.x..x.x"]},"n":111},{"l":{"RD":[".xx.xxx.xxx.xx.x","xx..X.x.xxx.xxx.","xxx.xxX.xxX.xxx.","xxx.xxX.xxX.xxX."],"BD":["...xx..xx..xx..x","x..xx..xx..xx..x","x..xx..xx..xx..x","x..xx..xx..xx..x"],"HT":["........x.......","................","................","................"],"CH":["..x...x...x...x.","..x...x...x...x.","..x...x...x...x.","..x...x...x...x."],"RS":["....x.x...x..x.x",".x..x.x.x..xx..x","x..x..x.x.x..x.x",".x..x.x.x..x.x.x"]},"n":119},{"l":{"OH":[".x...x...x...x..",".x...x...x...x..",".x...x...x...x..",".x...x...x...x.."],"BD":["...xx..xx..xx..x","x..xx..xx..xx..x","x..xx..xx..xx..x","x..xx..xx..xx..x"],"CH":["..Xxx.xxx.Xxx.xx","x.Xxx.Xxx.Xxx.Xx","x.xxx.xxx.Xxx.xx","x.Xxx.Xxx.Xxx.xx"],"RS":[".x....x.x.x.xx.x","...xx..xx..xx..x","x..xx...x......x","x..xx..xx...x..x"]},"n":120},{"l":{"RD":["xxx.xxX.xxx.xxX.","xxx.xxX.xxX.xxX.","xxx.xxx.xxx.xxx.","xxx.xxx.xxX.xxx."],"BD":["x..xx..xx..xx..x","x..xx..xx..xx..x","x..xx..xx..xx..x","x..xx..xx..xx..x"],"CH":["..x...x...x...x.","..x...x...x...x.","..x...x...x...x.","..x...x...x...x."],"RS":["...xx..xx..x.x.x","x..xx..xx...x..x","x..xx..xx..xx..x","x..xx..xx..xx..x"]},"n":126}],"BOSSA":[{"l":{"SD":["....g...g.g.....","g.........xxxggg","..x.g.......x.g.",".X..X.Xg.......x"],"RD":["....X.x.x.X...x.","x...x.x...X.x.x.","x.X.x.x.x.x.x.x.","................"],"BD":["......x.xg....x.","xg....x.x.....x.","xg....x.Xg......","X.......Xg....g."],"CR":["................","................","................",".x..x.x........."],"HT":["................","................","................",".........xx....."],"MT":["................","................","................","............x..."],"LT":["................","................","................","..............x."],"CH":["....X.......x...","x...x...x...x...","x...x...x...x...","X..............."],"CL":["..........x.....","....x...........","................","................"]},"n":60},{"l":{"BD":["x.....x.x.....x.","x.....x.x.....x.","x.....x.x.....x.","x.....x.x.....x."],"CH":["..x.x.x.x.x.X.x.","x.x.X.x.x...X...","x...x.x.x.X.x.x.","x.x.x.x.x.x.x.x."],"SD":["....x.....x.....","..x.............","....x...........","................"],"MT":["..........x.....","..x.............","................","................"],"HT":["................","..........x.x.x.","................","................"],"CR":["................","................","x...............","................"],"CL":["..........x.....","..x.............","....x.....x.....","..x.....x...x..."]},"n":61},{"l":{"BD":["g.....x.X.....x.","xg....x.xg....x.","X.....x.Xg....x.","Xg.............."],"SD":[".g..x.gg....g...","....x.g...x..g..","x...x....g..x..g",".gg..x.xXX.XX..."],"RD":["....X.x.x.X.x.x.","x.x.x.x.x.X...x.","x.x.x.x.x.x.X.x.","x..............."],"MT":["................","................","................",".............x.."],"CH":["....X...x...x...","x...X...x...x...","x...X...x...x...","x..............."],"CL":["..........x.....","................","................","...x...........x"]},"n":62},{"l":{"CH":["..xXx.x.x.x.x.x.","x.x.x.x.x...X.x.","x.x.x.x.x.x.X.x.","..x.X.x.x.x.x.x."],"BD":["......x.x.....x.","x.....x.x.....x.","x.....x.x.....x.","x.....x.x.....x."],"SD":["................","..x.......x.....","..x.....x...x...","x..............."],"OH":["................","..........x.....","................","x..............."],"MT":["................","................","................","....x.....x....."],"CL":["..x.....x...x...","..........x.....","........x.......","x...x.........x."]},"n":63},{"l":{"BD":["Xg....x.xg....Xg","xg....xgxg....Xg","x.....x.X.....x.","Xg....x.x.....Xg"],"CH":["..x.x.x.x.x.x.x.","x.x.x.x.x.X.x.x.","x.x.x.x.x.X.x.x.","x.X.x.x.X.x.x.x."],"SD":["..........x...x.","..x.............",".......x..x.....","..x............."],"LT":["................","..........x.....","................","........x.....x."],"MT":["................","................","..x.x...........","..x............."],"OH":["................","................","....x...........","................"],"CL":["....x.....x...x.","..x.............","................","................"]},"n":64},{"l":{"CR":["x...............","................","................","................"],"BD":["xx....x.x.....x.","x.....x.x.....x.","x.....x.x.......","xx.............."],"RD":["....X.x.x.X.x.x.","x.X.x.x.x.x.x.x.","x.x.x.x.x.X.x.x.","................"],"SD":["....g.....g.....","..g.....g..g....","....g...........","..g...XxXX.x...."],"HT":["................","................","................","............x..x"],"MT":["................","................","................","..............x."],"CH":["....X.......x...","x...x...x...x...","x...x..x....x...","X..............."],"CL":["....x.....x.....","..x.....x...x...","x...x.....x.....","................"]},"n":64},{"l":{"BD":["x.....x.x.....x.","x.....x.x.....x.","x.....x.x.....x.","x.....x.x.....x."],"RD":["..x.X...x.x.x.x.","x.x...x.x.x...x.","x.x...x.x.X...x.","x.X...x.x.X...x."],"SD":["..x....g..X..g..",".....x.......x..","..X..x.......x..",".....x....X..x.g"],"CH":["....x...x...x...","x...x.......x...","....x.......x...","....x.......x..."],"CL":["....x...........","..x.......x.....","..........x.....","..x............."]},"n":65},{"l":{"BD":["x.....x.x.....x.","xx....x.x.....x.","xx....x.x.....x.","x.....x.x.....x."],"CH":["..X.x.x.x.x.x.x.","x.x.x.x.x...x.x.","x...x.x.....X...","....x.......X..."],"SD":["..x..x..x...x...","x...x.....x..x..","..x.....x...x...","..x............."],"CR":["................","..........x.....","..x.............","................"],"RD":["................","................","........X.x.x.x.","x.X.x.x.x.X.x.x."],"LT":["................","................","................","..........x....."],"MT":["................","................","................","..............x."]},"n":66},{"l":{"BD":["x.....x.x.....x.","x.....x.x.......","x.....x.x.....x.","x.....x.x.....x."],"RD":["..x.x.x.x.x.x.x.","x.X.x.x.X.x.X.x.","....x.x.x.x.x.x.","x.X.x.x.x.x.x.x."],"SD":["....x.....Xg..x.","..X.....x.......","....g...g...g...","................"],"LT":["................","............x...","................","................"],"CR":["................","................","x...............","................"],"MT":["................","................","................","x..............."],"CH":["....x.......x...","....x.......x...","....x..x....x...","x...x...x...x..."],"CL":["................","................","....x...........","..x.......x....."]},"n":66},{"l":{"BD":["x.....x.x.....x.","x.....x.x.....x.","x.....x.x.....x.","x.....x.x.....x."],"RD":["..X.x.x.x.x.X.x.","x.x.x.x.x.X.x.x.","x.x.x.x.X.x.x.x.","x.x.x.x.x.x.X.x."],"SD":["................","x..............g","................",".g........X.X..."],"CH":["....x.......x...","....x.......x...","....x.......x...","....x.......x..."],"CL":["..x.....x...x...","....x.....x.....","..X.....x.....x.","....X..........."]},"n":67},{"l":{"BD":["x.....x.x.....x.","x.....x.x.....x.","x.....x.xx....x.","x.....x.x.....x."],"RD":["..x...x.x.X.x.x.","x...x.....x...X.","x.X.x.x.x.X...x.","x.x.x.x.x.x.x.x."],"SD":[".....x.......g..",".....x..X..x....",".g..x..g.....g..","..X..x.........."],"CH":["....x.......x...","....x.......x...","....x...x...x...","....x.......x..."],"CL":["..x.......x.....","..x...........x.","..........x.....","............x..."],"CB":["................","..x...x.X...X...","................","................"]},"n":68},{"l":{"BD":["x.....x.xx....x.","x.....x.xx....x.","x.....xxxx....x.","x.....x.xx....x."],"CR":["..X.............","................","Xx..............","................"],"RD":["......x.X.x.x.x.","x.x.X.x.x.X...x.","................","................"],"SD":["........x...x...","x...x...........","..........x.....","....x..........."],"LT":["................","..........x.....","................","................"],"MT":["................","................","....x...........","................"],"OH":["................","................","....x...........","..........x....."],"CH":["....x...x...x...","....X.......X...","x...X.x.x.x.x.x.","x.x.x.x.x...x.x."],"CL":["............x...","................","....x...........","....x..........."],"CB":["....x...........","................","................","................"]},"n":69},{"l":{"BD":["xx....x.xx....x.","xx....x.xx....x.","x....xx.x.....x.","x.....x.x.....x."],"CH":["..x.x.x.x.x.x.x.","....X.......X...","x..X....x...x...","x...x.......X..."],"SD":["........x...x...","............x...","............x...","..x.....x......."],"HT":["................","..x.............","................","................"],"MT":["................","....x.x.........","...x............","................"],"LT":["................","........X.x...X.","................","................"],"RD":["................","................","X.....x.x.x.X.x.","x.X.x.x.x.x.x.x."],"CR":["................","................","....x...........","................"],"CL":["..x.............","............x...","...xx...........","............x..."]},"n":70},{"l":{"SD":["....x...........","x...x........g.g",".gxXxgXxxx...gxX","gg.xgxxxXx.xX..x"],"RD":["....x.x.x.X...x.","X.x.x.x.x.X.x.x.","................","................"],"BD":["......x.xg....xg","xg....x.x.....xg","xg......X.......","..Xg......Xg...."],"MT":["................","................","x...............","..x............."],"HT":["................","................","...........x....",".............x.."],"LT":["................","................","............x...","..............x."],"CH":["....x...x...x...","x...x...x...x...","X.....X...xx..x.","x.X.....x.x..x.."],"CL":["..........x.....","..........x.....","................","................"]},"n":70},{"l":{"CH":["x.x.X.x.x.x.x.x.","x.x.x.x.x.X.X.x.","x.X.x.x.x.x.x.x.","x.X.x.x.x.x.x.x."],"BD":["x.....x.xx....x.","x.....x.xx....x.","xx....x.xx....x.","x.....x.x.....x."],"SD":[".x........x.....","..x.......x...x.","..x.....x.xx..x.","..x.....x......."],"MT":["................","................","..........x.....","................"],"CL":["....x...........","..x.......x...x.","................","..x.......x...x."]},"n":72},{"l":{"BD":["xx....x.x.....x.","xx....x.x.....x.","xx....x.xx....x.","xx....x.xx....x."],"RD":["..x.X.x.x.X.x.x.","x.x.x.x.x.x.x.x.","x...X.x.x.x.x.x.","x.x.x.x.x.X.x.x."],"SD":["....x.x...x.....","......x.......x.","..x.............","..x............."],"LT":["................","..x.......x.....","............x...","..........x...x."],"CR":["................","................","..x.............","................"],"CH":["....x.......x...","....x.......x...","....x.......x...","....x.......x..."]},"n":73},{"l":{"BD":["x.....x.xx....x.","xx....x.xx....x.","xx....x.xx....x.","xx....x.x.....x."],"RD":["..x.x.x.x...x.x.","x.X.x.x.X.x.x.x.","x.X.x.x.x.x.x.x.","..x.X.x.x.x.x.x."],"SD":["................","..........x...x.","........x.......","................"],"LT":["................","................","................","..........x....."],"MT":["................","................","................","..............x."],"CH":["....x.......x...","....x.......x...","....x.......x...","....x.......x..."],"CL":["....x...........","..x.....x.....x.","..x.........x...","....x..........."],"CB":["..........x.....","................","................","x..............."]},"n":73},{"l":{"BD":["g.....xgxg....x.","xg....x.x.......","X...............","........x.X.X..."],"SD":[".g.....g........","......g.......g.",".xggXgXxxX......","...........x...."],"RD":["....X.x.x.X.x.x.","x.x.X.x.x.x.x.x.","................","................"],"MT":["................","................","X...............","......xX........"],"HT":["................","................","..........xxXxxX",".x.xXx.........."],"LT":["................","................","................","........xx..x..."],"CH":["....x...x...x...","x...x...x...x...","x...x.x.x.x.x.x.","x.x.xx.x.x..x..."],"CL":["....x.....x.....","....x.......x...","...x............","................"]},"n":73},{"l":{"CR":["x...............","................","................","................"],"BD":["x.....x.xx....x.","xx....x.xx....x.","xx....x.x.......","xx........x....."],"RD":["....X.x.x.X.x.x.","x.X.x.x.x.x.x.x.","x.x.x.x.x.X.x.x.","x..............."],"SD":["..........g.....","........g...g...","g...g.....g....g",".x.x.xXx.Xxx.xxX"],"MT":["................","................","....x...........","....x..........."],"LT":["................","................","................","............x..."],"CH":["....X...x...x...","x...x...x...x...","x...x...x...x...","X.....X........."],"CL":["..........x.....","..x.........x...","....x........x..","................"]},"n":74},{"l":{"BD":["g.....x.Xg....xg","Xg....x.x.....x.","x.....xgxg....X.","............g.X."],"SD":[".g..x.gg..x.....","..xxggg...x.g...","x............g.g",".xxxXxxxXxxxXx.X"],"RD":["....X.x.x.x.x.x.","x.x...x.x.x...x.","X.x.X.x.x.x...x.","................"],"MT":["................","................","................","x..............."],"LT":["................","................","................","..............x."],"CH":["....X...x...x...","x...x...x...x...","x...x...x...x..x",".x..X.X.x.x.Xx.."],"CL":["................","................","....x.....x.....","................"]},"n":74},{"l":{"BD":[".x....x.xx....xx","xx....xxxx......","xx.x..x.x..x..x.","x..x.x..x..x...x"],"SD":[".gg.......g.x...","............Xg.g",".X..x..x....x.x.",".x..X..x.x..x.X."],"RD":["....x.x.x.x.X.x.","..x...x...x.X.x.",".x..x..x.X......","................"],"MT":["................","................","............x...",".x.......x......"],"HT":["................","................","...............x",".......x........"],"LT":["................","................","................","............x..."],"CR":["................","................","................","...............x"],"CH":["....X...x...x...","x...x...x...x...","X...............","................"],"CL":["....x...........","....x...........",".........x......","................"],"CB":["................","x...x...x.......","................","................"]},"n":74},{"l":{"SD":["....X.....x.....","..g.............","..........g.....","..X.....g...g..."],"RD":["....x.x.x.x.x.x.","x.X...x.x.x.x.x.","x.X.x.x.x.X.x.x.","x.X.x.x.x.x.x.x."],"BD":["......x.x.....x.","x.....x.xx....x.","xx....x.x.....x.","x.....x.x.....x."],"MT":["................","................","................","..x............."],"CH":["....X...x...x...","....X...x...x...","x...x...x...x...","....x...x...Xx.x"],"CL":["..........x...x.","..x.....x...x...","x.x.......x.....","........x...x..."]},"n":75},{"l":{"BD":["Xg....x.xg....xg","xg....xgxg....x.","....Xgx.....Xg..","..X.......x.x..."],"CR":["x...............","................","................","................"],"RD":["....X.x.x.X.x.x.","X.x.x.x.x.x.x.x.","................","................"],"SD":["....x..g..x..g..","x.........X..g.g","ggggxg.xgxxxxggx","xxxxxxXxXXXx...."],"MT":["................","................","................","............xx.."],"LT":["................","................","................","..............xx"],"CH":["x...x.x.x...x...","x...X...x...X...","xx..X...........","..........x...x."],"CL":["................","................","xg....X.x.Xg....","....x..........."]},"n":75},{"l":{"RD":["x.X.x.x.X.x.x.x.","x.X.x.x.x.x.x.x.","x.X.....x.x.x.x.","x.x.x.x.x...x.x."],"BD":["xx....x.xx....x.","xx....x.x.....x.","xx....x.x.....x.","x.....x.x.....x."],"SD":["..Xxxxg.Xxxgg.g.","..XXgg....x...g.","..g.....g...g...","..g.x..........."],"MT":["................","................","................","....x..........."],"LT":["................","................","................","..........x....."],"CH":["....x.......x...","....x.......x...","....x...x...X...","x...X.......x..."],"CL":["................","..............x.","........x.......","..x.x..........."]},"n":76},{"l":{"CR":["x...............","................","................","................"],"BD":[".x....xxxx....x.","x.....x.x.....x.","xx....x.x.....x.","x.....x.x...x.x."],"RD":["....x.x.x.X.x.x.","x.X.x.x.x.X.x.x.","x.x.x.x.x.X.x.x.","................"],"SD":["................","..g.......g.....","g...g.....g.....","xxxXXx.........X"],"HT":["................","................","................","x.....xxXXxx...."],"MT":["................","................","................","............x..."],"LT":["................","................","................","..............x."],"CH":["....X...x...X...","x...x...x...x...","x...x...x...x...","X..............."],"CL":["....x.....x.....","..x.............","x...x...........","................"]},"n":76},{"l":{"BD":["xxx...x.xx....x.","x.....x.x.....x.","xx....x.xx....x.","xx....x.x.....x."],"RD":["..X.x.x.x.x.x.x.","x.X.x.x.x.x.x.x.","x.X.x.x.x.x.X.x.","x.x.x.x.x.x.x.x."],"SD":["..x....gx.......","..g.......XXxgg.","..x.....g...g...","....g.....Xxxxxg"],"CH":["....x.......x...","....x.......x...","....x.......x...","....x.......x..."],"CL":["............x...","..x.............","........x...x...","....x..........."]},"n":77},{"l":{"BD":["x.....x.xx....x.","x.....x.x.....x.","xx....x.x.....x.","x.....x.x.x.x..."],"SD":[".g.............g",".............g..","x...x......g.g.x",".......xXXXx...."],"RD":["....X.x.x.x.X.x.","x.x.x.x.x.X.x.x.","x...x.x.x.x.x.x.","................"],"HT":["................","................","................","xxxXXx......xx.."],"MT":["................","................","................","......x........."],"LT":["................","................","................","..............xx"],"CH":["....X...x...x...","x...X...x...X...","x...x...x...x...","X..............x"],"CL":["....x.......x...","....x.....x.....","..........x.....","................"]},"n":77},{"l":{"BD":["xx....x.x.....x.","x.....x.x.....xx","xx....xxxx....x.","xx....x.x.....x."],"RD":["..x.x.x.x.x.X.x.","x.X.x.x.x.X.x.x.","x.X.x.x.x.x.x.x.","x.x.x.x.x.x.x.x."],"LT":["........x...x...","..........x.....","................","................"],"SD":["..............x.","..x..........x..","..x.....x...x...","..x............."],"MT":["................","................","................","........x......."],"HT":["................","................","................","..........x....."],"CH":["....x.......x...","....x.......x...","....x.......x...","....x.......x..."],"CL":["..x.............","..x.............","............x...","..x.x..........."]},"n":78},{"l":{"BD":["x.....x.x.....x.","x.....xxxx....x.","xx....x.xx....x.","x.....x.x.....x."],"SD":["....g...........","..Xxxxxg....X.xg","......gg........","....xg..X....xxg"],"RD":["....X.x.x.x...x.","x.x.x.x.x.x.X.x.","x.x.x.x.x.X.x.x.","x.X.x.x.x.x.x.x."],"CH":["....X.......X...","..x...x.....x...","x...X...x...x...","x...x...x...x..x"],"CL":["....x.....g.....","................","....x.....x.....","..X.........X..."]},"n":79},{"l":{"RD":["X...x.x.x.X.x.x.","x.x.x.x.x...x.x.","x...x.x...x.x...","x.x...x.X.X.x..."],"SD":["....X.g.g..gg...","................","...ggg........Xx","xxg.Xxxgg.Xxxx.."],"BD":["......xxxx....x.","x.....x.x.....x.","x.....x.x.....xx","........xx....x."],"LT":["................","................","................","..............x."],"CH":["....x...x...X...","x...X...x...x...","x...x...x...x...","....X...x...X..."],"CL":[".g........X.....","....x.....x.....","..X.....x.......","................"],"CB":["................","..........x.....","..x.....x.....x.","....x..........."]},"n":79},{"l":{"SD":["xgg.x.gg..x...x.","..X.............","....g...........","..X.......X....."],"BD":["xx....xxxx....xx","xx....x.x.....x.","x.....x.x.....x.","x.....x.x.....x."],"RD":["..x.X.x.x.X.x.x.","x.X.x.x.x.X.x.x.","x.x.x.x.x.x.x.x.","x.x.x.x.x.x.x.x."],"CH":["....X...x...x...","x...x..x....X..x","....x..x....x..x","...x...x....X..x"],"CL":["................","..........x.....","..x.....x...x...","..........x....."]},"n":80},{"l":{"BD":["x.....x.xx....x.","xx....x.xx....x.","xx....x.xx....x.","xx....xxxx....xx"],"SD":["....x...........","........x.......","x...x.....x.....","..x...........x."],"RD":["....X.x.x.X.x.x.","x.X.x.x.x.x.x.x.","x.x.x.x.x.X.x.x.","x.x.x.x.x.x.x.x."],"CH":["....x.......x...","....x.......x...","....x.......x...","....x.......x..."],"CL":[".x..x.....x.....","..x.....x...x...","x...x.....x.....","........x.x....."]},"n":81},{"l":{"BD":["xx....x.x.....x.","xx....x.x.....x.","x.....xxx.....x.","x.....x.x.....x."],"SD":[".g..............",".....g.......x.g","..Xxxxxgg.Xxxx..","Xxxggg....Xxxggg"],"RD":["....X.x.x.X...x.","X.x.X...x.x.x.x.","x...x.x.x.....x.","....x.x.x...x.x."],"LT":["................","................","..x.......x.....","x.........x....."],"CH":["....X.......X...","x...x...x...x...","x...x...x...x...","x...X...x...x..."],"CL":["....x.....x.....","....x.......x...","................","................"],"CB":["................","................","............x...","..x............."]},"n":81},{"l":{"BD":["xx....x.xx....x.","xx....x.x.....x.","xx....x.xx....x.","xx....x.xx....x."],"SD":["..x.....g..gg...",".gg.......Xxxx..",".x..........g...","....g.....XXxxgg"],"RD":["..x.x.x.X.x.x.x.","x.x.X.x.x.X.x.x.","x.x.x.x.x.x.x.x.","x.x.x.x.x.X.x.x."],"CH":["....x...x...x...","....X.......x...","....x.......X...","....x.......x..."],"CL":["..x.....x...x...","x...x...........","..x.....x...x...","x...x..........."]},"n":83}],"NUDISCO":[{"l":{"CH":["..x...x.......x.","..x...x.......x.","..x...x.......x.","..x...x........."],"SD":["....x.......x...","............x...","............x...",".........xx.x.x."],"BD":[".......xx.......","x...x..xx.......","x...x..xx.......","x...x..xx...x.x."],"OH":["..........x.....","..........x.....","..........x.....","................"]},"n":38},{"l":{"SD":["..gX........xxgg","....X......gxx.g","....X......gxxgg","....x.gXggx.xxgg"],"BD":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."],"CH":["...x........x...","x...x.......x...","....x.......x...","....x.......x..."],"RS":["................","..............x.","................","................"]},"n":39},{"l":{"SD":["...gX.gXggxxx.x.","...gX.......xxgx","...gXg.....gXxxg","gggxxxxx........"],"BD":["....x...x...x...","x...x...x...x...","x...x...x...x...","x........x....x."],"OH":["................","................","................","..........x...x."],"CH":["....x.......x...","....x.......x...","x...x.......x...","....x......x...."],"RS":[".............x..","................","................","........x......."]},"n":46},{"l":{"RD":["..x...x...x....x","..x...x...x.....","......x...x...x.","..x...x...x...x."],"BD":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."],"SD":["....x...........","..............x.","....x.......x...","....x.......x..."],"HT":["................","...............x","..x............x","..x............x"],"CH":["....x...x...x...","....x.......x...","....x.......x...","...x........x..."],"RS":["............x...","....x.......x...","................","................"]},"n":52},{"l":{"HT":["..x............x","..x............x","..x............x","..x............x"],"RD":["..x...x...x...x.","..x...x...x...x.","..x...x...x...x.","..x...x...x...x."],"CH":["..x.............","..x............x","..x.............","..x............x"],"BD":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."],"SD":["....x.......X...","....x.......X...","....g...........","............x..."],"RS":["................","................","....x.......x...","....x..........."]},"n":53},{"l":{"BD":["X...x..xX.......","x...x..xx.......","x...x..xx.......","x.x.x.X.x.x.x.x."],"CH":["..x...x.......x.","..x...x.......x.","..x...x.......x.","................"],"CR":["........x.......","x...............","x...............","x..............."],"OH":["..........x.....","..........x.....","..........x.....","..x.xx..xx..xx.."],"SD":["............x...","............x...","............x...","..x.xx..xx..xx.."]},"n":53},{"l":{"SD":["...xX......gxxxx","...gX.......xxxx","...xXgg.g....xxx","...xXx..ggg..g.."],"BD":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."],"HT":["................",".......X..X.....",".......x..x.....",".......x..x....."],"MT":["................","................","................","............x..."],"LT":["................","................","................","..............x."],"CH":["....x.......x...","x...x.......x...","....x.......x...","....x.......x..."],"RS":["................","................","............X...","......x........X"]},"n":54},{"l":{"SD":["..g..g.g..g....g","gg..X..g.gg.x..g",".g..xg.X.g..xg.g",".....g.g.xX.xgXX"],"CH":["..x...x.x...x.X.","x.x.x.x.x...x.X.","x.x.x.x.x...x.X.","x.X.x.x.x......."],"BD":["....x...x...x...","x...x...x...x...","x.x.x...x...x...","x...x...x...x..."],"OH":["..........x.....","..........x.....","..........x.....","................"],"RS":["....X....g..X...","................","................","....x..........."]},"n":56},{"l":{"SD":["....xg.x.gg.xg.g","g...x..g.X..Xg.g","gg..X..g.x..Xg.g",".g...g.g.x..xg.g"],"BD":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."],"CH":["......x.x...x.x.","x...x.x.x.X.x.X.","x.x.x.x.x.X.x.X.","x.x.x.x.x...x.x."],"OH":["..........x.....","..x.............","................","..........x....."],"RS":["................","................","................","....x..........."]},"n":56},{"l":{"SD":[".X..X..X.g.xXXXX",".g..X.g.g...X..g",".g..X..g.g..Xg.g",".g..Xg.g.X..X..g"],"OH":["..x...x.........",".....x....x...x.","..x...x...x...x.","..x...x...x...x."],"BD":["....x...x...x..x","....x..x....x...","x...x...x...x...","x...x...x...x..."],"CH":["....X...X.......","........x...X...","x...x...x...x...","x...x...x...x..."],"CR":["................","x...............","................","................"]},"n":56},{"l":{"SD":[".g..Xg.X.g.xxXXX",".g..X..g.g..X..g",".g..X..g.g..Xg.g",".g..X..g....X..g"],"OH":["..X...x...x.....","..X...X...x...x.","..x...X...x...x.","..x...x...X...x."],"CH":["....X...x.......","x...x...x...x...","x...x...x...X...","x...x...x...X..."],"BD":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."]},"n":57},{"l":{"SD":[".g.x...g.x.gxxXX",".g..Xg.g.g..X..g",".g..X..g.X..Xg.g",".g..X..g.Xg.X..g"],"CH":[".X..x.X.x.......","..x...x.x...x.x.","x.X.x.x.x...x.X.","x.x.x.x.x...x.x."],"BD":["...x...x....x...","xx..x...x...x..x","....x...x...x...","x...x...x...x..."],"OH":[".........x......",".........x......","..........x.....","..........x....."],"CR":["................","x...............","................","................"]},"n":58},{"l":{"CR":["x...............","................","................","................"],"BD":["x.x.x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."],"OH":["..x.............","................","..x.............","................"],"SD":["....Xg.g..g.x..g","....X..........g",".g..x..g.g..x..g",".g.....g...ggxxX"],"CH":["....x.x.x.X.x.x.","x.x.x.x.x.x.x.xx","x...x.x.x.X.x.X.","x.x.x.x.x.X....."],"RS":["................","............x...","................","....x....x......"]},"n":59},{"l":{"BD":["x...x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x......."],"RD":["....x...x...x...","x.......x.......","x...x...x...X...","x...X..........."],"SD":["....X.......x...","....x..g.x..X..g","....x...........","....x.....x.xX.."],"HT":["................","................","................",".......x........"],"LT":["................","................","................",".......x........"],"CH":["....x.......x...","...x.......x...x","....x.......x...","....x.......x..."],"RS":["................","................","............x...","................"],"CB":["..X...X...x...x.","..x...x...x...x.","..x...X...x...x.","..x............."]},"n":61},{"l":{"CH":[".xxxxXXx........","..x...x.x...x.x.","x...x.X.x...x.X.","x...x.x.x...x..."],"BD":["....x.x.x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."],"SD":["........ggxX....","....X..g.x..X..g",".g..Xg.g.X..Xg.g",".g..X..g.X..xg.g"],"HT":["............xx..","................","................","................"],"LT":["..............xx","................","................","................"],"CR":["................","x...............","................","................"],"OH":["................","..........X.....","..x.......X.....","..x.......x...x."]},"n":61},{"l":{"SD":[".g..Xg.g.gg.Xxxg",".g..xg.x....Xxgx","....x..x.g..Xxxg",".g.gg.xx........"],"OH":["..x.............","..........x.....","..........x.....","................"],"CH":["....x.x.x.X.X.x.","x.xxx.x.x...x.x.","x.X.xxx.x...x.x.","x.X............."],"BD":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x..x...."],"HT":["................","................","................","........xxx....."],"LT":["................","................","................","............x..."]},"n":62},{"l":{"SD":[".x..X..x.xxx....",".g..X..x.x..X..x",".x..Xg.g.g..Xggg",".g..X..g.g..Xg.g"],"CH":["..X.X.x.x.......","..x.....x...x...","x...x...x...x...","x...x...x...X..."],"BD":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...xx.."],"HT":["............xx..","................","................","................"],"LT":["..............xx","................","................","................"],"CR":["................","x...............","................","................"],"OH":["................","......x...X...x.","..x...x...x...x.","..x...X...x...x."]},"n":63},{"l":{"RD":["....x...x...X...","x...x...x...x...","x...X...x...x...","x...X...x...x..."],"BD":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."],"SD":["............x...","....x..g.......g","....X.......x...","....x....x..X..g"],"CH":["....x.......x...","....x......x....","...x........x...","....x.......x..."],"RS":["....x...........",".........x..x...","................","................"],"CB":["..x...x...x...x.","..x...x...x...x.","..x...x...x...x.","..x...x...x...x."]},"n":64},{"l":{"BD":["x...x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."],"RD":["x...............","................","................","................"],"CR":["x...............","................","................","................"],"CH":["..x.x.x.x...x.x.","x.x.x.x.x.X.x...","xX..xX.x....x.x.","x...x.X........."],"SD":[".....g.g.gg.Xg.g",".gx.Xg.x.gx....g","g..Xg..ggx...g.g","....xg.xxxxxxxXX"],"OH":["..........x.....","..............x.",".........x......","..x............."],"RS":["....x...........","............x...","............x...","................"]},"n":65},{"l":{"SD":[".x..xg.g.gx.Xg.x",".gx.Xg.X.gx.x..g",".gg..g.x.g..xg.x",".xxxxxxxxxxXX..."],"CH":["..X.x.X.x...x.x.","x.x.x.x.x.X.x.X.","x.X.x.x.x...x.x.","x..............."],"BD":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."],"OH":["..........x.....","................","..........x.....","................"],"RS":["................","................","....x...........","................"]},"n":65},{"l":{"BD":["x...x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."],"SD":[".g..Xg.g.gx.x..g","..g..g.X.gx.Xg.g",".g..xg.x.gx.Xg.g",".gx.xg.x.x..Xx.x"],"OH":["..X.......x.....","..x.............","..........x.....","..x.......X....."],"CH":["....x.X.x...x.x.","xx..x.x.x.X.x.X.","x.X.x.x.x...x.x.","x...x.x.x...x.x."],"RS":["................","....x...........","................","................"]},"n":66},{"l":{"RD":["..x.x.x.x.x.x.x.","x.x.x.X.x.x.x.X.","x.x.x.X.x.X.x.X.","x.x.x.x.x.X.x.X."],"SD":["....X..g....x..g","....x..g.x..x..g",".g.....g.g..X..g",".g.....g.X..x.x."],"BD":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."],"CH":["....x.......x...","....x.......x...","....x.......x...","....x.......x..."],"RS":["................","................","....x...........","....x..........x"]},"n":66},{"l":{"RD":["..x.x.x.x.x.x.x.","xxx.x.X.x.x.x.X.","xxx.x.X.x.x.x.x.","xxX.x.X.x...x..."],"SD":["....x..........g","....x.......x..g","............X..x","............X..."],"BD":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."],"CH":["....x.......x...","....x.......x...","....x.......x...","....x.......x..."],"RS":["............x...","................","....x...........","....x..........."],"CB":["................","................","................","..........x...x."]},"n":66},{"l":{"CH":["x....xx.x.......","Xx...xx.xx....xX","X.....X.x....xx.","xx....x.xx......"],"OH":["..xx...x........","..x....x..x.....","..x....x..xx...x","..xx...x..x...xx"],"SD":["....x....xx....x","....x.......x...","....x.......x...","....x.......x..."],"BD":["....x...x...x...","X...X...x...X...","x...x.g.x...x...","x...x...x.g.x..."],"HT":["............x.x.","................","................","................"]},"n":66},{"l":{"RD":["..x.X.xxx.x.x.xx","x.X.x.x.x.X.x.X.","x.x.x.x.x.X.x.xx","..x.x.x.x.x...x."],"SD":["....Xg.x.gx.Xg.g",".gg.Xg.g.x...g.g",".g..X..g.g..x..g","....X..g........"],"BD":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."],"HT":["................","................","................",".........x......"],"LT":["................","................","................","............x..."],"CH":["....x.......x...","....x.......x...","....x.......x...","....x.......x..."],"RS":["................","............x...","................","...............x"]},"n":68},{"l":{"BD":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."],"CH":["....X.x.x...x.x.","x.x.x.xxx.X.X.x.","x.x.x.x.x.x.X.x.","x.x.xxx.x......."],"SD":[".......x.gg.Xxxx","....x..g.g..Xxxx","....X..x.gg.xxxx","....x..x.g.gxxX."],"OH":["..........x.....","................","................","..........x....."],"RS":["....x...........","................","................","...............x"]},"n":68},{"l":{"CH":[".xXx.xxXx.......",".xx...xxxxx..xx.","x.....xXxxXx.xx.","xx....xXx....xxX"],"SD":["....x....x.x....","....x.......x...","....x.......x...","....x.......x..."],"BD":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."],"HT":["..........x.xx..","................","................","................"],"LT":["..............xx","................","................","................"],"CR":["................","x...x...........","................","................"],"OH":["................","...............x","..xx...........x","..x.......x....."]},"n":70},{"l":{"CH":[".x...x..........",".....X..xx...x..","Xx...x..xx......","xX...x..xx...x.."],"OH":["..X...x.........","..X...Xx..X...xx","..Xx..xx..Xx..xx","..Xx..xx..Xx..xx"],"SD":["....x..x.x......","....x.......x...","....x.......x...","....x.......x..."],"BD":["....x.g.x...x...","X...X...X...X.g.","X...X...X...X...","X...X...X...X.g."],"HT":["..........x.xx..","................","................","................"],"LT":["..............xx","................","................","................"],"CR":["................","x...............","................","................"]},"n":71},{"l":{"SD":[".X..X..g.XX.X.XX","....X.......X...","....x.......x...","....x.......x..."],"OH":["..x...x.........","................","................","................"],"BD":["....x...x...x...","x...x...x...x...","x...x...x...x.x.","x...x...x...x..."],"CH":["....x...x.......","..X..xXxxxXx.xxx","xxXx.xxxxxXx.xxx","xxXx.xxxxxXx.xxx"]},"n":72},{"l":{"CH":[".xxx.xxXxxX...xX","x.Xx.xxXxxxx.xxX","..xx..xXxxXx.xxX","xxxx.xxXxxXx.xxX"],"SD":["....x.......x...","....x.......x...","....x.......x...","....x.......x..."],"BD":["....X...X...X...","X...X...X...X...","x...X...x...x...","x.g.x...x.g.x..."],"OH":["...........x....","................","................","................"]},"n":73},{"l":{"SD":[".xg..x.x.xx.Xx.x",".xx.Xg.x.xx..g.g",".g..xg.x.g..Xx.g",".....x.g....Xg.x"],"OH":["..x.......x.....","................","......x.........","..x............."],"CH":["....x.x.x...x.xx","x.x.x.xxx.X.x.X.","x.X.xx..x.X.x.x.","x...x.x.x.X.x.x."],"BD":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."],"RS":["....x...........","............x...","................","....x....x......"]},"n":74},{"l":{"CH":[".x..xx..Xx......","xx......xx...x..","xx...x..xX......","Xx...x..xx...x.."],"OH":["..Xx..Xx..X.....","..Xx..xx..xx..xx","..xx..xx..x...xx","..xx..xx..xx..xx"],"BD":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."],"HT":["...........x....","................","................","................"],"LT":["............x...","................","...........xx...","................"],"SD":["..............x.","....x.......x...","....x...........","....x.......x..."]},"n":74},{"l":{"CH":["x.Xx.xxXxxX.x...","xxxx.xxxxx...x..","xxXx.xxxx.X..x..","xxxx.xxXxx...x.."],"BD":[".g..X...x...X...","X...X.g.x...Xg..","X...X...x...Xg..","X.g.X...X...x..."],"SD":["....x...........","....x.......x...","....x.......x...","....x.......x..."],"OH":["...........x..Xx","..........Xx..xx","...........x..Xx","..........x...xx"]},"n":75},{"l":{"CH":[".X...x..x.......",".....x..xx...x..","xx...x..xx...x..","xx...x..xX...X.."],"OH":["..xx..x.........","..x...xx..xx..xx","..Xx..xx..xx..Xx","..Xx..xx..Xx..xx"],"SD":["....x..x.x......","....x.......x...","....x.......x...","....x.......x..."],"BD":["....x...x...x..g","X...X.g.X...X..g","x...X...X..gX...","X...X...x..gX..."],"HT":["..........xx....","................","................","................"],"LT":["............xXX.","................","................","................"],"CR":["................","x...............","................","................"]},"n":75},{"l":{"CH":[".xxx.xxXxx...x..","xxxx.xxXxx...x..","xxxx.xxXxx......","xxxx.xXXxx...x.."],"BD":[".g..x...x...Xg..","X...X...x...X...","Xg..X...x...X...","X.g.x...x...x..."],"SD":["....x.......x...","....x.......x...","....x.......x...","....x.......x..."],"OH":["..........X...Xx","..........Xx..Xx","..........Xx..xx","..........Xx..xx"]},"n":76},{"l":{"CH":[".xXx.xx.xx......","..x...xxx.Xx.xxX","xxXx.xxXxxXx....","xxxx..xXxxXx.xxX"],"SD":["....x..x..x.xx..",".x..x.......x...","....x.......xxxx","....x.......x..."],"BD":["....x...x...x...","x...x...x...x...","x...x...x.x.x...","x...x.x.x...x.x."],"HT":["..............xx","................","................","................"],"CR":["................","x...............","................","................"]},"n":76},{"l":{"CH":[".xXx.xxXx.......",".x....xxxxXx.xxx","xxxx.xxxxxXx.xxx","xxXx.xXxxxXx.xxx"],"SD":["....X....X......","....X.......x...","....x.......x...","....x.......x..."],"BD":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."],"HT":["..........xxxx..","................","................","................"],"MT":["..............xx","................","................","................"],"RD":["................","x...............","................","................"],"CR":["................","....x...........","................","................"]},"n":76},{"l":{"CH":["xxxx.xxxxxx.....","Xxxx.xxxxxXx.xXx","xxxx.xxxxx...x..","xxXx.xxxxxXx.xXx"],"SD":["....x......x..x.","....x.......X...","....x.......X...","....X.......x..."],"BD":["....X...x...x...","X...X...x...X...","x...x...x...x...","x...x...x...x..."],"HT":["............x...","................","................","................"],"OH":["................","................","..........Xx..Xx","................"]},"n":77},{"l":{"CH":[".x...x..xx...x..","xx......xx...x..","xx...x..xx...x..","xx...x..xx...x.."],"OH":["..xx..xx..x...Xx","..Xx..xx..xx..xx","..Xx..xx..x...xx","..Xx..xx..Xx..xX"],"SD":["....x......x....","....x.......x...","....x......x....","....x.......x..."],"BD":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."],"LT":["............x...","................","............x...","................"]},"n":77},{"l":{"CH":[".x...x..xx...x..",".x...xx.xx...x..","xx...x...x...x..","xx...x..xx...x.."],"OH":["..Xx..xx..xx....","..xx...x..xx..xx","..xx..xxx.Xx..xx","..Xx..xX..Xx..xX"],"SD":["....x.......x.xx","....x.......x...","....x.......x...","....x.......x..."],"BD":["....X...X..gX...","X...X...X..gx...","X...X..gx...X...","X...X...x...x.g."],"CR":["................","x...............","................","................"]},"n":78},{"l":{"CH":[".x...x..x.......",".xX..xxxxxXx.xxx","xxxx.xxXxxXx.xxx","xxxx.xxxxxxx.xXX"],"OH":["..Xx..xX...x....","...x............","................","................"],"SD":["....x....x...xXX","....x.......x...","....x.......x...","....x.......x..."],"BD":["....x...x...x...","x...x...x...x...","x...x...x...x...","x...x...x...x..."],"HT":["..........x.x...","................","................","................"],"CR":["................","x...............","................","................"]},"n":78},{"l":{"BD":["x...x...x...x...","X...Xg..X...X.g.","x...X...X...X...","x...x...x...X..."],"CH":[".xxXxxXxxxxx....","xx...xXxxxXx.xxX","xxxx.xxxxxxx.xxx","xxXx.xxxxx...x.."],"SD":["............xxxx","....X.......x...","....x.......x...","....x.......X..."],"OH":["................","..Xx............","................","..........xx..Xx"]},"n":79},{"l":{"CH":[".x...x..xx...x..","xx...x..xx...x..","xx...x..xx...x..","xx...x..xx...x.."],"OH":["..Xx..xx..Xx..Xx","..xx..xx..Xx..Xx","..xx..xx..xx..xx","..xx..xx..Xx..xx"],"SD":["....x.......x...","....x.......x...","....x.......x...","....x.......x..."],"BD":["....x...x...x...","x...xx..x...x...","x...x...x...x...","x...x...x...x..."]},"n":79},{"l":{"BD":["x...x...x...x...","X...X...x...X...","x...X...x...x...","x...x...x...x..."],"CH":["xxxX.xx.xxXx....","xxxx.xxXxxxx.xxX","xxxx.xxxxxXX....","xxxx.xxxxxxx.xxx"],"SD":["....x..x....xxxx","....X.......X...","....X.......xxxx","....x.......x..."]},"n":80},{"l":{"CH":[".x...xx.Xx...x..",".x...x..xx...x..","xx...x..Xx...x..","xx...X..Xx...x.."],"OH":["..Xx...x..x...xx","..xx..xx..Xx..xx","..xx..xx..Xx..xx","..Xx..xx..xx..Xx"],"BD":["....x...x...x...","x...x...x..xx...","x...x...x..xx...","x...x...x..xx..."],"SD":["....x......x....","....x.......x...","....x.......x...","....x.......x..."],"LT":["............x...","................","................","................"],"CR":["................","x...............","................","................"]},"n":81},{"l":{"CH":["xxxx.xXxxxXx.x..","xxxx.xxxxxXx.xXx","xxXx.xxxxxxx.xxx","xxxx.xXxxxxx.xXx"],"SD":["....x.......x...","....X.......X...","....x.......x...","....x.......x..."],"BD":["....x...x...x...","x...xx..x...x...","x...x.x.x...x.x.","x...x.x.x...x..."],"OH":["..............xx","................","................","................"]},"n":83}]};

//
// The line's drum generator, one for the STS-808 and the STS-909: twelve genres
// written as the music is played — each a set of layers (the core of kick and backbeat, the hats, the percussion, the
// fills) in parts of a kit (BD, SD, CP, RS, CH, OH, RD, CR, toms, congas, clave, cowbell, shaker) that each machine maps
// to its own voices. Sources per line: real drummers (Groove MIDI Dataset, CC BY 4.0), genre conventions,
// published descriptions (the tamborzão after Caceres, Ferrari & Palombini 2014), or marked hypothesis.
// A line: 16 steps (32 = a 2-bar figure, 64 = a 4-bar phrase) — . rest, x hit, X accent, f flam, g ghost (with DENSITY), o hits
// DENSITY may add (a line's o's come together), 2/3/4 the hit repeated inside its step (909 sub-steps; one hit on the 808).
// Rock, pop, samba, bossa and nu disco mostly play real drummers' 4-bar phrases (DRUMGEN_PHRASES: Groove MIDI Dataset,
// Google Magenta, CC BY 4.0), with the genre's signature laid over them (the bossa clave).
// STSDrumGen.forMachine('808' | '909') → { generate(o), mutate(o), STYLES, TITLES, TAGS, S } — o: { style, density,
// fills, bars, seed, parts }; returns { bars: [bar][voice][step] (0 rest, 1 hit, 2 accent, 3 flam), swing, name, parts }.
var STSDrumGen = (function () {
  var OFF = '..X...X...X...X.', FOUR = 'X...X...X...X...', BACK = '....X.......X...';
  // a step's strength, to merge two lines that land on one part
  var RANK = { '.': 0, 'o': 1, 'g': 2, '2': 3, '3': 3, '4': 3, 'x': 4, 'f': 5, 'X': 6 };
  function mergeLine(a, b) {
    var n = Math.max(a.length, b.length), o = '';
    for (var i = 0; i < n; i++) { var p = a.charAt(i % a.length), q = b.charAt(i % b.length); o += (RANK[q] || 0) > (RANK[p] || 0) ? q : p; }
    return o;
  }
  // every combination of one choice per slot (kick × backbeat × signature…): a genre's grooves are its parts recombined
  function cross() {
    var out = [{}];
    Array.prototype.slice.call(arguments).forEach(function (opts) {
      var nx = [];
      out.forEach(function (base) { opts.forEach(function (opt) { var m = {}, k; for (k in base) m[k] = base[k]; for (k in opt) m[k] = m[k] ? mergeLine(m[k], opt[k]) : opt[k]; nx.push(m); }); });
      out = nx;
    });
    return out;
  }
  // samba: tamborim figures over two 2/4 bars, from scores (Leppaus, UFRJ 2020: figs. 14–22, 26, 30, 32–34) [F-TAMB]
  var TAMB = ['X.xX.xX.X.xX.xX.', '.X.X.xX.X.X.X.xX', 'xX.xX.xX.X.X.xX.', '.X.X.xX.xxxxX.xX', '.X.X.xX.xX.xX.xX', '.X.X.xxXX.xxX.xX',
    '.X.X.xX.x.x.X.xX', '.X.X.xX.x.x.xX.X', 'X.xxX.xxX.xxX.xx', 'xX.xxX.xxX.xxX.x', 'x.xx.x.x.x.xxxxx'].map(function (l) { return { RS: l }; });
  // funk carioca: the tamborzão (Caceres, Ferrari, Palombini, Rev. IEB 58, 2014, figs. 5–7) — kick 1, 7 (+ 11: the
  // "Tamborzão puro" and Sany Pitbull), toms 1, (5), 9 rising to the third beat, floor tom + low conga 13 (+ 15 in the puro),
  // the high conga slapped on 4, 7 and 11 (11: chosen by ear) [F-IEB]
  var TAMBORZAO = cross(
    [{ BD: 'X.....x.........' }, { BD: 'X.....x...x.....' }],
    [{ MT: 'X.......X.......', LT: '............x...' }, { MT: 'x.......X.......', LT: '............X...' },
      { MT: 'X...x...X.......', LT: '............x...' }, { MT: 'x...x...X.......', LT: '............X...' }],
    [{ HC: '...x..X...x.....' }],
    [{ LC: '............X...' }, { LC: '............X.x.' }]);
  // …and the Beatbox base of the 2010s (same paper, figs. 8–13): low syllables (tum, dum, tu) on the kick, "tcha" on the
  // snare, "tz / k-t / ki-ti" on the hats — "tchu tcha-tcha tchu-tchu tcha" [F-IEB]
  var BEATBOX = [
    { BD: 'X.......X.X.....', SD: '...X..X.....X...' },                                       // the paraphrase (fig. 13)
    { BD: 'X.........xx...x', SD: '...X..X.....X...', CH: '........x.......' },               // Beatbox 1 (fig. 8)
    { BD: 'X.......g.x....xX.........x.....', SD: '...X..X.....X...' },                      // Beatbox 2, two bars (fig. 9)
    { BD: 'X..............x', MT: '........x.x.....', SD: '...X..X.....X...', CH: '.............xx.' },   // Beatbox 3 (fig. 10)
    { BD: 'X......xx.....xx', SD: '...X..X...X.X...' },                                       // Beatbox 4 (fig. 11)
    { BD: 'X.......x......x', SD: '...X..X...X.X...', HT: '.............xx.' }];               // Beatbox 5, first bar (fig. 12)
  // swing: the machine's SWING knob (0–100; 100 = the off 16th a third of a step late, MPC ≈ 66 %); [lo, hi] = the seed
  // picks it inside the genre's range
  var G = {
    HOUSE: { title: 'House', swing: [20, 40], bpm: 124, machine: '909', crash: true,
      core: cross(
        [{ BD: FOUR }, { BD: FOUR }, { BD: 'X...X...X...X..g' }, { BD: 'X...X...X..gX...' }, { BD: 'X...X...X...X...X...X...X...X.x.' }],
        [{ CP: BACK }, { CP: '....X......gX...' }, { CP: BACK, SD: '....x.......x...' }, { CP: '....f.......X...' }, { CP: '....X.......X..g' },
          { RS: '....x...........', CP: '............X...' }, { CP: BACK, RS: '.......g.......g' }]),
      hats: [{ OH: OFF, CH: 'X..xX..xX..xX..x' }, { OH: OFF, CH: 'g.gxg.gxg.gxg.gx' }, { CH: 'xxXxxxXxxxXxxxXx' }, { OH: OFF, RD: 'x.x.x.x.x.x.x.x.' }, { OH: '..X...X...X...X2', CH: 'x...x...x...x...' },
        { OH: OFF }, { OH: OFF, CH: '.x.x.x.x.x.x.x.x' }, { OH: OFF, CH: 'x.xxx.xxx.xxx.xx' }, { CH: '..X...X...X..xX.' }, { RD: 'x.x.x.x.x.x.x.x.', CH: '..X...X...X...X.' }],
      perc: [{ RS: '...x......x..x..' }, { MA: 'gxXxgxXxgxXxgxXx' }, { HC: '..x..x.....x..x.', LC: '......x.......x.' }, { CP: '.......g......g.' }, { RS: '.g.x.g...g.x.g..' },
        { RS: '..x..x....x..x..' }, { CP: '..........g....g' }],
      fills: [{ SD: '............x.xx', CP: '............X...' }, { CP: '............2.33' }, { HT: '............x...', MT: '.............x..', LT: '..............xx' }, { SD: '........x.x.xxXX' }],
      answer: [{ OH: '...............x' }, { CP: '...............g' }] },
    TECHHOUSE: { title: 'Tech house', swing: [28, 48], bpm: 126, machine: '909', crash: true,
      // no toms (the 909 plays conga figures on its toms): rim, clave, shaker, ghost claps
      core: cross(
        [{ BD: FOUR }, { BD: FOUR }, { BD: 'X...X...X...X.g.' }, { BD: 'X...X...X..gX...' }, { BD: 'X...X...X...X..g' }],
        [{ CP: BACK }, { CP: '....X.......f...' }, { CP: BACK, RS: '.......x.......x' }, { CP: '....X......gX...' }, { CP: BACK, SD: '....g.......g...' }, { RS: BACK, CP: '............X...' }]),
      hats: [{ OH: OFF, CH: 'xg.gxg.gxg.gxg.g' }, { OH: OFF, CH: 'X.xgX.xgX.xgX.xg' }, { OH: '..X...X...X..gX.', CH: 'x...x...x...x...' }, { OH: OFF, MA: 'gxXxgxXxgxXxgxXx' },
        { OH: OFF, CH: 'x.xxx.xxx.xxx.xx' }, { OH: OFF, CH: 'X.g.X.g.X.g.X.g.' }, { OH: '..X...X...X...X.', CH: '.g.x.g.x.g.x.g.x' }, { CH: 'g.Xgg.Xgg.Xgg.Xg' }],
      perc: [{ MA: 'xxXxxxXxxxXxxxXx' }, { RS: '...x..x..x....x.' }, { CL: '..x..x..x...x..x' }, { CP: '.......g......g.' }, { RS: '.g.g...g.g.g...g' },
        { CL: '...x..x....x..x.' }, { RS: '..x...x.x.....x.' }, { MA: 'x.xXx.xXx.xXx.xX' }],
      fills: [{ RS: '............2222' }, { CP: '............x.xx' }, { CP: '..........g.X.3.' }, { BD: '............x...', CP: '............X.xx' }],
      answer: [{ CP: '..............g.' }, { RS: '...............x' }] },
    TECHNO: { title: 'Techno', swing: [0, 20], bpm: 132, machine: '909', crash: false,
      core: cross(
        [{ BD: FOUR }, { BD: FOUR }, { BD: 'X...X...X...X..g' }, { BD: 'X..gX...X..gX...' }, { BD: 'X...X...X..gX...' }, { BD: 'X...X...X...X.g.' }],
        [{}, {}, { CP: '....g.......x...' }, { CP: BACK }, { RS: '....x.......x...' }, { CP: '............X...' }, { SD: '....x.......x...', CP: '....x.......x...' }]),
      hats: [{ OH: OFF }, { OH: OFF, CH: 'xxXxxxXxxxXxxxXx' }, { CH: 'x.xXx.xXx.xXx.xX', OH: OFF }, { RD: 'x.x.x.x.x.x.x.x.', OH: OFF }, { RD: '..X...X...X...X.', CH: 'x.x.x.x.x.x.x.x2' }, { OH: OFF, CH: 'g.g2g.g.g.g2g.g.' },
        { OH: OFF, CH: 'x.x.x.x.x.x.x.x.' }, { RD: 'x.xxx.xxx.xxx.xx', OH: OFF }, { CH: '.xxx.xxx.xxx.xxx' }, { OH: '..X...X...X..xX.' }],
      perc: [{ RS: 'x..x..x.x..x..x.' }, { LT: 'x..x..x..x..x...' }, { MT: '.x.x..x.x.x..x.x' }, { CP: '...g.....g......' }, { CL: '..x..x..x..x..x.' }, { RS: '.g.g.g.g.g.g.g.g' },
        { HT: '..x.x...x..x....' }, { RS: '...x..x...x..x..' }, { CB: '..x.....x.....x.' }],
      fills: [{ LT: '............x...', MT: '..............x.', RS: '.............x.x' }, { SD: '............2222' }, { CP: '............x.xx', RS: '.............x.x' }, { BD: '............x.x.' }],
      answer: [{ RS: '..............x.' }, { OH: '..............X2' }] },
    PSY: { title: 'Psy trance', swing: 0, bpm: 145, machine: '909', crash: true,
      // the kick on every beat and nothing in its tail; the off-beat open hat in every variant; a low tom may roll
      // between the kicks where the psy bass lives (K-b-b-b) [F: Bonedo; the tom roll is H]; the shaker is the progressive side
      core: cross(
        [{ BD: FOUR }],
        [{ CP: BACK }, { CP: BACK }, { CP: '....x.......x...' }, { CP: '....X.......X...', SD: '....x.......x...' }, { SD: '............X...' }, {}, { CP: '....X.......X..x' }, { RS: '....x.......x...', CP: '............X...' }],
        [{}, {}, { LT: '.xxx.xxx.xxx.xxx' }, { MA: 'xxXxxxXxxxXxxxXx' }]),
      hats: [{ OH: OFF, CH: 'xxXxxxXxxxXxxxXx' }, { OH: OFF, RD: 'x.X.x.X.x.X.x.X.' }, { OH: OFF, CH: 'x.xxx.xxx.xxx.x2' },
        { OH: OFF, CH: 'x.x.x.x.x.x.x.x.' }, { OH: OFF, CH: '.xxx.xxx.xxx.xxx' }, { OH: OFF, CH: 'x.xXx.xXx.xXx.xX' }, { OH: OFF, RD: '.x.x.x.x.x.x.x.x' }],
      perc: [{ CL: '.x...x...x...x..' }, { HT: '...x.......x....' }, { RS: '..x..x..x..x..x.' }, { CP: '.......g.......g' }, { RS: '...x...x...x...x' }, { HT: '.......x.......x' }],
      fills: [{ SD: '........xxxx2222' }, { CP: '............XXXX' }, { SD: '............xx22', HT: '..............x.' }],
      answer: [{ CP: '..............x.' }, { OH: '...............2' }] },
    NUDISCO: { title: 'Nu disco', swing: [18, 36], bpm: 118, machine: '909', crash: true,
      core: cross(
        [{ BD: FOUR }, { BD: FOUR }, { BD: 'X.......X.......' }, { BD: 'X..oX...X..oX.o.' }, { BD: 'X...X...X...X.x.' }, { BD: 'X..xX...X...X...' }],
        [{ SD: BACK, CP: BACK }, { SD: BACK }, { SD: '....X.......X..g' }, { SD: BACK, CP: '............X...' }]),
      hats: [{ OH: '..x...x...x...x.', CH: 'Xx.xXx.xXx.xXx.x' }, { CH: 'X.x.X.x.X.x.X.x.' }, { CH: 'XxXx.xXxXxXx.xXx' }, { OH: '..x...x...x...x.', CH: 'X...X...X...X...' },
        { OH: OFF }, { CH: 'X.xxX.xxX.xxX.xx' }, { OH: '..x...x...x...x.', CH: 'x.xxx.xxx.xxx.xx' }],
      perc: [{ SD: '.o.....o.o...o.o' }, { MA: 'xxxxxxxxxxxxxxxx' }, { HC: '......x.....x.x.', MC: '.......x......x.' }, { CB: '..x.......x.....' },
        { HC: '..x..x....x..x..' }, { CB: '......x.......x.' }, { MA: 'x.x.x.x.x.x.x.x.' }],
      fills: [{ SD: '............xxXX' }, { SD: '..........x.x.xx' }, { HT: '............xx..', LT: '..............xx' }],
      answer: [{ SD: '.............x.x' }] },
    BOSSA: { title: 'Bossa nova', swing: 0, bpm: 128, machine: '808', crash: false, real: 0, steady: true,   // the written claves, not the kit phrases
      // the kick 1, and-of-2, 3, and-of-4 with ghosts on 2 and 10 [M: GMD bossa, F: MusicRadar]; the hi-hat foot on 2 and 4,
      // or on every beat in the second bar [M]; the clave (cross-stick) over TWO bars: 2-3 (5, 11 | 1, 7, 13), the 3-5-11-13
      // figure, the drummers' own 5, 11 | 3, 9, 13 [M] and 5, 11 in each bar [F: kickdrum.io]; ride / shaker in eighths [M]
      // (the 3-2 clave, 1-7-13 | 5-11, and congas were left out by ear)
      core: cross(
        [{ BD: 'X.....x.X.....x.' }, { BD: 'X.....x.X.....x.' }, { BD: 'Xo....x.Xo....x.' }, { BD: 'X.....x.Xo....x.' }],
        [{ CL: '....x.....x.....x.....x.....x...' }, { CL: '..x.x.....x.x...' }, { CL: '....x.....x.......x.....x...x...' }, { CL: '....x.....x.....' }],
        [{ CH: '....x.......x...' }, { CH: '....x.......x...' }, { CH: '....x.......x.......x...x...x...' }]),
      hats: [{ RD: 'x.x.x.x.x.x.x.x.' }, { MA: 'X.x.X.x.X.x.X.x.' }, { RD: 'X.x.X.x.X.x.X.x.', MA: '.o.o.o.o.o.o.o.o' }, { MA: 'x.x.X.x.x.x.X.x.' }, { RD: 'x.x.x.x.x.x.x.x.', OH: '..............x.' }],
      perc: [{ LT: '..............x.' }, { MA: 'x.x.x.x.x.x.x.x.' }, { LT: '......x.......x.' }],
      fills: [{ CL: '............x.x.' }, { LC: '............x..x' }],
      over: [{ CL: '....x.....x.....x.....x.....x...' }, { CL: '..x.x.....x.x...' }],
      answer: [{ LT: '..............x.' }] },
    SAMBA: { title: 'Samba', swing: 0, bpm: 100, machine: '808', crash: false, real: 0, steady: true,   // the written figures, not the kit phrases
      // the kick as the surdo (every beat and the 16th before it [M], or the surdo de primeira muted on 1 and open on 2
      // [F-TAMB fig. 28]), the floor tom on 2; the hi-hat foot on the off-beats [M] or in 3-3-2 [F-TAMB fig. 30]; the
      // tamborim on the rim (TAMB); ganzá 16ths; no snare
      core: cross(
        [{ BD: 'X..xX..xX..xX..x', LT: '....X.......X...' }, { BD: 'x..xX..xx..xX..x', LT: '....X.......X...' }, { BD: 'g...X...g...X...' }, { BD: 'x...X...x...X...', LT: '....x.......x...' }],
        [{ CH: '..x...x...x...x.' }, { CH: '..x...x...x...x.' }, { CH: 'x..x..x.x..x..x.' }, { CH: '.x.x..x...x...x.' }],
        TAMB),
      hats: [{ MA: 'xxxXxxxXxxxXxxxX' }, { MA: 'xxXxxxXxxxXxxxXx' }, { MA: 'XxxxXxxxXxxxXxxx' }],
      perc: [{ CL: 'x.xx.x.x........' }, { CB: 'X.x...x.x.x...x.' }, { HC: '.x.x.x...x.x.x..' }, { CL: 'Xx.XXx.XXx.XXx.X' }, { CB: 'X.xX.xX.X.xX.xX.' }],
      fills: [{ HT: '............xx..', MT: '..............xx' }, { LT: '............xxxx' }],
      answer: [{ HC: '...............x' }] },
    POP: { title: 'Pop', swing: 0, bpm: 112, machine: '909', crash: true,
      core: cross(
        [{ BD: 'X.....x.X.x.....' }, { BD: 'X.......X.......' }, { BD: 'X......oX.x.....' }, { BD: 'X.x.....X.x.....' }, { BD: 'X.....x.X.......' }, { BD: FOUR }],
        [{ SD: BACK }, { SD: BACK }, { SD: BACK, CP: BACK }, { SD: '....X.......X..g' }]).concat(
        [{ BD: 'X.........x.....', SD: '........X.......' }, { BD: 'X.......x.x.....', SD: '........X.......' }]),
      hats: [{ CH: 'X.x.X.x.X.x.X.x.' }, { CH: 'XxxxXxxxXxxxXxxx' }, { RD: 'x.x.x.x.x.x.x.x.' }, { CH: 'X.x.X.x.X.x.X.x.', OH: '..............x.' },
        { RD: 'X.x.X.x.X.x.X.x.' }, { CH: 'x.xXx.xXx.xXx.xX' }],
      perc: [{ CP: '....x.......x...' }, { MA: 'xxxxxxxxxxxxxxxx' }, { RS: '...o......o.....' }],
      fills: [{ HT: '............xx..', MT: '..............x.', LT: '...............x' }, { SD: '..........x.xxXX' }, { SD: '............x.x.', HT: '.............x..', LT: '...............x' }],
      answer: [{ OH: '..............x.' }, { BD: '..............x.' }] },
    ROCK: { title: 'Rock', swing: 0, bpm: 120, machine: '909', crash: true,
      core: cross(
        [{ BD: 'X.o.....X.o.....' }, { BD: 'X......xX.x.....' }, { BD: 'X.x.....X.x.....' }, { BD: 'X..x..x.X.......' }, { BD: 'X.......X.......' }, { BD: 'X.......X..x....' }, { BD: 'X.x...x.X.......' }],
        [{ SD: BACK }, { SD: BACK }, { SD: '....X.......X.g.' }]).concat(
        [{ BD: 'X.......x.x.....', SD: '........X.......' }, { BD: 'X.....x.x.......', SD: '........X.......' }]),
      hats: [{ CH: 'X.x.X.x.X.x.X.x.' }, { RD: 'X.x.X.x.X.x.X.x.' }, { CH: 'X.x.X.x.X.x.X.x.', OH: '..............x.' }, { CH: 'XxxxXxxxXxxxXxxx' },
        { RD: 'X.x.X.x.X.x.X.x.', CH: '....x.......x...' }, { OH: 'x.x.x.x.x.x.x.x.' }],
      perc: [{ SD: '...o...o.o...o.o' }, { CP: '....x.......x...' }, { RS: '........o.......' }],
      fills: [{ HT: '........xx......', MT: '..........xx....', LT: '............xxxx' }, { SD: '............xxxx' }, { SD: '........x.x.x.x.', HT: '.........x......', LT: '.............x.x' }],
      answer: [{ OH: '..............x.' }, { BD: '...............x' }] },
    SYNTHWAVE: { title: 'Synthwave', swing: 0, bpm: 108, machine: '808', crash: true,
      core: cross(
        [{ BD: 'X.......x.x.....' }, { BD: FOUR }, { BD: 'X.....x.x.x.....' }, { BD: 'X.......X.......' }, { BD: 'X.......x.x...x.' }, { BD: 'X..x....X.x.....' }],
        [{ SD: BACK }, { SD: BACK }, { SD: BACK, CP: BACK }, { CP: BACK }, { SD: '....X.......X..g' }]),
      hats: [{ CH: 'X.x.X.x.X.x.X.x.' }, { CH: 'XxxxXxxxXxxxXxxx' }, { CH: 'x.x.x.x.x.x.x.x.', OH: '..............x.' }, { CH: 'x.xXx.xXx.xXx.xX' },
        { CH: '..x...x...x...x.' }, { CH: 'xxxxxxxxxxxxxx..', OH: '..............x.' }, { CH: 'x.x.x.x.x.x.x.x.', OH: '......x.......x.' }],
      perc: [{ CP: BACK }, { RS: '...g......g.....' }, { MA: 'xxxxxxxxxxxxxxxx' }, { SD: '..........g.....' }, { MA: 'x.x.x.x.x.x.x.x.' }, { RS: '.......x......x.' }],
      fills: [{ HT: '........xx......', MT: '..........xx....', LT: '............xxxx' }, { HT: '............xx..', MT: '..............x.', LT: '...............x' }, { SD: '............xxxx' }],
      answer: [{ OH: '..............x.' }, { SD: '...............g' }] },
    MIAMI: { title: 'Miami bass', swing: [0, 12], bpm: 130, machine: '808', crash: false,
      // + the Volt Mix as transcribed (Rev. IEB 58, fig. 1): kick 1, 4, 7, 11; snare 2 and 4; hats in eighths; four
      // "voltage" clicks on beat 1 with two before it [F-IEB]
      core: cross(
        [{ BD: 'X.....x...x.....' }, { BD: 'X..x......x.....' }, { BD: 'X.....x..x..x...' }, { BD: 'X.....x...x...g.' }, { BD: 'X..X..X...X.....' }, { BD: 'X.....x...x.....X..x......x.....' }],
        [{ SD: BACK, CP: BACK }, { SD: BACK, CP: BACK }, { SD: BACK, CP: '............X...' }, { SD: BACK }, { SD: BACK, CL: 'xxxx..........xx' }]),
      hats: [{ CH: 'xxX.xxX.xx.xxxX.' }, { CH: 'xX.xxX.xxX.xxX.x' }, { CH: 'xxx.xxx.xxx.xxx.', OH: '.......x........' }, { CH: 'XxxxXxxxXxx.Xxx.' }, { CH: 'x.x.x.x.x.x.x.x.' }],
      perc: [{ CB: '..x..x....x..x..' }, { RS: '..x.....x.......' }, { HT: '......x.........' }, { CL: '.......x......x.' }, { SD: '...........g..g.' }],
      fills: [{ SD: '............x.xX', CP: '...............X', OH: '...............x' }, { CB: '..........x..x..', SD: '...............X' }, { BD: '..............xx', SD: '............x...' }],
      answer: [{ OH: '...............x' }, { CB: '..............x.' }] },
    CARIOCA: { title: 'Funk carioca', swing: [34, 50], bpm: 130, machine: '808', crash: false, steady: true,   // [F-IEB] "um loop de três segundos… sem virada"
      core: TAMBORZAO.concat(BEATBOX),
      hats: [{ CH: 'o.o.o.o.o.o.o.o.' }, { MA: 'xxXxxxXxxxXxxxXx' }, { MA: 'x.x.x.x.x.x.x.x.' }],
      perc: [{ MT: '....o...........', LC: '..............o.' }, { MA: 'xxXxxxXxxxXxxxXx' }],
      fills: [{ BD: '..............xx' }, { MT: '............xx..', LT: '..............xx' }],
      answer: [{ HC: '..............x.' }] },
  };
  var ORDER = ['HOUSE', 'TECHHOUSE', 'TECHNO', 'PSY', 'NUDISCO', 'BOSSA', 'SAMBA', 'POP', 'ROCK', 'SYNTHWAVE', 'MIAMI', 'CARIOCA'];
  // each machine's voices, and where the parts it lacks go
  var MACHINES = {
    '909': { TAGS: ['BD', 'SD', 'LT', 'MT', 'HT', 'RS', 'CP', 'CH', 'OH', 'CR', 'RD'],
      map: { LC: 'LT', MC: 'MT', HC: 'HT', CL: 'RS', CB: 'RD', MA: 'CH', CY: 'CR' } },
    '808': { TAGS: ['BD', 'SD', 'LT', 'MT', 'HT', 'LC', 'MC', 'HC', 'RS', 'CL', 'CP', 'MA', 'CB', 'CY', 'OH', 'CH'],
      map: { RD: 'CH', CR: 'CY' } },
  };

  function hash32(x) { x = (x ^ (x >>> 16)) >>> 0; x = Math.imul(x, 0x7feb352d) >>> 0; x = (x ^ (x >>> 15)) >>> 0; x = Math.imul(x, 0x846ca68b) >>> 0; return (x ^ (x >>> 16)) >>> 0; }
  function hashStr(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h >>> 0; }
  function rngOf(seed, salt) {   // one stream per decision: moving DENSITY does not change which groove the seed picked
    var a = hash32((seed >>> 0) ^ hashStr(salt));
    return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function pick(r, n) { return Math.floor(r() * n); }
  function swingOf(st) { return typeof st.swing === 'number' ? st.swing : Math.round((st.swing[0] + st.swing[1]) / 2); }   // parts saved before the swing was chosen per seed

  function forMachine(id) {
    var M = MACHINES[id], TAGS = M.TAGS;
    function vix(part) { var t = TAGS.indexOf(part) >= 0 ? part : M.map[part]; return TAGS.indexOf(t); }
    function emptyBar() { var b = []; for (var v = 0; v < TAGS.length; v++) { var row = []; for (var i = 0; i < 16; i++) row.push(0); b.push(row); } return b; }
    // a step's value: X accent, x hit, f flam, g ghost (with DENSITY), o optional (its line comes with DENSITY), 2/3/4 the
    // hit 2/3/4 times inside its step (the 909's sub-steps; the 808 plays one)
    var SUB = id === '909' ? { '2': 4, '3': 5, '4': 6 } : { '2': 1, '3': 1, '4': 1 };
    function val(c, lineOn, ghostsOn) {
      if (c === 'x') return 1; if (c === 'X') return 2; if (c === 'f') return 3; if (SUB[c]) return SUB[c];
      if (c === 'o') return lineOn ? 1 : 0; if (c === 'g') return ghostsOn ? 1 : 0; return 0;
    }
    function lay(bar, layer, o, salt, over, bi) {
      var ghostsOn = o.density >= 0.3;
      for (var part in layer) {
        var v = vix(part), line = layer[part]; if (v < 0) continue;
        if (line.length >= 64) line = line.substr(((bi || 0) % 4) * 16, 16);        // a 4-bar phrase
        else if (line.length >= 32) line = line.substr(((bi || 0) % 2) * 16, 16);   // a 2-bar figure (the bossa clave)
        // a line's optional hits come and go together, as one figure (single hits drawn one by one sound random)
        var lineOn = rngOf(o.seed, salt + part)() < Math.pow(o.density, 1.2), first = line.search(/[xXfog234]/);
        for (var i = 0; i < 16 && i < line.length; i++) {
          var x = val(line.charAt(i), lineOn, ghostsOn);
          if (over) { if (first >= 0 && first <= i) bar[v][i] = x; }   // a fill owns its voices from its first hit on
          else if (x > bar[v][i] || (bar[v][i] === 1 && x > 1)) bar[v][i] = x;
        }
      }
    }
    function choke(bar) {   // a closed and an open hat on one step: the open one wins (the machines choke them anyway)
      var ch = TAGS.indexOf('CH'), oh = TAGS.indexOf('OH');
      for (var i = 0; i < 16; i++) if (bar[oh][i] && bar[ch][i]) bar[ch][i] = 0;
    }
    var PH = (typeof DRUMGEN_PHRASES !== 'undefined') ? DRUMGEN_PHRASES : {};
    // a real drummer's phrase near the density asked: phrases sorted by notes, a window around DENSITY, the seed picks
    function pickPhrase(list, o, r, shift) {
      var n = list.length, c = Math.round(o.density * (n - 1)), w = Math.max(3, Math.round(n * 0.25));   // a wide window: variety first
      var lo = Math.max(0, c - w), hi = Math.min(n - 1, c + w), i = lo + pick(r, hi - lo + 1);
      return Math.max(0, Math.min(n - 1, i + (shift || 0)));
    }
    function choose(st, o, g) {
      // each choice from its own stream: DENSITY changes how many percussion layers, never the core, the hats or the fill
      var n = Math.round(o.density * o.density * (st.perc.length + 0.4)), r = rngOf(o.seed, 'layers'), order = st.perc.map(function (_, i) { return { i: i, k: r() }; });
      order.sort(function (a, b) { return a.k - b.k; });   // the seed ranks the layers; DENSITY takes the first n
      var hat = pick(rngOf(o.seed, 'hats'), st.hats.length), hat2 = st.hats.length > 1 ? (hat + 1 + pick(rngOf(o.seed, 'hats2'), st.hats.length - 1)) % st.hats.length : hat;
      var sw = st.swing, p = { swing: typeof sw === 'number' ? sw : sw[0] + Math.round(rngOf(o.seed, 'swing')() * (sw[1] - sw[0])), core: pick(rngOf(o.seed, 'core'), st.core.length), hat: hat, hat2: hat2, layers: order.slice(0, n).map(function (x) { return x.i; }),
        extra: order.length > n ? order[n].i : -1, fill: pick(rngOf(o.seed, 'fill'), st.fills.length), answer: pick(rngOf(o.seed, 'answer'), st.answer.length) };
      // the acoustic genres: most presses a real drummer's phrase (Groove MIDI Dataset, CC BY 4.0), else the written groove
      if (PH[g] && PH[g].length && rngOf(o.seed, 'src')() < (st.real == null ? 0.7 : st.real)) p.phrase = pickPhrase(PH[g], o, rngOf(o.seed, 'phrase'));
      return p;
    }
    function build(st, p, o, g) {
      var nb = o.bars || 1, bars = [];
      for (var b = 0; b < nb; b++) {
        var bar = emptyBar(), last = b === nb - 1, every = o.fills >= 0.75 || (o.fills >= 0.3 && nb >= 2);
        if (p.phrase != null) {
          var ph = PH[g][p.phrase], layer = {};
          for (var part in ph.l) layer[part] = ph.l[part].join('');
          lay(bar, layer, o, 'ph', false, b);
          // a drummer riding the crash (3+ hits a bar) rides the ride on a drum machine: a machine crash on every beat washes out
          var cr = vix('CR'), rd = vix('RD'), nc = bar[cr].filter(function (x) { return x; }).length;
          if (nc >= 3 && rd !== cr) { for (var i = 0; i < 16; i++) if (bar[cr][i]) { bar[rd][i] = Math.max(bar[rd][i], bar[cr][i]); bar[cr][i] = i === 0 && b === 0 ? 1 : 0; } }
          if (st.over) lay(bar, st.over[p.core % st.over.length], o, 'over', false, b);   // the genre's signature over the drummer
          if (b === 0 && nb < 4) bar[vix('CR')] = bar[vix('CR')].map(function () { return 0; });   // a short loop: no crash on every pass
          if (last && every && o.fills > 0.6) lay(bar, st.fills[p.fill], { seed: o.seed, density: 1 }, 'fill', true, b);
        } else {
          lay(bar, st.core[p.core], o, 'core', false, b);
          // the four bars are not four copies: bar 2 answers with other hats, bar 3 brings one more percussion, bar 4 the fill
          lay(bar, st.hats[(!st.steady && b % 4 === 1 && nb >= 2 && o.fills > 0.2) ? p.hat2 : p.hat], o, 'hats', false, b);
          p.layers.forEach(function (i) { lay(bar, st.perc[i], o, 'perc' + i, false, b); });
          if (!st.steady && b % 4 === 2 && p.extra >= 0 && o.fills > 0.2) lay(bar, st.perc[p.extra], { seed: o.seed, density: Math.max(o.density, 0.6) }, 'extra', false, b);
          if (!st.steady && b % 2 === 1 && o.fills > 0.25 && !(last && o.fills > 0.3)) lay(bar, st.answer[p.answer], { seed: o.seed, density: 1 }, 'ans', false, b);
          if (last && every && o.fills > 0.12) lay(bar, st.fills[p.fill], { seed: o.seed, density: 1 }, 'fill', true, b);
          if (b === 0 && st.crash && nb >= 4 && o.fills > 0.4) bar[vix('CR')][0] = Math.max(bar[vix('CR')][0], 1);
        }
        choke(bar); bars.push(bar);
      }
      return bars;
    }
    function norm(o) { o = o || {}; return { style: Math.max(0, Math.min(ORDER.length - 1, o.style | 0)), density: o.density == null ? 0.45 : +o.density, fills: o.fills == null ? 0.5 : +o.fills, bars: o.bars || 1, seed: (o.seed == null ? (Math.random() * 4294967296) : o.seed) >>> 0, parts: o.parts || null }; }
    function generate(o) { o = norm(o); var g = ORDER[o.style], st = G[g], p = choose(st, o, g); return { bars: build(st, p, o, g), swing: p.swing, name: st.title, parts: p }; }
    // MUTATE: the core stays; one of the hats, a percussion layer or the fill changes (a phrase: a neighbouring phrase)
    function mutate(o) {
      o = norm(o); var g = ORDER[o.style], st = G[g], p = o.parts ? JSON.parse(JSON.stringify(o.parts)) : choose(st, o, g), r = rngOf(o.seed, 'mutate'), what = pick(r, 3);
      if (p.phrase != null) { var n = PH[g].length, q = p.phrase; while (q === p.phrase && n > 1) q = Math.max(0, Math.min(n - 1, p.phrase + (r() < 0.5 ? -1 : 1) * (1 + pick(r, 3)))); p.phrase = q; }
      else if (what === 0 && st.hats.length > 1) { var h = p.hat; while (h === p.hat) h = pick(r, st.hats.length); p.hat = h; }
      else if (what === 1 && st.perc.length) {
        var free = st.perc.map(function (_, i) { return i; }).filter(function (i) { return p.layers.indexOf(i) < 0; });
        if (p.layers.length && (!free.length || r() < 0.5)) p.layers.splice(pick(r, p.layers.length), 1, free.length ? free[pick(r, free.length)] : p.layers[0]);
        else if (free.length) p.layers.push(free[pick(r, free.length)]);
      } else { var f = p.fill; while (f === p.fill && st.fills.length > 1) f = pick(r, st.fills.length); p.fill = f; }
      return { bars: build(st, p, o, g), swing: p.swing != null ? p.swing : swingOf(st), name: st.title, parts: p };
    }
    // EVOLVE: stage k of a playing groove (k = how many times N bars have passed): 1 one percussion more, 2 the other hats,
    // 3 one percussion less (a breath), 4 back to the groove with another fill — and round again. A phrase walks to its
    // neighbours and comes home every 4 stages. The core never changes, so the groove stays the one that was chosen.
    function evolve(o, k) {
      o = norm(o); var g = ORDER[o.style], st = G[g], p = JSON.parse(JSON.stringify(o.parts || choose(st, o, g))), stage = k % 4, round = Math.floor(k / 4);
      if (p.phrase != null) {
        var n = PH[g].length; if (stage) p.phrase = Math.max(0, Math.min(n - 1, p.phrase + [0, 1, -1, 2][stage]));
      } else if (st.steady) {   // a steady groove (samba, bossa, tamborzão): stage 2 brings one light layer, the rest is the groove
        if (stage === 2) { var fr = st.perc.map(function (_, i) { return i; }).filter(function (i) { return p.layers.indexOf(i) < 0; }); if (fr.length) p.layers.push(fr[pick(rngOf(o.seed, 'ev' + k), fr.length)]); }
      } else if (stage === 1) { var free = st.perc.map(function (_, i) { return i; }).filter(function (i) { return p.layers.indexOf(i) < 0; }); if (free.length) p.layers.push(free[pick(rngOf(o.seed, 'ev' + k), free.length)]); }
      else if (stage === 2) { var h = p.hat; p.hat = p.hat2; p.hat2 = h; }
      else if (stage === 3 && p.layers.length) p.layers = p.layers.slice(0, p.layers.length - 1);
      if (!stage && k) p.fill = (p.fill + round) % st.fills.length;
      return { bars: build(st, p, o, g), swing: p.swing != null ? p.swing : swingOf(st), name: st.title, parts: p, stage: stage };
    }
    return { generate: generate, mutate: mutate, evolve: evolve, STYLES: ORDER, TITLES: ORDER.map(function (k) { return G[k].title; }), TAGS: TAGS, S: G, machine: id };
  }
  return { forMachine: forMachine, GENRES: G, ORDER: ORDER, MACHINES: MACHINES };
})();

var D8Gen = STSDrumGen.forMachine('808');
//
// The STS family look, shared by the devices' faces (v8ui): colours, type, rounded panels, glow strokes, knobs,
// pills, segmented switches, number fields, icon buttons, selectors, the STS mark and wordmark. The device's own
// script defines what these read: R (hit regions), hover, drag, shown / vals / spec (parameter values), fmt()
// (value text), noteFlash, spin, VERSION, STS_MARK.

var LIME = [0.79, 1.0, 0.32], PINK = [1.0, 0.34, 0.56], CYAN = [0.32, 0.84, 1.0], BLUE = [0.47, 0.6, 1.0], AMBER = [1.0, 0.74, 0.32];
var ORANGE = [1.0, 0.56, 0.2], RED = [1.0, 0.38, 0.33], VIOLET = [0.66, 0.5, 1.0];
// each STS device has its own colour (STS-ACID lime): ACCENT, and the gradients of its mark and wordmark
var ACCENT = LIME, MARK_A = LIME, MARK_B = CYAN, WORD_B = [0.45, 1, 0.8];
var INK = [0.92, 0.93, 0.95], DIM = [0.52, 0.54, 0.6], FAINT = [0.33, 0.35, 0.4];
var F_BOLD = 'Ableton Sans Bold', F_MED = 'Ableton Sans Medium', F_LIGHT = 'Ableton Sans Light';
var g = mgraphics;
// where the face runs: 'live' (the Max for Live device) or 'plugin' (the VST3/CLAP build defines HOST_KIND before this file)
var HOST = typeof HOST_KIND !== 'undefined' ? HOST_KIND : 'live';
function rgba(c, a) { g.set_source_rgba(c[0], c[1], c[2], a === undefined ? 1 : a); }
function mix(c, d, t) { return [c[0] + (d[0] - c[0]) * t, c[1] + (d[1] - c[1]) * t, c[2] + (d[2] - c[2]) * t]; }
function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function rr(x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  g.new_path(); g.move_to(x + r, y); g.line_to(x + w - r, y); g.arc(x + w - r, y + r, r, -Math.PI / 2, 0); g.line_to(x + w, y + h - r);
  g.arc(x + w - r, y + h - r, r, 0, Math.PI / 2); g.line_to(x + r, y + h); g.arc(x + r, y + h - r, r, Math.PI / 2, Math.PI); g.line_to(x, y + r);
  g.arc(x + r, y + r, r, Math.PI, 1.5 * Math.PI); g.close_path();
}
function vgrad(y0, y1, stops) { var p = g.pattern_create_linear(0, y0, 0, y1); stops.forEach(function (s) { p.add_color_stop_rgba(s[0], s[1][0], s[1][1], s[1][2], s[2]); }); g.set_source(p); }
function font(f, size) { g.select_font_face(f); g.set_font_size(size); }
/** text with letter spacing; align 0 left, 0.5 centre, 1 right; returns the width */
function text(str, x, y, f, size, col, a, align, track) {
  font(f, size); track = track || 0; str = '' + str;
  var w = 0, ws = []; for (var i = 0; i < str.length; i++) { var cw = g.text_measure(str[i])[0]; ws.push(cw); w += cw; } w += track * Math.max(0, str.length - 1);
  var cx = x - w * (align || 0);
  if (col) rgba(col, a);
  if (!track) { g.move_to(cx, y); g.show_text(str); return w; }
  for (var k = 0; k < str.length; k++) { g.move_to(cx, y); g.show_text(str[k]); cx += ws[k] + track; }
  return w;
}
/** stroke the current path as a soft glow + core */
function glowStroke(col, a, width) {
  g.set_line_cap('round');
  rgba(col, 0.06 * a); g.set_line_width(width * 5); g.stroke_preserve();
  rgba(col, 0.14 * a); g.set_line_width(width * 2.6); g.stroke_preserve();
  rgba(col, a); g.set_line_width(width); g.stroke();
}
/** a section of the face: no card around it (v2, flat) — an open zone with a hairline on its left */
function panel(x, y, w, h) {
  if (x > 12) { g.new_path(); g.move_to(x - 3.5, y + 10); g.line_to(x - 3.5, y + h - 10); rgba([1, 1, 1], 0.07); g.set_line_width(1); g.stroke(); }
}
/** a section with its name: a small accent dot and the label, nothing boxed */
function stsSection(x, w, name, col) {
  panel(x, 6, w, 157);
  if (name) { g.new_path(); g.arc(x + 12.5, 17, 1.8, 0, 2 * Math.PI); rgba(col || ACCENT, 0.9); g.fill(); text(name, x + 19, 20, F_BOLD, 7.5, DIM, 1, 0, 1.6); }
}
/** an LED (a lamp with a soft halo when lit) */
function stsLed(cx, cy, on, col) {
  if (on) { var h = g.pattern_create_radial(cx, cy, 0, cx, cy, 7); h.add_color_stop_rgba(0, col[0], col[1], col[2], 0.45); h.add_color_stop_rgba(1, col[0], col[1], col[2], 0); g.set_source(h); g.new_path(); g.arc(cx, cy, 7, 0, 2 * Math.PI); g.fill(); }
  g.new_path(); g.arc(cx, cy, 2.6, 0, 2 * Math.PI); rgba(on ? mix(col, [1, 1, 1], 0.3) : [0.2, 0.21, 0.23], 1); g.fill();
}
/** a flat key: a soft fill, tinted when on (no outline) */
function stsKey(x, y, w, h, on, col, hot) {
  rr(x, y, w, h, Math.min(5, h / 2)); if (on) rgba(col, hot ? 0.24 : 0.17); else rgba([1, 1, 1], hot ? 0.09 : 0.05); g.fill();
}
/** a switch with an LED and its label (the family's on / off control) */
function stsLedSwitch(id, x, y, w, label, on, col, key, value) {
  var hot = hover === id, h = 16; R.push({ id: id, kind: 'toggle', extra: key, x: x, y: y, w: w, h: h });
  stsKey(x, y, w, h, on, col, hot); stsLed(x + 8.5, y + h / 2, on, col);
  if (value) text(value, x + 16 + (w - 20) / 2, y + 11.5, F_MED, 8.5, col, 1, 0.5, 0.2);
  else text(label, x + 16 + (w - 20) / 2, y + 11, F_BOLD, 7.5, on ? INK : DIM, 1, 0.5, 0.8);
}
/** the page tabs: words in a column, the page shown in the accent with a bar beside it (no boxes); the SEQ tab
 *  pulses with the steps while the sequencer runs */
function stsPageTabs(x, w, labels, seqIndex, running, onText) {
  panel(x, 6, w, 157);
  var th = 151 / labels.length;
  for (var i = 0; i < labels.length; i++) {
    var ty = 9 + i * th, sel = page === i, id = 'page:' + i, hot = hover === id;
    R.push({ id: id, kind: 'page', n: i, x: x, y: ty, w: w, h: th });
    if (sel) { rr(x + 1, ty + 5, 2.5, th - 10, 1.25); rgba(ACCENT, 1); g.fill(); rr(x + 5, ty + 2, w - 7, th - 4, 5); rgba(ACCENT, 0.1); g.fill(); }
    var run = i === seqIndex && !sel && running, pl = 0.55 + 0.45 * (seqCur >= 0 ? seqFlash[seqCur] : 0);
    var tc = sel ? ACCENT : run ? ACCENT : hot ? INK : DIM, ta = run ? pl : 1;
    if (th < 36) text(labels[i], x + w / 2 + 2, ty + th / 2 + 2.8, F_BOLD, 7.5, tc, ta, 0.5, 0.4);   // short tabs: the word across
    else { g.save(); g.translate(x + w / 2 + 4.6, ty + th / 2); g.rotate(-Math.PI / 2); text(labels[i], 0, 0, F_BOLD, 7.5, tc, ta, 0.5, 1.4); g.restore(); }
  }
}
/** the sequencer's mode switch — the same control, in the same place (the SEQ header's left end), on every device:
 *  OFF | SEQ (| ARP) */
function stsSeqMode(x, y, k, labels) { segmented('sw:' + k, k, x, y, 34 * labels.length, 16, labels, ACCENT); return x + 34 * labels.length + 4; }
/** the sequencer's clock: FREE (its own tempo) | LIVE (Live's transport; HOST in the plugin), then the tempo field */
function stsSeqSync(x, y, k, live) {
  segmented('sw:' + k, k, x, y, 60, 16, ['FREE', HOST === 'plugin' ? 'HOST' : 'LIVE'], ACCENT);
  field('f:bpm', 'bpm', x + 64, y, 52, 16, live ? 'SYNC' : vals.bpm.toFixed(1), 'BPM', live);
  return x + 120;
}


var A0 = 0.75 * Math.PI, SWEEP = 1.5 * Math.PI;
/** quiet: no label / value text under it (its label is drawn by someone else, e.g. a switch) */
function knob(k, cx, cy, r, label, col, quiet) {
  var p = spec[k], t = clamp01((shown[k] - p.min) / (p.max - p.min)), bip = p.min < 0, id = 'k:' + k;
  var hot = hover === id || (drag && drag.id === id);
  R.push({ id: id, kind: 'knob', k: k, x: cx - r - 6, y: cy - r - 6, w: 2 * r + 12, h: 2 * r + 22 });
  var tr = r + 4.5, a = A0 + t * SWEEP, from = bip ? 1.5 * Math.PI : A0;
  g.set_line_cap('round');
  g.new_path(); g.arc(cx, cy, tr, A0, A0 + SWEEP); rgba([1, 1, 1], hot ? 0.12 : 0.065); g.set_line_width(2.2); g.stroke();
  if (Math.abs(a - from) > 0.01) { g.new_path(); if (a >= from) g.arc(cx, cy, tr, from, a); else g.arc(cx, cy, tr, a, from); glowStroke(col, hot ? 1 : 0.92, 2.2); }
  // body: a flat disc, lit softly from above (v2: no rim, no drop shadow)
  vgrad(cy - r, cy + r, [[0, [hot ? 0.25 : 0.21, hot ? 0.255 : 0.215, hot ? 0.28 : 0.235], 1], [1, [0.115, 0.12, 0.135], 1]]);
  g.new_path(); g.arc(cx, cy, r, 0, 2 * Math.PI); g.fill();
  // pointer
  var ca = Math.cos(a), sa = Math.sin(a);
  g.new_path(); g.move_to(cx + ca * r * 0.32, cy + sa * r * 0.32); g.line_to(cx + ca * r * 0.78, cy + sa * r * 0.78);
  g.set_line_cap('round'); rgba(INK, 0.95); g.set_line_width(r > 16 ? 2.4 : 2); g.stroke();
  // label, or the value while hovered / dragged
  var ly = cy + r + 15;
  if (quiet) return;
  if (hot) text(fmt(k, vals[k]), cx, ly, F_MED, 9, col, 1, 0.5, 0.3);
  else text(label, cx, ly, F_BOLD, 7.5, DIM, 1, 0.5, 1.2);
}
function pill(id, x, y, w, h, label, on, col, kind, extra, size) {
  var hot = hover === id; R.push({ id: id, kind: kind || 'button', x: x, y: y, w: w, h: h, extra: extra });
  rr(x, y, w, h, h / 2);
  if (on) { vgrad(y, y + h, [[0, col, 0.95], [1, mix(col, [0, 0, 0], 0.18), 0.95]]); g.fill(); rr(x, y, w, h, h / 2); glowStroke(col, 0.5, 1); }
  else { rgba([1, 1, 1], hot ? 0.1 : 0.055); g.fill(); }
  if (label) text(label, x + w / 2, y + h / 2 + (size || 7.5) * 0.4, F_BOLD, size || 7.5, on ? [0.06, 0.07, 0.05] : (hot ? INK : DIM), 1, 0.5, size ? 0.6 : 1);
}
function segmented(id, k, x, y, w, h, labels, col) {
  var n = labels.length, sw = w / n, pos = shown[k], hot = hover === id;
  R.push({ id: id, kind: 'seg', k: k, x: x, y: y, w: w, h: h, n: n });
  rr(x, y, w, h, h / 2); rgba(hot ? [1, 1, 1] : [0, 0, 0], hot ? 0.07 : 0.3); g.fill();
  var kx = x + 2 + pos * sw; rr(kx, y + 2, sw - 4, h - 4, (h - 4) / 2); vgrad(y, y + h, [[0, col, 1], [1, mix(col, [0, 0, 0], 0.2), 1]]); g.fill();
  rr(kx, y + 2, sw - 4, h - 4, (h - 4) / 2); glowStroke(col, 0.35, 1);
  for (var i = 0; i < n; i++) { var on = Math.round(vals[k]) === i; text(labels[i], x + sw * (i + 0.5), y + h / 2 + 3, F_BOLD, 7.5, on ? [0.06, 0.07, 0.05] : DIM, 1, 0.5, 1); }
}
function field(id, k, x, y, w, h, value, unit, dim) {
  var hot = hover === id || (drag && drag.id === id); R.push({ id: id, kind: 'field', k: k, x: x, y: y, w: w, h: h });
  rr(x, y, w, h, 4); rgba([0, 0, 0], 0.3); g.fill(); if (hot) { rr(x + 0.5, y + 0.5, w - 1, h - 1, 4); rgba(ACCENT, 0.5); g.set_line_width(1); g.stroke(); }
  var vw = text(value, x + 7, y + h / 2 + 3.5, F_MED, 10, dim ? FAINT : INK, 1, 0, 0);
  text(unit, x + 11 + vw, y + h / 2 + 3, F_BOLD, 7.5, dim ? FAINT : DIM, 1, 0, 1);
}
function iconButton(id, x, y, w, h, draw) {
  var hot = hover === id; R.push({ id: id, kind: 'button', x: x, y: y, w: w, h: h });
  rr(x, y, w, h, 4); rgba([1, 1, 1], hot ? 0.1 : 0.045); g.fill();
  rgba(hot ? INK : DIM, 1); g.set_line_width(1.4); g.set_line_cap('round'); draw(x + w / 2, y + h / 2);
}
function chevron(cx, cy, d, hot) { g.new_path(); g.move_to(cx - d * 2, cy - 3.5); g.line_to(cx + d * 2, cy); g.line_to(cx - d * 2, cy + 3.5); rgba(hot ? ACCENT : DIM, 1); g.set_line_width(1.4); g.set_line_cap('round'); g.stroke(); }
function arrow(cx, cy, d) { g.new_path(); g.move_to(cx - d * 4, cy); g.line_to(cx + d * 4, cy); g.move_to(cx + d * 1, cy - 3); g.line_to(cx + d * 4, cy); g.line_to(cx + d * 1, cy + 3); g.stroke(); }

var spin = 0;
function stsMark(cx, cy, size, angle) {
  var ca = Math.cos(angle), sa = Math.sin(angle), px = function (u, v) { var X = (u - 0.5) * size, Y = (v - 0.5) * size; return [cx + X * ca - Y * sa, cy + X * sa + Y * ca]; };
  g.new_path();
  for (var i = 0; i < STS_MARK.length; i++) {
    var c = STS_MARK[i], a1, a2, a3;
    if (c[0] === 'M') { a1 = px(c[1], c[2]); g.move_to(a1[0], a1[1]); }
    else if (c[0] === 'L') { a1 = px(c[1], c[2]); g.line_to(a1[0], a1[1]); }
    else if (c[0] === 'C') { a1 = px(c[1], c[2]); a2 = px(c[3], c[4]); a3 = px(c[5], c[6]); g.curve_to(a1[0], a1[1], a2[0], a2[1], a3[0], a3[1]); }
    else g.close_path();
  }
}
function markFill(cx, cy, size) { var p = g.pattern_create_linear(cx - size / 2, cy - size / 2, cx + size / 2, cy + size / 2); p.add_color_stop_rgba(0, MARK_A[0], MARK_A[1], MARK_A[2], 1); p.add_color_stop_rgba(1, MARK_B[0], MARK_B[1], MARK_B[2], 1); g.set_source(p); }
function logo(x, y, word) {
  var cx = x + 11, cy = y + 11.5, size = 22.5;
  R.push({ id: 'logo', kind: 'button', x: x - 4, y: y - 4, w: 138, h: 28 });
  if (noteFlash > 0.02) { stsMark(cx, cy, size * (1.06 + 0.12 * (1 - noteFlash)), spin); rgba(ACCENT, 0.3 * noteFlash); g.fill(); }
  stsMark(cx, cy, size, spin); markFill(cx, cy, size); g.fill();
  // wordmark
  var tx = x + 28, by = y + 17.5;
  var w1 = text('STS', tx, by, F_LIGHT, 15, INK, 0.95, 0, 1.2);
  rr(tx + w1 + 2.5, by - 6.2, 5, 2.2, 1.1); rgba(ACCENT, 0.9); g.fill();
  var ax = tx + w1 + 10, lg = g.pattern_create_linear(ax, 0, ax + 44, 0); lg.add_color_stop_rgba(0, ACCENT[0], ACCENT[1], ACCENT[2], 1); lg.add_color_stop_rgba(1, WORD_B[0], WORD_B[1], WORD_B[2], 1);
  rgba(ACCENT, 0.08 + 0.3 * noteFlash); [[-0.7, 0], [0.7, 0], [0, -0.7], [0, 0.7]].forEach(function (d) { text(word, ax + d[0], by + d[1], F_BOLD, 15, null, 1, 0, 1.4); });
  g.set_source(lg); var wA = text(word, ax, by, F_BOLD, 15, null, 1, 0, 1.4);
  text('v' + VERSION.split('.').slice(0, 2).join('.'), ax + wA + 5, by - 0.5, F_BOLD, 7.5, DIM, 1, 0, 0.6);
}
function fit(t, maxw, f, size, track) {
  font(f, size); var wOf = function (q) { return g.text_measure(q)[0] + track * Math.max(0, q.length - 1); };
  if (wOf(t) <= maxw) return t; while (t.length > 1 && wOf(t + '…') > maxw) t = t.slice(0, -1); return t + '…';
}
// the browser, over the display: bank tabs, a two-column list, actions
function selector(id, x, y, w, h, label, col) {
  var hot = hover === id + ':prev' || hover === id + ':next' || hover === id;
  R.push({ id: id + ':prev', kind: 'gsel', key: id, d: -1, x: x, y: y, w: 18, h: h }, { id: id + ':next', kind: 'gsel', key: id, d: 1, x: x + w - 18, y: y, w: 18, h: h }, { id: id, kind: 'gsel', key: id, d: 1, x: x + 18, y: y, w: w - 36, h: h });
  rr(x, y, w, h, h / 2); rgba(hot ? col : [0, 0, 0], hot ? 0.12 : 0.3); g.fill();
  chevron(x + 10, y + h / 2, -1, hover === id + ':prev'); chevron(x + w - 10, y + h / 2, 1, hover === id + ':next');
  text(fit(label, w - 34, F_BOLD, h < 18 ? 7.5 : 8, 0.9), x + w / 2, y + h / 2 + 3, F_BOLD, h < 18 ? 7.5 : 8, col, 1, 0.5, 0.9);
}
function hz(f) { return f >= 1000 ? (f / 1000).toFixed(f >= 10000 ? 1 : 2) + ' kHz' : Math.round(f) + ' Hz'; }
function noteName(n) { n = Math.round(n); return NAMES[((n % 12) + 12) % 12] + (Math.floor(n / 12) - 2); }

//
// STS-808 — the whole device face + brain (one embedded v8ui), drawn with the STS kit; page SEQ, the
// pattern and the generator follow, then the presets. Injected by the build: VERSION, STS_MARK, D (the
// engine's layout), PARAMS, VOICE_NAMES, VOICE_TAGS, KNOB_NAMES, KIT_KNOBS, NOTE_MAPS, FACTORY, SOUND_KEYS, PRODUCT, ON_ACCENT.
// The brain strikes the voices (velocity and a trigger count in the voice table: the sequencer in the engine writes the
// same table, so a new trigger is always the table's count + 1), works out each voice's two side gains from its level,
// pan, mute and solo, forwards the other Live parameters to gen~ (value × scale + off) and animates the face from the meter.
//
// Messages in:  bufnames <meter> <voices> <pattern> · liveready · midinote <pitch> <velocity> · phrase <numbers…>
// Messages in (the preset dialogs): savename <name> · loadbank <path> · exportbank <path>
// Messages out: outlet 0 <gen param> <value> (to gen~) · outlet 1 name | open | export (the dialogs)

inlets = 1;
outlets = 2;   // 0: gen~ · 1: the preset dialogs (name / open / export)
var PATCHER = this.patcher;
mgraphics.init();
mgraphics.relative_coords = 0;
mgraphics.autofill = 0;

// STS-808's colour in the STS family (ACID lime, MINI orange, SQ80 violet): signal red, with the warm row of an old
// drum machine's step keys beside it — orange, yellow, ivory; the mark runs red → amber
var SIGNAL = [1.0, 0.27, 0.21], IVORY = [1.0, 0.91, 0.76], YELLOW = [1.0, 0.8, 0.28];
var SAND = IVORY, CORAL = ORANGE;   // the names the family's shared code reads
ACCENT = SIGNAL; MARK_A = SIGNAL; MARK_B = AMBER; WORD_B = [1.0, 0.62, 0.3];
var KEYS = D.KEYS, NV = D.VOICES;
var GROUPS = [{ n: 'KICK · SNARE', c: SIGNAL, v: [0, 1] }, { n: 'TOMS', c: ORANGE, v: [2, 3, 4] }, { n: 'CONGAS', c: AMBER, v: [5, 6, 7] }, { n: 'PERCUSSION', c: IVORY, v: [8, 9, 10, 11, 12] }, { n: 'METAL', c: YELLOW, v: [13, 14, 15] }];
var VCOL = []; GROUPS.forEach(function (gr) { gr.v.forEach(function (i) { VCOL[i] = gr.c; }); });

// the kit's text, with each glyph's width kept: measuring is the dearest thing a frame does, and the face has hundreds
var GLYPHS = {};
function text(str, x, y, f, size, col, a, align, track) {
  font(f, size); track = track || 0; str = '' + str;
  var key = f + size, tb = GLYPHS[key] || (GLYPHS[key] = {}), w = 0, ws = [], i;
  for (i = 0; i < str.length; i++) { var ch = str[i], cw = tb[ch]; if (cw === undefined) cw = tb[ch] = g.text_measure(ch)[0]; ws.push(cw); w += cw; }
  w += track * Math.max(0, str.length - 1);
  var cx = x - w * (align || 0);
  if (col) rgba(col, a);
  if (!track) { g.move_to(cx, y); g.show_text(str); return w; }
  for (i = 0; i < str.length; i++) { g.move_to(cx, y); g.show_text(str[i]); cx += ws[i] + track; }
  return w;
}

// ==== brain =============================================================================================
var vals = {}, spec = {}, buf = { meter: null, vtab: null, pat: null }, listeners = [];
var NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
PARAMS.forEach(function (p) { vals[p.k] = p.init; spec[p.k] = p; });
var sel = 0;
function bufnames(m, v, pt) {
  buf.meter = new Buffer(m); outlet(0, 'meter', m);
  buf.vtab = new Buffer(v); outlet(0, 'vtab', v);
  buf.pat = new Buffer(pt); outlet(0, 'pat', pt); writePattern();
  attach(); PARAMS.forEach(function (q) { forward(q); }); gainsAll(); selectVoice(sel); startPresets();
  mgraphics.redraw();
}
function attach() {
  if (listeners.length) return;
  PARAMS.forEach(function (p) { listen('g_' + p.k, function (v) { vals[p.k] = v; forward(p); changed(p.k); dirty = true; }); });
  loadSavedPhrase();
}
/** level, pan, mute, solo: the gains */
function changed(k) { if (k === KEYS[sel] + 'dc') setScopeWindow(); var m = /^(..)(lv|pn|mu|so)$/.exec(k); if (!m) return; if (m[2] === 'so') gainsAll(); else gains(KEYS.indexOf(m[1])); }
function listen(name, fn) {
  var obj = PATCHER ? PATCHER.getnamed(name) : null; if (!obj) return;
  listeners.push(new MaxobjListener(obj, function (d) { fn(Array.isArray(d.value) ? d.value[0] : d.value); }));
  var v = obj.getvalueof(); fn(Array.isArray(v) ? v[0] : v);
}
function forward(p) { if (!p.gen) return; var v = vals[p.k]; outlet(0, p.gen, v * (p.scale === undefined ? 1 : p.scale) + (p.off || 0)); }
function anySolo() { for (var i = 0; i < NV; i++) if (vals[KEYS[i] + 'so'] > 0.5) return true; return false; }
function voiceGain(k) { var s = anySolo(); if (vals[k + 'mu'] > 0.5 || (s && vals[k + 'so'] < 0.5)) return 0; var t = vals[k + 'lv'] / 80; return t * t; }
function gains(i) { if (i < 0) return; var k = KEYS[i], gn = voiceGain(k), a = (vals[k + 'pn'] / 50 + 1) * Math.PI / 4; outlet(0, k + 'gl', gn * Math.cos(a)); outlet(0, k + 'gr', gn * Math.sin(a)); }
function gainsAll() { for (var i = 0; i < NV; i++) gains(i); }
/** set a Live parameter (through its object, so Live records automation and undo) */
function setVal(k, v) {
  var p = spec[k]; v = p.type === 'enum' ? Math.max(0, Math.min(p.e.length - 1, Math.round(v))) : Math.max(p.min, Math.min(p.max, v));
  if (p.unit === 'int') v = Math.round(v);
  var obj = PATCHER ? PATCHER.getnamed('g_' + k) : null;
  if (obj) obj.message('float', v); else { vals[k] = v; forward(p); changed(k); }
  dirty = true;
}
// ---- striking a voice: velocity, then the trigger count + 1 (read back: the engine's sequencer counts too) ----
function strike(i, vel) {
  if (!buf.vtab) return;
  var b = i * D.VT_STRIDE, t = buf.vtab.peek(1, b + 1, 1); t = Array.isArray(t) ? t[0] : t;
  buf.vtab.poke(1, b, vel); buf.vtab.poke(1, b + 1, (t | 0) + 1); noteFlash = 1; padHit[i] = 0.55 + 0.45 * vel; dirty = true;
}
// the scope's window, seconds: as long as this voice rings at its DECAY, so the wave fills the screen as you hear it
var SC_SHORT = [0.24, 0.1, 0.18, 0.16, 0.14, 0.08, 0.07, 0.06, 0.025, 0.025, 0.1, 0.07, 0.1, 0.4, 0.12, 0.035];
var SC_LONG = [1.3, 0.45, 0.8, 0.7, 0.6, 0.4, 0.35, 0.3, 0.1, 0.1, 0.5, 0.25, 0.6, 1.6, 0.8, 0.15];
function scopeWindow(i) { var d = vals[KEYS[i] + 'dc'] / 100; return SC_SHORT[i] + (SC_LONG[i] - SC_SHORT[i]) * d * d; }
function setScopeWindow() { outlet(0, 'scdiv', Math.max(1, Math.round((scopeWindow(sel) * (eng.fs || 48000)) / D.SCOPE_LEN))); }
function selectVoice(i) { var was = sel; sel = i; outlet(0, 'sel', i); setScopeWindow(); if (was !== i) { scValid = false; scFull = false; } dirty = true; }
function midinote(n, v) {
  if (v <= 0) return;
  var i = NOTE_MAPS[Math.round(vals.map)].indexOf(n); if (i < 0) return;
  strike(i, v / 127);
}

// ==== help ==============================================================================================
var lastInfo = '';
var INFO_K = { tu: 'Tuning: ±7 semitones (hats and cymbal: their filters; METAL tunes the shared oscillators).', dr: 'Saturation of this voice alone, level kept about the same.', lv: 'The voice\'s level.', pn: 'Where the voice sits, left to right.',
  sd: 'How much of the voice goes to the delay.', sr: 'How much of the voice goes to the reverb.', mu: 'Mute this voice (its tail stops too).', so: 'Solo: only soloed voices are heard.' };
var INFO = { mtune: 'Tunes the six oscillators behind the hats and the cymbal: a different metal.', chkon: 'The closed hat cuts the open hat, as on the machine.', vsens: 'How much velocity and accent move a voice: 0 = every hit alike.', age: 'A machine that has lived: each hit a touch different in pitch and decay.',
  map: 'PADS: a Drum Rack\'s 16 pads from C1, in the order of the pads here. GM: the General MIDI drum notes.', dlydiv: 'The echo\'s note value (D = dotted, T = triplet), in time with Live.', dlyfb: 'How many echoes.', dlytone: 'Darker or brighter echoes.', dlyret: 'How loud the echoes return.', dlypp: 'Echoes bounce left and right.',
  revsize: 'The reverb\'s length.', revdamp: 'How soon the highs fade.', revret: 'How loud the reverb returns.', drvon: 'Saturation on the whole kit.', drv: 'How hard it is pushed.', drvtone: 'Its brightness.', cmpon: 'A bus compressor that makes the kit one thing.', cmp: 'How much it holds the kit together.', cmprel: 'How soon it lets go: short pumps, long glues.',
  lofon: 'An old sampler: fewer bits, a lower rate.', lofbits: 'Fewer bits, more grit.', lofrate: 'A lower sample rate, more aliasing.', vol: 'Output level (50 % = 0 dB).', seqon: 'The internal sequencer. MIDI notes always play too.', swing: 'Delays every second 16th.', accv: 'How much louder an accented step is.', flam: 'The time between a flam\'s two hits.' };
function infoFor(k) { var m = /^(..)(tu|to|dc|sn|dr|lv|pn|sd|sr|mu|so)$/.exec(k); if (!m) return INFO[k] || ''; if (INFO_K[m[2]]) return INFO_K[m[2]]; var kn = KNOB_NAMES[m[1]][m[2]]; return kn === 'DECAY' ? 'How long the voice rings.' : kn === 'TONE' ? 'The voice\'s colour: darker to brighter.' : kn === 'CLICK' ? 'The beater\'s attack on the kick, and how bright it is.' : kn === 'PUNCH' ? 'How far and how long the pitch falls at the start.' : kn === 'SNAPPY' ? 'The snare wires: the noise level.' : kn === 'NOISE' ? 'The dirt in the attack of a tom.' : kn === 'SLAP' ? 'The hand on the skin: the attack of a conga.' : kn === 'HARD' ? 'How hard it is driven: from wood to crack.' : kn === 'SPREAD' ? 'The time between the claps.' : kn === 'LENGTH' ? 'How long the shake holds.' : kn === 'RING' ? 'How much of the long second decay you hear.' : 'The stick\'s attack on the metal.'; }
function setInfo(id) {
  var k = !id ? '' : /^(k|sw|st|fd):/.test(id) ? id.split(':')[1] : '';
  var sq = id && (id.indexOf('p:') === 0 || id.indexOf('br:') === 0) ? BANK_INFO : page === 4 ? seqInfo(id) : null;
  var t = sq ? sq : spec[k] ? [spec[k].n, infoFor(k)] : /^pad:/.test(id || '') ? [VOICE_NAMES[+id.split(':')[1]], 'Click: choose this voice and hear it (higher on the pad = harder). Its knobs are on KIT and VOICE.'] : /^page:/.test(id || '') ? ['Pages', 'KIT: every voice\'s main knobs. VOICE: all of the chosen voice. MIX: levels, pans, mutes, solos. FX: the sends and the master bus. SEQ: the generator and the pattern.'] : ['STS-808', 'Drag knobs (Shift = fine, double-click = reset). Pads play and choose a voice. The logo opens the About screen.'];
  if (t[0] + t[1] === lastInfo) return; lastInfo = t[0] + t[1];
  try { box.message('annotation_name', t[0]); box.message('annotation', t[1]); } catch (e) { }
}

// ==== animation state ====================================================================================
var W = 1477, H = 169, dirty = true, R = [], hover = null, drag = null, page = 0;
var shown = {}; PARAMS.forEach(function (p) { shown[p.k] = p.init; });
var eng = { lvl: [], fs: 48000, l: 0, r: 0, gr: 1, scpos: D.SCOPE_LEN }, scope = [], padLit = [], padHit = [], padPrev = [];
for (var i0 = 0; i0 < NV; i0++) { eng.lvl[i0] = 0; padLit[i0] = 0; padHit[i0] = 0; padPrev[i0] = 0; }
var paintMs = 0, paintEnd = 0, diagN = 0, diagFrames = 0, diagT = 0, noteFlash = 0, overlay = { text: '', label: '', a: 0 }, about = false, scValid = false, scFull = false, scPeak = 0.05, scAge = 0, scFlash = 0, lastScn = 0, lastMeter = [0, 0];
function readEngine() {
  if (!buf.meter) return;
  var h = buf.meter.peek(1, 0, D.SCOPE + D.SCOPE_LEN * 2); if (!Array.isArray(h)) return;
  for (var i = 0; i < NV; i++) eng.lvl[i] = h[D.M_VOICE + i];
  if (h[D.M_FS] && h[D.M_FS] !== eng.fs) { eng.fs = h[D.M_FS]; selectVoice(sel); }
  eng.l = h[D.M_L]; eng.r = h[D.M_R]; eng.gr = h[D.M_GR] || 1; eng.scpos = h[D.M_SCPOS];
  // a new strike: the flash comes at once; the last hit's shape stays on screen while the new one writes over it
  if (h[D.M_SCN] !== lastScn) { lastScn = h[D.M_SCN]; scValid = true; scAge = 0; scFlash = 1; }
  scope = h.slice(D.SCOPE);
  if (scValid) {
    if (eng.scpos >= D.SCOPE_LEN) { scFull = true; scAge++; }
    // the scale: the loudest of what is on screen, so the shape keeps its size from hit to hit
    var count = (scFull ? D.SCOPE_LEN : Math.min(D.SCOPE_LEN, Math.round(eng.scpos))) * 2, pk = 0.02;
    for (var q = 0; q < count; q++) { var av = scope[q] < 0 ? -scope[q] : scope[q]; if (av > pk) pk = av; }
    scPeak = pk;
  }
  readSeq(h);
}
function tick() {
  readEngine();
  var moving = false, act = false;
  PARAMS.forEach(function (p) { var d = vals[p.k] - shown[p.k], span = p.type === 'enum' ? 1 : p.max - p.min; if (Math.abs(d) > 1e-3 * span) { shown[p.k] += d * 0.38; moving = true; } else shown[p.k] = vals[p.k]; });
  for (var i = 0; i < NV; i++) {
    var t = Math.min(1, eng.lvl[i] * 2.2); padLit[i] = Math.max(t, padLit[i] * 0.8);
    // a rise in the voice's level is a strike: a flash as bright as the hit, which falls fast; the ringing stays a soft glow
    if (t > padPrev[i] + 0.05) padHit[i] = Math.max(padHit[i], 0.55 + 0.45 * Math.min(1, t * 1.4)); padPrev[i] = t;
    padHit[i] = padHit[i] > 0.01 ? padHit[i] * 0.74 : 0;
    if (padLit[i] > 0.004 || padHit[i] > 0) act = true; else padLit[i] = 0;
  }
  if (noteFlash > 0.004) { noteFlash *= 0.86; moving = true; } else noteFlash = 0;
  if (!drag && overlay.a > 0.004) { overlay.a *= 0.9; moving = true; } else if (!drag) overlay.a = 0;
  if (seqTick()) moving = true;
  if (typeof fxTick === 'function') fxTick();
  if (scFlash > 0.01) scFlash *= 0.7; else scFlash = 0;
  var ml = meterPx(eng.l), mr = meterPx(eng.r), mch = ml !== lastMeter[0] || mr !== lastMeter[1]; lastMeter[0] = ml; lastMeter[1] = mr;
  if (act || mch || scFlash > 0 || (scValid && (eng.scpos < D.SCOPE_LEN || scAge < 14))) { spin += 0.006; moving = true; }
  if (moving) dirty = true;
  var now = Date.now();
  if (dirty && now - paintEnd >= Math.min(200, paintMs * 1.5)) { dirty = false; mgraphics.redraw(); }
  // for the first loads: how long a frame really takes in Live, a few lines in its log, then silence
  if (diagN < 4 && diagFrames > 8 && now - diagT > 3000) { diagN++; var fps = (diagFrames * 1000) / (now - diagT); try { error('STS-808 diag · page ' + PAGES[page] + ' · paint ' + paintMs.toFixed(1) + ' ms · ' + fps.toFixed(0) + ' fps\n'); } catch (e) { } diagFrames = 0; diagT = now; } else if (diagFrames <= 8 && now - diagT > 3000) { diagFrames = 0; diagT = now; }
}
var task = new Task(tick, this); task.interval = 30; task.repeat();

// ==== formatting ========================================================================================
function db(gn) { if (gn < 0.0005) return '−∞ dB'; var d = 20 * Math.log(gn) / Math.LN10; return (d > 0.05 ? '+' : d < -0.05 ? '−' : '') + Math.abs(d).toFixed(1) + ' dB'; }
function fmt(k, v) {
  var p = spec[k];
  if (p.type === 'enum') return p.e[Math.round(v)];
  if (p.unit === 'st') { var st = v * 0.14; return (st > 0.04 ? '+' : st < -0.04 ? '−' : '') + Math.abs(st).toFixed(1) + ' st'; }
  if (p.unit === 'pan') return Math.abs(v) < 0.5 ? 'C' : (v < 0 ? 'L ' : 'R ') + Math.round(Math.abs(v) * 2);
  if (p.unit === 'ms') return Math.round(v) + ' ms';
  if (/^..lv$/.test(k)) { var t = v / 80; return db(t * t); }
  if (k === 'vol') return db(v / 50);
  if (k === 'dlyret' || k === 'revret') return Math.round(v * 2) + '%';
  if (p.unit === 'int') return '' + Math.round(v);
  if (p.unit === 'float') return v.toFixed(1);
  return Math.round(v) + '%';
}

// ==== controls (the family's grid: big knobs r 20 on row A, small r 12.5 on row B, labels at y 100 / 156) ====
var LABEL_A = 100, LABEL_B = 156, RULE_Y = 108.5, SX = 350, SW = 220, SMALL = 12.5, PX = 614;
function cyA(r) { return LABEL_A - 15 - r; }
function cyB(r) { return LABEL_B - 15 - r; }
function section(x, w, name, col) { stsSection(x, w, name, col); }
function rowRule(x, w) { g.new_path(); g.move_to(x + 14, RULE_Y); g.line_to(x + w - 14, RULE_Y); rgba([1, 1, 1], 0.05); g.set_line_width(1); g.stroke(); }
function led(cx, cy, on, col) { stsLed(cx, cy, on, col); }
function keyFace(x, y, w, h, on, col, hot) { stsKey(x, y, w, h, on, col, hot); }
function ledSwitch(id, x, y, w, label, on, col, key) {
  var hot = hover === id, h = 16; R.push({ id: id, kind: 'toggle', extra: key, x: x, y: y, w: w, h: h });
  keyFace(x, y, w, h, on, col, hot); led(x + 8.5, y + h / 2, on, col);
  text(label, x + 16 + (w - 20) / 2, y + 11, F_BOLD, 7.5, on ? INK : DIM, 1, 0.5, 0.8);
}
function switchWidth(label) { font(F_BOLD, 7.5); return Math.ceil(g.text_measure(label)[0] + label.length * 0.8 + 26); }
/** a stepped rotary switch: a tick per position (the current one lit), the setting written in the cap */
function rotarySwitch(id, cx, cy, r, n, v, cap, col, label, k) {
  var hot = hover === id || (drag && drag.id === id);
  R.push({ id: id, kind: 'step', k: k, x: cx - r - 7, y: cy - r - 7, w: 2 * r + 14, h: 2 * r + 24 });
  for (var i = 0; i < n; i++) {
    var a = A0 + (SWEEP * i) / (n - 1), tx = cx + Math.cos(a) * (r + 5), ty = cy + Math.sin(a) * (r + 5);
    if (i === v) { g.new_path(); g.arc(tx, ty, 3.6, 0, 2 * Math.PI); rgba(col, 0.25); g.fill(); }
    g.new_path(); g.arc(tx, ty, i === v ? 1.9 : 1.2, 0, 2 * Math.PI); rgba(i === v ? col : [1, 1, 1], i === v ? 1 : hot ? 0.36 : 0.22); g.fill();
  }
  g.new_path(); g.arc(cx, cy + 2, r + 1, 0, 2 * Math.PI); rgba([0, 0, 0], 0.45); g.fill();
  var rad = g.pattern_create_radial(cx - r * 0.35, cy - r * 0.5, r * 0.1, cx, cy, r * 1.05), hi = hot ? 0.31 : 0.25;
  rad.add_color_stop_rgba(0, hi, hi + 0.01, hi + 0.04, 1); rad.add_color_stop_rgba(0.6, 0.13, 0.135, 0.155, 1); rad.add_color_stop_rgba(1, 0.08, 0.085, 0.095, 1);
  g.new_path(); g.arc(cx, cy, r, 0, 2 * Math.PI); g.set_source(rad); g.fill();
  text(cap, cx, cy + 2.8, F_BOLD, 7.5, col, 1, 0.5, 0);
  text(label, cx, cy + r + 15, F_BOLD, 7.5, DIM, 1, 0.5, 1.2);
}

// ==== the pads: sixteen, in two rows; each lights with its voice, a click chooses it and plays it ========================
function padPanel() {
  section(6, 338, ''); logo(16, 9, '808');
  // (the sequencer is switched in the SEQ header, as on every STS device; the SEQ tab pulses while it runs)
  var px = 14, py = 34, pw = 38.5, ph = 61, gap = 2.5;
  for (var i = 0; i < NV; i++) { var c = i % 8, ro = Math.floor(i / 8); pad(i, px + c * (pw + gap), py + ro * (ph + gap), pw, ph); }
}
var PAD_WORDS = ['KICK', 'SNARE', 'TOM', 'TOM', 'TOM', 'CONGA', 'CONGA', 'CONGA', 'RIM', 'CLAVES', 'CLAP', 'SHAKER', 'BELL', 'CYMBAL', 'OPEN', 'CLOSED'];
/** a pad as an analog drum-machine key: its tag and a round LED on the panel, a hard plastic cap in its group's colour
 *  (lit from above, a shadow under it; struck, it goes down a little and the LED flares), the voice's name under it */
function pad(i, x, y, w, h) {
  var id = 'pad:' + i, hot = hover === id, isSel = sel === i, k = KEYS[i], col = VCOL[i], muted = voiceGain(k) === 0, soloed = vals[k + 'so'] > 0.5, cx = x + w / 2;
  var b = muted ? 0 : padHit[i], ring = muted ? 0 : Math.pow(padLit[i], 1.2), gl = Math.max(b, ring);
  R.push({ id: id, kind: 'pad', i: i, x: x, y: y, w: w, h: h });
  // the tag and the LED, printed on the panel
  text(VOICE_TAGS[i], cx - 5, y + 9, F_BOLD, 7.5, muted ? FAINT : isSel ? col : DIM, 1, 0.5, 0.6);
  stsLed(cx + 9, y + 6.4, !muted && (gl > 0.05 || isSel), gl > 0.05 ? mix(col, [1, 1, 1], 0.25 * b) : col);
  if (!muted && gl > 0.05) { g.new_path(); g.arc(cx + 9, y + 6.4, 2.6, 0, 2 * Math.PI); rgba(mix(col, [1, 1, 1], 0.5), 0.35 + 0.65 * gl); g.fill(); }
  // the cap: shadow, body (pressed: lower and darker), the light on its top face, the selected rim
  var ky = y + 14 + 1.6 * b, kh = 32, kx = x + 3, kw = w - 6, cap = muted ? [0.2, 0.2, 0.21] : mix(col, [0.16, 0.15, 0.15], 0.38), r = 3.5;
  rr(kx, y + 14 + 3, kw, kh, r); rgba([0, 0, 0], 0.6 - 0.3 * b); g.fill();
  rr(kx, ky, kw, kh, r); vgrad(ky, ky + kh, [[0, mix(cap, [1, 1, 1], hot ? 0.2 : 0.12), 1], [0.55, cap, 1], [1, mix(cap, [0, 0, 0], 0.35 + 0.15 * b), 1]]); g.fill();
  rr(kx + 1.5, ky + 1.2, kw - 3, 2, 1); rgba([1, 1, 1], muted ? 0.08 : 0.28 - 0.12 * b); g.fill();
  if (b > 0.02) { rr(kx, ky, kw, kh, r); rgba(mix(col, [1, 1, 1], 0.35), 0.35 * b); g.fill(); }
  if (isSel) { rr(kx - 1.5, ky - 1.5, kw + 3, kh + 3, r + 1.5); rgba(mix(col, [1, 1, 1], 0.2), 0.95); g.set_line_width(1.2); g.stroke(); }
  // the name, printed under the key
  text(fit(PAD_WORDS[i], w - 2, F_BOLD, 7.5, 0.3), cx, y + h - 6, F_BOLD, 7.5, muted ? FAINT : gl > 0.12 ? INK : isSel ? mix(col, INK, 0.45) : DIM, muted ? 0.7 : 1, 0.5, 0.3);
  // muted, soloed: a small badge in the corner
  if (soloed || vals[k + 'mu'] > 0.5) { var bc = soloed ? YELLOW : ORANGE; g.new_path(); g.arc(x + w - 7, y + 24, 5, 0, 2 * Math.PI); rgba(bc, soloed ? 1 : 0.85); g.fill(); text(soloed ? 'S' : 'M', x + w - 7, y + 26.7, F_BOLD, 7.5, ON_ACCENT, 1, 0.5, 0); }
}

// ==== the display: the chosen voice's level since it was struck, the name, the outputs ===================================
function screen() {
  var x = SX, y = 6, w = SW, h = 157, col = VCOL[sel];
  rr(x, y, w, h, 7); vgrad(y, y + h, [[0, [0.05, 0.035, 0.035], 1], [1, [0.028, 0.02, 0.02], 1]]); g.fill();
  var px = x + 8, pw = w - 16, py = y + 46, ph = 84, mid = py + ph / 2;
  text(VOICE_NAMES[sel].toUpperCase(), x + 12, y + 41, F_LIGHT, 13.5, INK, 0.95, 0, 0.5);
  text(VOICE_TAGS[sel], x + w - 12, y + 40.5, F_BOLD, 9.5, col, 1, 1, 0.5);
  if (scFlash > 0.01) { var sg = g.pattern_create_radial(px + pw * 0.2, mid, 1, px + pw * 0.2, mid, pw * 0.8); sg.add_color_stop_rgba(0, col[0], col[1], col[2], 0.5 * scFlash); sg.add_color_stop_rgba(1, col[0], col[1], col[2], 0); rr(px, py, pw, ph, 5); g.set_source(sg); g.fill(); }
  if (scValid) hitBars(px, pw, mid, ph / 2 - 5, col); else text('PLAY A PAD', px + pw / 2, mid + 3, F_BOLD, 7.5, FAINT, 1, 0.5, 1.6);
  // the outputs: a slim bar each side
  meterBar(x + 8, y + h - 21, w - 16, 3, eng.l); meterBar(x + 8, y + h - 14, w - 16, 3, eng.r);
  presetBar(x, y, w);
  if (overlay.a > 0.01) {
    font(F_MED, 12); var tw = g.text_measure(overlay.text)[0]; font(F_BOLD, 7.5); var lw = g.text_measure(overlay.label)[0] + overlay.label.length * 1.2;
    var ow = Math.min(w - 12, Math.max(tw, lw) + 26), ox = x + (w - ow) / 2, oy = py + ph * 0.5 - 17;
    rr(ox, oy, ow, 34, 8); rgba([0.045, 0.03, 0.03], 0.88 * overlay.a); g.fill(); rr(ox + 0.5, oy + 0.5, ow - 1, 33, 8); rgba(ACCENT, 0.35 * overlay.a); g.set_line_width(1); g.stroke();
    text(fit(overlay.label, ow - 10, F_BOLD, 7.5, 1.2), x + w / 2, oy + 12, F_BOLD, 7.5, DIM, overlay.a, 0.5, 1.2); text(fit(overlay.text, ow - 10, F_MED, 12, 0.2), x + w / 2, oy + 27, F_MED, 12, ACCENT, overlay.a, 0.5, 0.2);
  }
  if (browse) browser(x, y, w, h);
  if (about) aboutPanel(x, y, w, h);
}
/** the hit drawn the way the family's screens draw a wave (STS-MINI, STS-SQ80): a faint centre line, the wave's
 *  upper and lower edges (the scope's max and min) filled to the centre with the accent's glassy gradient and edged
 *  with the kit's glow line; the part not yet sounded stays dim (the last hit's shape until this one writes over it) */
var WAVE_PITCH = 2;
/** the wave at one column: the scope's larger excursion there (max or min, with its sign), scaled to the hit's peak */
function waveAt(b, nb) {
  var a0 = Math.floor((b * D.SCOPE_LEN) / nb), a1 = Math.max(a0 + 1, Math.floor(((b + 1) * D.SCOPE_LEN) / nb)), m = 0;
  for (var j = a0; j < a1; j++) { var lo = scope[j * 2], hi = scope[j * 2 + 1]; if (Math.abs(hi) > Math.abs(m)) m = hi; if (Math.abs(lo) > Math.abs(m)) m = lo; }
  var r = Math.min(1, Math.abs(m) / scPeak); return (m < 0 ? -1 : 1) * Math.pow(r, 0.8);
}
function wavePath(x0, from, to, mid, span, e) { g.new_path(); for (var b = from; b < to; b++) { var yy = mid - e[b] * span; if (b > from) g.line_to(x0 + b * WAVE_PITCH, yy); else g.move_to(x0 + b * WAVE_PITCH, yy); } }
function hitBars(px, pw, mid, span, col) {
  var nb = Math.floor((pw - 6) / WAVE_PITCH), x0 = Math.round(px + 3), ym = Math.round(mid) + 0.5, sweeping = eng.scpos < D.SCOPE_LEN;
  var done = sweeping ? Math.min(nb, Math.ceil((eng.scpos / D.SCOPE_LEN) * nb)) : nb, e = [];
  for (var b = 0; b < nb; b++) e.push(waveAt(b, nb));
  g.new_path(); g.move_to(px + 2, ym); g.line_to(px + pw - 2, ym); rgba([1, 1, 1], 0.07); g.set_line_width(1); g.stroke();
  var fill = function (from, to, a) { wavePath(x0, from, to, ym, span, e); g.line_to(x0 + (to - 1) * WAVE_PITCH, ym); g.line_to(x0 + from * WAVE_PITCH, ym); g.close_path();
    vgrad(ym - span, ym + span, [[0, col, 0.32 * a], [0.5, col, 0.06 * a], [1, col, 0.32 * a]]); g.fill(); };
  g.set_line_join('round');
  if (scFull && done < nb - 1) { fill(done, nb, 0.4); wavePath(x0, done, nb, ym, span, e); rgba(col, 0.25); g.set_line_width(1); g.stroke(); }
  if (done > 1) { var a = Math.min(1.3, (sweeping ? 1 : 0.8 + 0.2 * Math.max(0, 1 - scAge / 14)) + 0.3 * scFlash); fill(0, done, a); wavePath(x0, 0, done, ym, span, e); glowStroke(mix(col, [1, 1, 1], 0.15), Math.min(1, 0.95 * a), 1.6); }
  if (sweeping && done < nb) { g.new_path(); g.rectangle(x0 + done * WAVE_PITCH - 1, ym - span, 1, span * 2); rgba(INK, 0.85); g.fill(); }
}
function levelT(v) { return clamp01(((v > 0.00001 ? 20 * Math.log(v) / Math.LN10 : -80) + 48) / 48); }
function meterPx(v) { return Math.round(levelT(v) * (SW - 16)); }
function meterBar(x, y, w, h, v) {
  var t = levelT(v);
  g.new_path(); g.rectangle(x, y, w, h); rgba([1, 1, 1], 0.055); g.fill();
  if (t > 0.005) { g.new_path(); g.rectangle(x, y, Math.round(w * t), h); var p = g.pattern_create_linear(x, 0, x + w, 0); p.add_color_stop_rgba(0, 1, 0.74, 0.32, 0.9); p.add_color_stop_rgba(0.72, 1, 0.56, 0.2, 1); p.add_color_stop_rgba(1, 1, 0.22, 0.17, 1); g.set_source(p); g.fill(); }
}
function aboutPanel(x, y, w, h) {
  R.push({ id: 'a:bg', kind: 'about', x: x, y: y, w: w, h: h });
  rr(x, y, w, h, 7); vgrad(y, y + h, [[0, [0.055, 0.04, 0.04], 1], [1, [0.03, 0.022, 0.022], 1]]); g.fill();
  stsMark(x + 28, y + 21, 28, 0); markFill(x + 28, y + 21, 28); g.fill();
  var w1 = text('STS', x + 50, y + 27, F_LIGHT, 16, INK, 0.95, 0, 1.2); rr(x + 52 + w1, y + 19.8, 6, 2.4, 1.2); rgba(ACCENT, 0.9); g.fill();
  text('808', x + 60 + w1, y + 27, F_BOLD, 16, ACCENT, 1, 0, 1.4); text('v' + VERSION, x + w - 14, y + 27, F_MED, 8, DIM, 1, 1, 0.4);
  text('ANALOG-STYLE DRUM MACHINE', x + 14, y + 47, F_BOLD, 7.5, DIM, 1, 0, 0.8);
  [['PADS', 'click to choose and play a voice'], ['KIT', 'the main knobs of all sixteen'], ['VOICE', 'everything about the chosen one'], ['SEQ', 'generate, draw, send to a clip'], ['MIDI', 'pads from C1, or General MIDI']].forEach(function (l, i) {
    var ly = y + 64 + i * 13; text(l[0], x + 14, ly, F_BOLD, 7.5, ACCENT, 0.9, 0, 0.6); text(fit(l[1], w - 70, F_MED, 7.5, 0), x + 58, ly, F_MED, 7.5, INK, 0.85, 0, 0); });
  text(fit('© 2026 STS LABS BY STEREOTAPE SYNDICATE', w - 20, F_BOLD, 7.5, 0.3), x + w / 2, y + h - 8, F_BOLD, 7.5, FAINT, 1, 0.5, 0.3);
}

// ==== the pages ===========================================================================================
var PAGES = ['KIT', 'VOICE', 'MIX', 'FX', 'SEQ'];
function pageTabs(x, w) { stsPageTabs(x, w, PAGES, 4, vals.seqon > 0.5); }
// KIT: every voice's two main knobs, in the machine's order, grouped
var KIT_CW = 52;
function kitPage() {
  var x = PX;
  GROUPS.forEach(function (gr) {
    var w = gr.v.length * KIT_CW; section(x, w, gr.n, gr.c);
    gr.v.forEach(function (i, j) {
      var k = KEYS[i], cx = x + (j + 0.5) * KIT_CW, ks = KIT_KNOBS[k], isSel = sel === i, id = 'tag:' + i, hot = hover === id, lit = padLit[i];
      R.push({ id: id, kind: 'tag', i: i, x: cx - KIT_CW / 2 + 2, y: 33, w: KIT_CW - 4, h: 14 });
      if (isSel || lit > 0.02) { rr(cx - 15, 35, 30, 12, 6); rgba(gr.c, isSel ? 0.9 : 0.5 * lit); g.fill(); } else if (hot) { rr(cx - 15, 35, 30, 12, 6); rgba([1, 1, 1], 0.08); g.fill(); }
      text(VOICE_TAGS[i], cx, 44, F_BOLD, 8, isSel ? ON_ACCENT : lit > 0.3 ? INK : hot ? INK : DIM, 1, 0.5, 0.6);
      knob(k + ks[0], cx, 72, 16, ks[0] === 'tu' ? 'TUNE' : KNOB_NAMES[k][ks[0]], gr.c);
      knob(k + ks[1], cx, cyB(SMALL), SMALL, ks[1] === 'tu' ? 'TUNE' : KNOB_NAMES[k][ks[1]], gr.c);
    });
    rowRule(x, w);
    x += w + 6;
  });
}
// VOICE: all of the chosen voice, its output and sends, and the machine's own settings
function voicePage() {
  var k = KEYS[sel], kn = KNOB_NAMES[k], col = VCOL[sel], x = PX, w = 372, c = function (j) { return x + 50 + j * 91; };
  section(x, w, '');
  R.push({ id: 'v:prev', kind: 'vstep', d: -1, x: x + 8, y: 9, w: 20, h: 20 }, { id: 'v:next', kind: 'vstep', d: 1, x: x + w - 28, y: 9, w: 20, h: 20 });
  chevron(x + 18, 19.5, -1, hover === 'v:prev'); chevron(x + w - 18, 19.5, 1, hover === 'v:next');
  text(VOICE_NAMES[sel].toUpperCase(), x + w / 2, 23, F_BOLD, 10, col, 1, 0.5, 1.6);
  knob(k + 'tu', c(0), cyA(20), 20, 'TUNE', col); knob(k + 'to', c(1), cyA(20), 20, kn.to, col); knob(k + 'dc', c(2), cyA(20), 20, kn.dc, col); knob(k + 'sn', c(3), cyA(20), 20, kn.sn, col);
  rowRule(x, w);
  knob(k + 'dr', c(0), cyB(SMALL), SMALL, 'DRIVE', ORANGE);
  pill('v:init', c(1) - 26, 123, 52, 17, 'RESET', false, col, 'button', null, 7.5);
  pill('v:play', c(2) + 6, 123, 110, 17, 'PLAY', false, col, 'button', null, 7.5);
  x += w + 6; w = 150; section(x, w, 'OUTPUT');
  knob(k + 'lv', x + 44, cyA(20), 20, 'LEVEL', AMBER); knob(k + 'pn', x + 106, cyA(20), 20, 'PAN', AMBER); rowRule(x, w);
  var mw = 58; ledSwitch('sw:' + k + 'mu', x + 14, 123, mw, 'MUTE', vals[k + 'mu'] > 0.5, ORANGE, k + 'mu'); ledSwitch('sw:' + k + 'so', x + w - 14 - mw, 123, mw, 'SOLO', vals[k + 'so'] > 0.5, YELLOW, k + 'so');
  x += w + 6; w = 150; section(x, w, 'SENDS');
  knob(k + 'sd', x + 44, cyA(20), 20, 'DELAY', IVORY); knob(k + 'sr', x + 106, cyA(20), 20, 'REVERB', IVORY); rowRule(x, w);
  text('THE SENDS\' SETTINGS', x + w / 2, 128, F_BOLD, 7.5, FAINT, 1, 0.5, 0.8); text('ARE ON PAGE FX', x + w / 2, 140, F_BOLD, 7.5, FAINT, 1, 0.5, 0.8);
  x += w + 6; w = 167; section(x, w, 'MACHINE');
  knob('vsens', x + 46, cyA(18), 18, 'VELOCITY', AMBER); knob('age', x + 120, cyA(18), 18, 'AGE', AMBER); rowRule(x, w);
  knob('mtune', x + 32, cyB(SMALL), SMALL, 'METAL', YELLOW);
  var cw = 64; ledSwitch('sw:chkon', x + 66, 116, cw + 26, 'HAT CHOKE', vals.chkon > 0.5, YELLOW, 'chkon');
  segmented('sw:map', 'map', x + 66, 137, cw + 26, 16, ['PADS', 'GM'], AMBER);
}
// MIX: sixteen strips
function mixPage() {
  var x = PX, w = 857, cw = 53.5; section(x, w, '');
  for (var i = 0; i < NV; i++) {
    var k = KEYS[i], cx = x + (i + 0.5) * cw, col = VCOL[i], id = 'tag:' + i, isSel = sel === i, hot = hover === id, lit = padLit[i];
    R.push({ id: id, kind: 'tag', i: i, x: cx - 22, y: 10, w: 44, h: 18 });
    if (isSel) { rr(cx - 15, 13, 30, 13, 6.5); rgba(col, 0.9); g.fill(); } else if (hot) { rr(cx - 15, 13, 30, 13, 6.5); rgba([1, 1, 1], 0.08); g.fill(); }
    text(VOICE_TAGS[i], cx, 22.5, F_BOLD, 8, isSel ? ON_ACCENT : hot || lit > 0.3 ? INK : DIM, 1, 0.5, 0.6);
    knob(k + 'pn', cx, 46, 8.5, 'PAN', col, true);
    fader(k + 'lv', cx, 62, 76, col, i);
    miniKey('sw:' + k + 'mu', cx - 20, 143, 19, 'M', vals[k + 'mu'] > 0.5, ORANGE, k + 'mu');
    miniKey('sw:' + k + 'so', cx + 1, 143, 19, 'S', vals[k + 'so'] > 0.5, YELLOW, k + 'so');
    if (i && GROUPS.some(function (gr) { return gr.v[0] === i; })) { g.new_path(); g.move_to(x + i * cw + 0.5, 36); g.line_to(x + i * cw + 0.5, 158); rgba([1, 1, 1], 0.06); g.set_line_width(1); g.stroke(); }
  }
}
function miniKey(id, x, y, w, label, on, col, key) {
  var hot = hover === id; R.push({ id: id, kind: 'toggle', extra: key, x: x, y: y, w: w, h: 15 });
  rr(x, y, w, 15, 4); if (on) { vgrad(y, y + 15, [[0, col, 1], [1, mix(col, [0, 0, 0], 0.18), 1]]); g.fill(); } else { rgba([1, 1, 1], hot ? 0.12 : 0.06); g.fill(); }
  text(label, x + w / 2, y + 10.8, F_BOLD, 7.5, on ? ON_ACCENT : hot ? INK : DIM, 1, 0.5, 0);
}
/** a fader whose slot lights with the voice's level */
function fader(k, cx, y, h, col, i) {
  var id = 'fd:' + k, hot = hover === id || (drag && drag.id === id), p = spec[k], t = clamp01((shown[k] - p.min) / (p.max - p.min)), sw = 7;
  R.push({ id: id, kind: 'fader', k: k, x: cx - 14, y: y - 6, w: 28, h: h + 12, fy: y, fh: h });
  rr(cx - sw / 2, y, sw, h, 3.5); rgba([0, 0, 0], 0.5); g.fill();
  var d = eng.lvl[i] > 0.00001 ? 20 * Math.log(eng.lvl[i]) / Math.LN10 : -80, m = clamp01((d + 48) / 48);
  if (m > 0.01) { rr(cx - sw / 2 + 1, y + h * (1 - m), sw - 2, h * m, 2.5); vgrad(y, y + h, [[0, mix(col, [1, 1, 1], 0.2), 1], [1, col, 0.55]]); g.fill(); }
  var ky = y + h * (1 - t), kw = 22, kh = 11;
  rr(cx - kw / 2, ky - kh / 2 + 1, kw, kh, 3); rgba([0, 0, 0], 0.5); g.fill();
  rr(cx - kw / 2, ky - kh / 2, kw, kh, 3); vgrad(ky - kh / 2, ky + kh / 2, [[0, hot ? [0.42, 0.42, 0.45] : [0.34, 0.34, 0.37], 1], [1, [0.15, 0.15, 0.17], 1]]); g.fill();
  g.new_path(); g.move_to(cx - kw / 2 + 3, ky + 0.5); g.line_to(cx + kw / 2 - 3, ky + 0.5); rgba(hot ? col : INK, 0.95); g.set_line_width(1.4); g.stroke();
  if (hot) text(fmt(k, vals[k]), cx + 13, ky + 3, F_MED, 7.5, col, 1, 0, 0);
}
// FX: the sends' settings and the master bus
function busPage() {
  var x = PX, w = 234; section(x, w, 'DELAY', IVORY);
  var dv = Math.round(vals.dlydiv); rotarySwitch('st:dlydiv', x + 46, cyA(20), 20, 8, dv, spec.dlydiv.e[dv], IVORY, 'TIME', 'dlydiv');
  knob('dlyfb', x + 117, cyA(20), 20, 'FEEDBACK', IVORY); knob('dlyret', x + 188, cyA(20), 20, 'RETURN', IVORY); rowRule(x, w);
  knob('dlytone', x + 46, cyB(SMALL), SMALL, 'TONE', IVORY); var pw = switchWidth('PING-PONG'); ledSwitch('sw:dlypp', x + 150 - pw / 2, 122, pw, 'PING-PONG', vals.dlypp > 0.5, IVORY, 'dlypp');
  x += w + 6; w = 150; section(x, w, 'REVERB', IVORY);
  knob('revsize', x + 44, cyA(20), 20, 'SIZE', IVORY); knob('revret', x + 106, cyA(20), 20, 'RETURN', IVORY); rowRule(x, w); knob('revdamp', x + 75, cyB(SMALL), SMALL, 'DAMP', IVORY);
  x += w + 6; fxPanel(x, 108, 'DRIVE', 'drvon', function (px2, w2) { knob('drv', px2 + 54, cyA(20), 20, 'DRIVE', ORANGE); knob('drvtone', px2 + 54, cyB(SMALL), SMALL, 'TONE', ORANGE); });
  x += 114; fxPanel(x, 108, 'GLUE', 'cmpon', function (px2, w2) { knob('cmp', px2 + 54, cyA(20), 20, 'AMOUNT', SIGNAL); knob('cmprel', px2 + 54, cyB(SMALL), SMALL, 'RELEASE', SIGNAL); });
  x += 114; fxPanel(x, 108, 'LO-FI', 'lofon', function (px2, w2) { knob('lofbits', px2 + 54, cyA(20), 20, 'BITS', AMBER); knob('lofrate', px2 + 54, cyB(SMALL), SMALL, 'RATE', AMBER); });
  x += 114; w = 113; section(x, w, 'OUTPUT', ACCENT);
  knob('vol', x + w / 2, cyA(20), 20, 'VOLUME', ACCENT); rowRule(x, w);
  var gr = eng.gr > 0 && vals.cmpon > 0.5 ? 20 * Math.log(eng.gr) / Math.LN10 : 0;
  text(vals.cmpon > 0.5 ? (gr >= 0 ? '+' : '−') + Math.abs(gr).toFixed(1) + ' dB' : '— dB', x + w / 2, 132, F_MED, 11, vals.cmpon > 0.5 ? ACCENT : FAINT, 1, 0.5, 0.2); text('GLUE GAIN', x + w / 2, 156, F_BOLD, 7.5, DIM, 1, 0.5, 1.2);
}
function paint() {
  var t0 = Date.now(); R = []; W = mgraphics.size[0]; H = mgraphics.size[1];
  vgrad(0, H, [[0, [0.09, 0.075, 0.08], 1], [1, [0.05, 0.04, 0.045], 1]]); g.rectangle(0, 0, W, H); g.fill();
  padPanel(); screen(); pageTabs(576, 32);
  if (page === 0) kitPage(); else if (page === 1) voicePage(); else if (page === 2) mixPage(); else if (page === 3) busPage(); else seqPage();
  paintEnd = Date.now(); paintMs = paintMs * 0.8 + (paintEnd - t0) * 0.2; diagFrames++;
}

// ==== mouse =============================================================================================
function hit(x, y) { for (var i = R.length - 1; i >= 0; i--) { var r = R[i]; if (x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h) return r; } return null; }
function regions() { return R; }
function showOverlay(label, value) { overlay.label = label; overlay.text = value; overlay.a = 1; }
function resetVoice(i) { var k = KEYS[i], init = FACTORY[0].presets[0].s; ['tu', 'to', 'dc', 'sn', 'dr', 'lv', 'pn', 'sd', 'sr'].forEach(function (s) { if (init[k + s] !== undefined) setVal(k + s, init[k + s]); }); showOverlay(VOICE_NAMES[i].toUpperCase(), 'back to the machine\'s own'); }
function onclick(x, y, but, cmd, shiftKey) {
  var r = hit(x, y); drag = null;
  if (about && (!r || r.kind === 'about')) { about = false; dirty = true; return; }
  if (bankClick(r)) return;
  if (!r) return;
  if (page === 4 && seqClick(r, x, y, shiftKey)) return;
  if (r.id === 'logo') about = !about;
  else if (r.kind === 'pad') { selectVoice(r.i); strike(r.i, Math.max(0.35, Math.min(1, 1.12 - (y - r.y) / r.h))); }
  else if (r.kind === 'tag') { selectVoice(r.i); strike(r.i, 0.8); }
  else if (r.kind === 'vstep') selectVoice((sel + r.d + NV) % NV);
  else if (r.id === 'v:init') resetVoice(sel);
  else if (r.id === 'v:play') strike(sel, 0.85);
  else if (r.kind === 'knob') { drag = { id: r.id, k: r.k, y: y, v: vals[r.k] }; showOverlay(spec[r.k].n.toUpperCase(), fmt(r.k, vals[r.k])); }
  else if (r.kind === 'fader') { drag = { id: r.id, k: r.k, y: y, v: vals[r.k], fh: r.fh }; showOverlay(spec[r.k].n.toUpperCase(), fmt(r.k, vals[r.k])); }
  else if (r.kind === 'page') page = r.n;
  else if (r.kind === 'step' && r.k) stepDrag(r.id, y, spec[r.k].e.length, Math.round(vals[r.k]), function (v) { setVal(r.k, v); }, spec[r.k].n.toUpperCase(), function (v) { return spec[r.k].e[v]; }, true);
  else if (r.kind === 'seg') setVal(r.k, Math.min(r.n - 1, Math.floor(((x - r.x) / r.w) * r.n)));
  else if (r.kind === 'toggle') setVal(r.extra, vals[r.extra] > 0.5 ? 0 : 1);
  dirty = true;
}
/** dragging steps through positions (10 px each); a click without a drag advances one when `advance` */
function stepDrag(id, y, n, v, set, label, show, advance) { drag = { id: id, y: y, n: n, v: v, cur: v, set: set, label: label, show: show, advance: advance, step: true, moved: false }; showOverlay(label, show(v)); }
function ondrag(x, y, but, cmd, shiftKey) {
  if (!drag) return;
  if (page === 4 && seqDrag(x, y, but, shiftKey)) return;
  if (!but) { if (drag.step && drag.advance && !drag.moved) { var nx = (drag.v + 1) % drag.n; drag.set(nx); showOverlay(drag.label, drag.show(nx)); } drag = null; dirty = true; return; }
  if (drag.step) { var st = Math.round((drag.y - y) / 10); if (st) drag.moved = true; var nv = Math.max(0, Math.min(drag.n - 1, drag.v + st)); if (nv !== drag.cur) { drag.cur = nv; drag.set(nv); } showOverlay(drag.label, drag.show(nv)); return; }
  var p = spec[drag.k], v = drag.v + ((drag.y - y) / ((shiftKey ? 6 : 1) * (drag.fh || 150))) * (p.max - p.min);
  setVal(drag.k, v); showOverlay(p.n.toUpperCase(), fmt(drag.k, Math.max(p.min, Math.min(p.max, v))));
}
function ondblclick(x, y) { var r = hit(x, y); if (r && (r.kind === 'knob' || r.kind === 'fader')) { setVal(r.k, spec[r.k].init); showOverlay(spec[r.k].n.toUpperCase(), fmt(r.k, spec[r.k].init)); drag = null; } }
function onidle(x, y) { var r = hit(x, y), id = r ? r.id : null; if (id !== hover) { hover = id; dirty = true; setInfo(id); } }
function onidleout() { if (hover !== null) { hover = null; dirty = true; } }
function notifydeleted() { task.cancel(); listeners = []; }

//
// STS-808, page SEQ: the generator and the pattern (1–4 bars of 16 voices × 16 steps, every voice in view) — state,
// drawing, editing, SEND TO SLOT. Concatenated after the part before it into the same v8ui script. The engine plays the pattern
// itself, sample-accurate, from the buffer the brain writes. The pattern is saved with the Live set in a hidden pattr
// ("phrase", a blob parameter): it comes back through the inlet as `phrase <numbers…>`.
// A step: 0 off, 1 hit, 2 accent, 3 flam.

var NB = D.BARS, NS = D.STEPS, pat = [], editBar = 0, playBar = -1, seqFlash = [], seqCur = -1, follow = true;
function emptyBar() { var b = []; for (var v = 0; v < NV; v++) { var row = []; for (var i = 0; i < NS; i++) row.push(0); b.push(row); } return b; }
function cloneBar(b) { return b.map(function (r) { return r.slice(); }); }
// a new device's pattern: a plain house bar, so the first press of play means something
(function () { var first = D8Gen.generate({ style: 0, density: 0.3, fills: 0, bars: 1, seed: 8 }); for (var b = 0; b < NB; b++) pat.push(cloneBar(first.bars[0])); })();
for (var s0 = 0; s0 < NS; s0++) seqFlash.push(0);
function nBars() { return [1, 2, 4][Math.round(vals.bars)] || 1; }
function showBar(b) { editBar = Math.max(0, Math.min(NB - 1, b)); dirty = true; }
function patternChanged() { writePattern(); savePhrase(); dirty = true; }
/** the pattern into the engine's buffer: bar × voice × step */
function writePattern() { if (!buf.pat) return; var v = []; for (var b = 0; b < NB; b++) for (var k = 0; k < NV; k++) for (var i = 0; i < NS; i++) v.push(pat[b][k][i]); buf.pat.poke(1, 0, v); }
// ---- saved with the set: a format number, then every step ----
var PHRASE_FMT = 8;
function encodePhrase() { var a = [PHRASE_FMT]; for (var b = 0; b < NB; b++) for (var k = 0; k < NV; k++) for (var i = 0; i < NS; i++) a.push(pat[b][k][i]); return a; }
function decodePhrase(a) {
  if (!a || a[0] !== PHRASE_FMT || a.length < 1 + NB * NV * NS) return false;
  var o = 1; for (var b = 0; b < NB; b++) for (var k = 0; k < NV; k++) for (var i = 0; i < NS; i++) pat[b][k][i] = a[o++] | 0;
  return true;
}
function savePhrase() { var o = PATCHER ? PATCHER.getnamed('phrase') : null; if (o) { try { o.message('list', encodePhrase()); } catch (e) { } } }
function phrase() { if (decodePhrase(Array.prototype.slice.call(arguments).map(Number))) { writePattern(); dirty = true; } }
function loadSavedPhrase() { var o = PATCHER ? PATCHER.getnamed('phrase') : null; if (!o) return; try { var v = o.getvalueof(); if (Array.isArray(v) && decodePhrase(v.map(Number))) writePattern(); } catch (e) { } }
/** a whole pattern in (bars beyond it repeat it, so more BARS later plays it again) */
function loadPattern(bars) { for (var b = 0; b < NB; b++) pat[b] = cloneBar(bars[b % bars.length]); patternChanged(); }
function snap() { return pat.map(cloneBar); }
function setStep(v, i, val) { pat[editBar][v][i] = val; patternChanged(); }
/** for the tests */
var phraseApi = { get: function () { return pat; }, bar: function () { return editBar; }, show: showBar, load: loadPattern, encode: encodePhrase, decode: decodePhrase, scope: function () { return { valid: scValid, pos: eng.scpos, peak: scPeak }; } };

// ==== the generator ==============================================================================================
var gen = { style: 0, density: 0.45, fills: 0.5, parts: null, seed: 1 }, genFlash = 0, diceTurn = 0, history = [], patName = 'House';
function pushHistory() { history.push({ bars: snap(), name: patName, parts: gen.parts, swing: vals.swing }); if (history.length > 32) history.shift(); }
function undo() { var h = history.pop(); if (!h) { showOverlay('UNDO', 'nothing to undo'); return; } loadPattern(h.bars); patName = h.name; gen.parts = h.parts; setVal('swing', h.swing); }
function genOptions() { gen.seed = Math.floor(Math.random() * 4294967296) >>> 0; return { style: gen.style, density: gen.density, fills: gen.fills, bars: nBars(), seed: gen.seed, parts: gen.parts }; }
/** GENERATE: a new groove in the style — and the sequencer plays it, with the style's swing */
function generateNow() {
  genFlash = 1; diceTurn += Math.PI / 2 + (Math.random() - 0.5) * 0.6; pushHistory();
  var r = D8Gen.generate(genOptions()); gen.parts = r.parts; loadPattern(r.bars); patName = r.name; setVal('swing', r.swing); showBar(0);
  if (vals.seqon < 0.5) setVal('seqon', 1);
}
function mutateNow() {
  pushHistory(); var o = genOptions(); if (!o.parts) { var fresh = D8Gen.generate(o); gen.parts = fresh.parts; o.parts = fresh.parts; }
  var r = D8Gen.mutate(o); gen.parts = r.parts; loadPattern(r.bars); if (patName.indexOf('~') < 0) patName += ' ~';
}
function clearPattern() { pushHistory(); var b = emptyBar(); pat[editBar] = b; patternChanged(); }
function copyBarToNext() { pushHistory(); var n = (editBar + 1) % nBars(); pat[n] = cloneBar(pat[editBar]); patternChanged(); showBar(n); showOverlay('BAR ' + (n + 1), 'a copy of bar ' + (editBar === 0 ? nBars() : editBar)); }

// ==== SEND TO SLOT ================================================================================================
/** the pattern as clip notes (beats), on the notes of the MIDI MAP in use */
function patternNotes() {
  var len = Math.max(1, Math.min(NS, Math.round(vals.seqlen))), nb = nBars(), sw = vals.swing / 100, out = [], q = 0.25, map = NOTE_MAPS[Math.round(vals.map)], fl = vals.flam / 1000;
  var push = function (p, st, vel) { out.push({ pitch: p, start_time: Math.round(st * 10000) / 10000, duration: 0.1, velocity: vel, mute: 0 }); };
  for (var b = 0; b < nb; b++) for (var i = 0; i < len; i++) {
    var st = (b * len + i) * q + (i % 2 ? sw * 0.36 * q : 0);
    for (var k = 0; k < NV; k++) {
      var v = pat[b][k][i]; if (!v) continue;
      if (v === 3) { push(map[k], st, 54); push(map[k], st + fl * 2, 96); } else push(map[k], st, v === 2 ? 124 : 88);
    }
  }
  return { notes: out, beats: nb * len * q };
}
function fillSlot(path, notes) {
  var slot = new LiveAPI(path), clip;
  if (+slot.get('has_clip')[0]) {
    clip = new LiveAPI(path + ' clip');
    try { clip.call('remove_notes_extended', 0, 128, 0, 1024); } catch (e) { clip.call('remove_notes', 0, 0, 1024, 128); }
    try { clip.set('loop_end', Math.max(1, notes.beats)); } catch (e) { }
  } else { slot.call('create_clip', Math.max(1, notes.beats)); clip = new LiveAPI(path + ' clip'); }
  try { clip.call('add_new_notes', { notes: notes.notes }); }
  catch (e) { clip.call('set_notes'); clip.call('notes', notes.notes.length); notes.notes.forEach(function (o) { clip.call('note', o.pitch, o.start_time.toFixed(4), o.duration.toFixed(4), o.velocity, 0); }); clip.call('done'); }
  clip.set('name', 'STS-808 · ' + patName);
}
/** SEND TO SLOT: into the clip slot selected in Session View (any MIDI track) — or, with none, this track from the
 *  selected scene — the first empty slot from there down; then the selection moves to the slot below */
function sendMidi() {
  try {
    var trackPath = 'this_device canonical_parent', start = 0;
    var hs = new LiveAPI('live_set view highlighted_clip_slot'), hp = '' + hs.unquotedpath, m = /^live_set tracks (\d+) clip_slots (\d+)$/.exec(hp);
    if (m && +hs.id !== 0 && +new LiveAPI('live_set tracks ' + m[1]).get('has_midi_input')[0]) { trackPath = 'live_set tracks ' + m[1]; start = +m[2]; }
    else { try { var sel0 = new LiveAPI('live_set view selected_scene'), sm = /scenes (\d+)/.exec('' + sel0.unquotedpath); if (sm) start = +sm[1]; } catch (e) { } }
    var n = new LiveAPI(trackPath).getcount('clip_slots');
    for (var idx = start; idx < n; idx++) {
      var path = trackPath + ' clip_slots ' + idx;
      if (+new LiveAPI(path).get('has_clip')[0]) continue;
      fillSlot(path, patternNotes());
      if (idx + 1 < n) { try { new LiveAPI('live_set view').set('highlighted_clip_slot', 'id', new LiveAPI(trackPath + ' clip_slots ' + (idx + 1)).id); } catch (e) { } }
      var tn = /tracks (\d+)/.exec(trackPath); showOverlay('SENT TO SLOT ' + (idx + 1) + (tn ? ' · TRACK ' + (+tn[1] + 1) : ''), 'again → the next slot');
      return;
    }
    showOverlay('SEND TO SLOT', 'no empty slot below');
  } catch (e) { showOverlay('SEND TO SLOT', 'no clip slot here'); }
}

// ==== the engine's step, the flashes ===============================================================================
var lastStepN = -1;
function readSeq(h) {
  var n = h[D.M_STEPN], c = h[D.M_STEP] | 0;
  if (n !== lastStepN) {
    if (lastStepN >= 0 && vals.seqon > 0.5) { seqCur = c % NS; playBar = Math.floor(c / NS); if (follow && playBar !== editBar && playBar < nBars() && !drag) showBar(playBar); if (playBar === editBar) seqFlash[seqCur] = 1; dirty = true; }
    lastStepN = n;
  }
}
function seqTick() {
  var moving = false;
  for (var i = 0; i < NS; i++) if (seqFlash[i] > 0.01) { seqFlash[i] *= 0.74; moving = true; } else seqFlash[i] = 0;
  if (genFlash > 0.01) { genFlash *= 0.84; moving = true; } else genFlash = 0;
  if (vals.seqon < 0.5) seqCur = -1;
  return moving;
}

// ==== the generator box ==========================================================================================
function dice(cx, cy, size, a, col) {
  var ca = Math.cos(a), sa = Math.sin(a), P = function (u, v) { return [cx + u * ca - v * sa, cy + u * sa + v * ca]; }, h = size / 2, c = [P(-h, -h), P(h, -h), P(h, h), P(-h, h)];
  g.new_path(); g.move_to(c[0][0], c[0][1]); for (var k = 1; k < 4; k++) g.line_to(c[k][0], c[k][1]); g.close_path(); rgba(col, 1); g.set_line_width(1.6); g.stroke();
  var d = size * 0.27; [[-d, -d], [d, -d], [0, 0], [-d, d], [d, d]].forEach(function (o) { var q = P(o[0], o[1]); g.new_path(); g.arc(q[0], q[1], size * 0.085, 0, 2 * Math.PI); g.fill(); });
}
function genSlider(key, label, x, y, w, col) {
  var v = gen[key], id = 'g:sl:' + key, hot = hover === id || (drag && drag.id === id);
  R.push({ id: id, kind: 'gslider', key: key, x: x - 4, y: y, w: w + 8, h: 19 });
  text(label, x, y + 7, F_BOLD, 7.5, hot ? INK : DIM, 1, 0, 1); text(Math.round(v * 100) + '%', x + w, y + 7, F_MED, 7.5, hot ? col : INK, 0.85, 1, 0);
  rr(x, y + 12, w, 3.5, 1.75); rgba([1, 1, 1], 0.09); g.fill();
  if (v > 0.01) { rr(x, y + 12, w * v, 3.5, 1.75); rgba(col, 0.95); g.fill(); }
  g.new_path(); g.arc(x + w * v, y + 13.75, hot ? 4.8 : 4, 0, 2 * Math.PI); rgba(INK, 1); g.fill();
}
function generatorBox(x, w) {
  var y = 6, ix = x + 10, iw = w - 20; panel(x, y, w, 157);
  text('GENERATOR', ix + 2, y + 14, F_BOLD, 7.5, ACCENT, 0.9, 0, 1.6);
  var py = y + 19, ph = 38, hot = hover === 'g:quick', fl = genFlash, ink = ON_ACCENT;
  R.push({ id: 'g:quick', kind: 'button', x: ix, y: py, w: iw, h: ph });
  if (fl > 0.02) { rr(ix - 3 * fl, py - 3 * fl, iw + 6 * fl, ph + 6 * fl, 11); rgba(ACCENT, 0.25 * fl); g.fill(); }
  rr(ix, py, iw, ph, 9); vgrad(py, py + ph, [[0, mix(ACCENT, [1, 1, 1], hot ? 0.34 : 0.16 + 0.2 * fl), 1], [1, mix(ACCENT, [0, 0, 0], 0.08), 1]]); g.fill();
  rr(ix, py, iw, ph, 9); glowStroke(ACCENT, hot ? 0.95 : 0.55 + 0.4 * Math.max(fl, noteFlash * 0.4), 1.2);
  rr(ix + 1, py + 1, iw - 2, ph / 2, 8); vgrad(py, py + ph / 2, [[0, [1, 1, 1], 0.26], [1, [1, 1, 1], 0]]); g.fill();
  dice(ix + 26, py + ph / 2, 15, diceTurn, ink);
  text('GENERATE', ix + 26 + (iw - 26) / 2, py + ph / 2 + 4, F_BOLD, 10.5, ink, 1, 0.5, 1.8);
  selector('q:style', ix, y + 62, iw, 18, D8Gen.TITLES[gen.style].toUpperCase(), ACCENT);
  var sw = (iw - 12) / 2;
  genSlider('density', 'DENSITY', ix + 2, y + 86, sw, ACCENT); genSlider('fills', 'FILLS', ix + sw + 12, y + 86, sw, AMBER);
  var by = y + 112;
  pill('g:mut', ix, by, (iw - 4) / 2, 16, 'MUTATE', false, AMBER, 'button', null, 7); pill('g:undo', ix + (iw + 4) / 2, by, (iw - 4) / 2, 16, 'UNDO', false, ACCENT, 'button', null, 7);
  var my = by + 20, hm = hover === 'midi'; R.push({ id: 'midi', kind: 'button', x: ix, y: my, w: iw, h: 17 });
  rr(ix, my, iw, 17, 8.5); vgrad(my, my + 17, [[0, mix(AMBER, [1, 1, 1], hm ? 0.3 : 0.12), 1], [1, AMBER, 1]]); g.fill(); rr(ix, my, iw, 17, 8.5); glowStroke(AMBER, hm ? 0.8 : 0.4, 1);
  text('SEND TO SLOT', ix + iw / 2, my + 11.5, F_BOLD, 7.5, ON_ACCENT, 1, 0.5, 0.9);
}

// ==== the pattern: sixteen rows, sixteen steps, every voice in view; the keys tinted in fours as on the old machines ======
var SQX = PX + 202, SEQ_W = 655, GRID_X = SQX + 30, GRID_Y = 34, ROW_H = 7.95;
var FOURS = [SIGNAL, ORANGE, YELLOW, IVORY];
function seqLen() { return Math.max(1, Math.min(NS, Math.round(vals.seqlen) || NS)); }
// saved patterns: what a saved pattern holds besides its steps, and how it is read and written back
var PAT_KEYS = ['seqlen', 'bars', 'swing', 'accv', 'flam'];
function patGet() { return { bars: snap(), parts: gen.parts }; }
function patSet(d) { loadPattern(d.bars); gen.parts = d.parts || null; showBar(0); }
function seqPage() { generatorBox(PX, 196); seqPanel(); patternBrowser(SQX + 6, 31, SEQ_W - 12, 128); }
function seqPanel() {
  var x0 = SQX, on = vals.seqon > 0.5, live = vals.seqsync > 0.5, nb = nBars(), cw = (SEQ_W - 30 - 8) / NS;
  panel(x0, 6, SEQ_W, 157);
  // the header: sync, tempo, bars, the bar on screen, steps, swing, accent, the name, the tools
  stsSeqSync(stsSeqMode(x0 + 8, 10, 'seqon', ['OFF', 'SEQ']), 10, 'seqsync', live);   // the family's SEQ header: mode, clock, tempo
  segmented('sw:bars', 'bars', x0 + 200, 10, 42, 16, ['1', '2', '4'], AMBER);
  if (editBar >= nb) showBar(0);
  for (var bi = 0; bi < 4; bi++) {
    var bx0 = x0 + 246 + bi * 15, idb = 'bar:' + bi, isSel = bi === editBar, use = bi < nb, pl = on && use && bi === playBar, hb = hover === idb;
    if (use) R.push({ id: idb, kind: 'barsel', n: bi, x: bx0, y: 10, w: 14, h: 16 });
    rr(bx0, 10, 13.5, 16, 3); rgba(isSel ? ACCENT : [1, 1, 1], isSel ? 0.9 : use ? (hb ? 0.14 : 0.06) : 0.02); g.fill();
    if (pl) { rr(bx0 + 0.5, 10.5, 12.5, 15, 3); glowStroke(isSel ? INK : ACCENT, 0.7, 1.1); }
    text('' + (bi + 1), bx0 + 6.75, 21.5, F_BOLD, 7.5, isSel ? ON_ACCENT : use ? DIM : FAINT, use ? 1 : 0.5, 0.5, 0);
  }
  pill('b:follow', x0 + 308, 10, 40, 16, 'FOLLOW', follow, AMBER, 'button', null, 7);
  field('f:seqlen', 'seqlen', x0 + 352, 10, 40, 16, '' + seqLen(), 'ST', false);
  field('f:swing', 'swing', x0 + 396, 10, 46, 16, '' + Math.round(vals.swing), 'SWG', false);
  field('f:accv', 'accv', x0 + 446, 10, 46, 16, '' + Math.round(vals.accv), 'ACC', false);
  var nx = x0 + 496, nw = SEQ_W - 496 - 44; patternBar(nx, 10, nw, 16, 8.5);
  iconButton('b:copy', x0 + SEQ_W - 41, 10, 16, 16, function (cx, cy) { rr(cx - 4, cy - 2, 6, 6, 1); g.stroke(); rr(cx - 2, cy - 4, 6, 6, 1); g.stroke(); });
  iconButton('b:clear', x0 + SEQ_W - 23, 10, 16, 16, function (cx, cy) { g.new_path(); g.move_to(cx - 3, cy - 3); g.line_to(cx + 3, cy + 3); g.move_to(cx + 3, cy - 3); g.line_to(cx - 3, cy + 3); g.stroke(); });
  // the grid
  var len = seqLen(), here = playBar === editBar, dimA = on ? 1 : 0.62;
  for (var k = 0; k < NV; k++) {
    var ry = GRID_Y + k * ROW_H, isV = sel === k, lit = padLit[k], rid = 'row:' + k, hr = hover === rid;
    R.push({ id: rid, kind: 'row', i: k, x: x0 + 4, y: ry, w: 26, h: ROW_H });
    if (isV) { rr(x0 + 5, ry + 0.2, 23, ROW_H - 0.4, 2); rgba(VCOL[k], 0.9); g.fill(); } else if (lit > 0.02) { rr(x0 + 5, ry + 0.2, 23, ROW_H - 0.4, 2); rgba(VCOL[k], 0.5 * lit); g.fill(); }
    text(VOICE_TAGS[k], x0 + 16.5, ry + 6.9, F_BOLD, 7.5, isV ? ON_ACCENT : hr || lit > 0.3 ? INK : DIM, 1, 0.5, 0.2);
    for (var i = 0; i < NS; i++) {
      var cx = GRID_X + i * cw + (Math.floor(i / 4)) * 0.6, cwd = cw - 2.2, used = i < len, v = pat[editBar][k][i], four = FOURS[Math.floor(i / 4)], playing = on && here && i === seqCur, fl = on && here ? seqFlash[i] : 0;
      if (used) R.push({ id: 'cell:' + k + ':' + i, kind: 'cell', v: k, i: i, x: cx, y: ry, w: cw, h: ROW_H });
      rr(cx, ry + 0.5, cwd, ROW_H - 1, 1.8);
      if (v) {
        var cc = v === 2 ? mix(four, [1, 1, 1], 0.35) : four, ca = (v === 2 ? 1 : 0.72) * dimA * (used ? 1 : 0.3);
        rgba(mix(cc, [1, 1, 1], fl * 0.5), ca); g.fill();
        if (v === 3) { rr(cx + cwd * 0.5 - 1, ry + 1.5, 2, ROW_H - 3, 1); rgba([0.08, 0.05, 0.05], 0.9); g.fill(); }
      } else { rgba(playing ? four : [1, 1, 1], playing ? 0.1 + 0.2 * fl : (used ? (i % 4 === 0 ? 0.075 : 0.045) : 0.015)); g.fill(); }
    }
  }
}
function barCell(r) { showBar(r.n); follow = false; }
function fieldDrag(r, y) { drag = { id: r.id, k: r.k, y: y, v: vals[r.k], field: true }; showOverlay(spec[r.k].n.toUpperCase(), fmt(r.k, vals[r.k])); }
function seqClick(r, x, y, shiftKey) {
  if (patternClick(r)) return true;
  if (r.id === 'g:quick') generateNow();
  else if (r.id === 'g:mut') mutateNow();
  else if (r.id === 'g:undo') undo();
  else if (r.id === 'midi') sendMidi();
  else if (r.id === 'b:clear') clearPattern();
  else if (r.id === 'b:copy') copyBarToNext();
  else if (r.id === 'b:follow') follow = !follow;
  else if (r.kind === 'barsel') barCell(r);
  else if (r.kind === 'row') { selectVoice(r.i); strike(r.i, 0.8); }
  else if (r.kind === 'gsel') { var n = D8Gen.TITLES.length; gen.style = (gen.style + r.d + n) % n; gen.parts = null; showOverlay('STYLE', D8Gen.TITLES[gen.style]); }
  else if (r.kind === 'gslider') { drag = { id: r.id, gkey: r.key, x0: r.x + 4, w: r.w - 8 }; gen[r.key] = clamp01((x - drag.x0) / drag.w); }
  else if (r.kind === 'field') { fieldDrag(r, y); }
  else if (r.kind === 'cell') {
    var cur = pat[editBar][r.v][r.i], nv = shiftKey ? (cur === 3 ? 0 : 3) : cur === 0 ? 1 : cur === 1 ? 2 : 0;
    setStep(r.v, r.i, nv); drag = { id: r.id, paint: nv, last: r.id };
    if (nv && vals.seqon < 0.5) strike(r.v, nv === 2 ? 1 : 0.7);
  } else return false;
  dirty = true; return true;
}
function seqDrag(x, y, but, shiftKey) {
  if (drag.gkey) { if (!but) { drag = null; dirty = true; return true; } gen[drag.gkey] = clamp01((x - drag.x0) / drag.w); dirty = true; return true; }
  if (drag.field) { if (!but) { drag = null; dirty = true; return true; } var p = spec[drag.k], v = drag.v + ((drag.y - y) / (shiftKey ? 900 : 150)) * (p.max - p.min); setVal(drag.k, v); showOverlay(p.n.toUpperCase(), fmt(drag.k, Math.max(p.min, Math.min(p.max, v)))); return true; }
  if (drag.paint !== undefined) {
    if (!but) { drag = null; dirty = true; return true; }
    var r = hit(x, y); if (r && r.kind === 'cell' && r.id !== drag.last) { drag.last = r.id; if (pat[editBar][r.v][r.i] !== drag.paint) setStep(r.v, r.i, drag.paint); }
    return true;
  }
  return false;
}
function seqInfo(id) {
  if (id && id.indexOf('pt:') === 0) return PATTERN_INFO;
  if (!id) return ['SEQ', 'Click a step: hit → accent → off. Shift-click: a flam. Drag to paint. Click a voice\'s name to choose and hear it.'];
  if (id === 'g:quick') return ['GENERATE', 'A new groove in the style — written for that music, not random. The sequencer starts, with the style\'s swing.'];
  if (id === 'g:mut') return ['MUTATE', 'Keeps the kick and snare: another hat line, a percussion layer swapped, another fill.'];
  if (id === 'g:undo') return ['UNDO', 'Back to the pattern before.'];
  if (id === 'midi') return ['SEND TO SLOT', 'Writes the pattern as a MIDI clip into the Session slot selected (or this track), in the first empty slot; pressing again fills the next.'];
  if (id === 'g:sl:density') return ['DENSITY', 'How many percussion layers join the kick, snare and hats.'];
  if (id === 'g:sl:fills') return ['FILLS', 'How much the bars vary: answers, ghost notes, a turnaround at the end of the pattern.'];
  if (/^q:style/.test(id)) return ['STYLE', 'The music the groove comes from. Each has its own kicks, hats and fills.'];
  if (id === 'b:follow') return ['FOLLOW', 'The grid shows the bar playing. Click a bar number to stay on it and edit.'];
  if (id === 'b:copy') return ['COPY', 'Copies this bar onto the next one.'];
  if (id === 'b:clear') return ['CLEAR', 'Empties this bar.'];
  if (/^f:/.test(id)) { var k = id.slice(2); return [spec[k].n, 'Drag up and down.']; }
  return ['SEQ', 'Click a step: hit → accent → off. Shift-click: a flam. Drag to paint. Click a voice\'s name to choose and hear it.'];
}

//
// STS-MINI, the FX page: drive, chorus, delay (in time with Live's tempo) and reverb — four panels on the STS
// grid, each switched by a slide switch in its header. Concatenated after the part before it.

/** a slide switch (an FX on / off): the whole switch clickable */
function slideSwitch(key, x, y) {
  var on = vals[key] > 0.5, id = 'sw:' + key, hot = hover === id, t = clamp01(shown[key]), tw = 30, th = 14;
  R.push({ id: id, kind: 'toggle', extra: key, x: x - 4, y: y - 3, w: tw + 8, h: th + 6 });
  rr(x, y, tw, th, th / 2); rgba([0, 0, 0], 0.5); g.fill();
  if (t > 0.01) { rr(x, y, tw, th, th / 2); vgrad(y, y + th, [[0, ACCENT, t], [1, mix(ACCENT, [0, 0, 0], 0.22), t]]); g.fill(); if (on) { rr(x, y, tw, th, th / 2); glowStroke(ACCENT, 0.4, 1); } }
  if (hot && !on) { }
  g.new_path(); g.arc(x + th / 2 + t * (tw - th), y + th / 2, th / 2 - 1.8, 0, 2 * Math.PI); rgba(mix([0.5, 0.51, 0.55], [1, 0.97, 0.92], t), 1); g.fill();
}
/** an effect's panel: title, its switch, and — while it is off — its controls faded */
function fxPanel(x, w, name, key, draw) {
  section(x, w, name); slideSwitch(key, x + w - 42, 11);
  draw(x, w); rowRule(x, w);
  if (vals[key] < 0.5) { rr(x + 3, 34, w - 6, 127, 5); rgba([0.075, 0.08, 0.09], 0.55); g.fill(); }
}
// Live's tempo (for the delay) and whether Live is playing (for the keys: see seqMidi): read once the device is ready
// (live.thisdevice → liveready), then observed. A LiveAPI made before that only logs a warning and stays dead, so
// nothing touches the Live API until then.
var tempoApi = null, playApi = null, tempoTry = 0, liveReady = false, livePlaying = false;
function liveready() { liveReady = true; tempoTry = 0; if (!tempoApi) observeTempo(); }
function observeTempo() {
  if (!liveReady) return;
  try {
    var set = new LiveAPI('live_set'), t = +set.get('tempo')[0]; if (t > 0) outlet(0, 'tempo', t);
    livePlaying = +set.get('is_playing')[0] > 0;
    tempoApi = new LiveAPI(function (a) { if (a && a[0] === 'tempo') outlet(0, 'tempo', +a[1]); }, 'live_set'); tempoApi.property = 'tempo';
    playApi = new LiveAPI(function (a) { if (a && a[0] === 'is_playing') { livePlaying = +a[1] > 0; dirty = true; } }, 'live_set'); playApi.property = 'is_playing';
  } catch (e) { tempoApi = null; }
}
function fxTick() { if (liveReady && !tempoApi && tempoTry++ % 50 === 0) observeTempo(); }

//
// Saved patterns of the STS family's sequencers (STS-MINI, STS-SQ80, STS-808): the pattern's name box in the SEQ
// header becomes a bar — ‹ › step through the saved patterns, the disk saves the pattern playing (its steps and the
// sequencer settings named in PAT_KEYS), the name opens the list over the grid. They are kept in
// "<PRODUCT> User Patterns.json" next to the device, apart from the sound presets (a preset never touches the pattern,
// a pattern never touches the sound). Each device defines patGet() / patSet(data) and PAT_KEYS; the name comes back
// through the preset dialog (savename, this file) while namingPattern is set.
var userPatterns = [], patLoaded = false, curPattern = -1, patBrowse = null, namingPattern = false, PAT_PER_PAGE = 12;
function patternsPath() { var d = bankDir(); return d ? d + PRODUCT + ' User Patterns.json' : ''; }
var PAT_FORMAT = PRODUCT.toLowerCase() + '-patterns';
function loadUserPatterns() {
  if (patLoaded) return; patLoaded = true;
  var path = patternsPath(); if (!path) return;
  try { var f = new File(path, 'read'); var exists = f.isopen; f.close(); if (!exists) return; } catch (e) { }
  try { var o = readJson(path); if (o && o.patterns && o.patterns.length !== undefined) userPatterns = o.patterns.filter(function (p) { return p && p.d; }); } catch (e) { }
}
function saveUserPatterns() {
  var path = patternsPath(); if (!path) { showOverlay('PATTERNS', 'no folder to save patterns in'); return false; }
  try { writeJson(path, { format: PAT_FORMAT, version: 1, patterns: userPatterns }); return true; } catch (e) { showOverlay('PATTERNS', 'could not write the patterns file'); return false; }
}
function capturePattern(name) {
  var k = {}; PAT_KEYS.forEach(function (q) { k[q] = vals[q]; });
  return { n: name, d: JSON.parse(JSON.stringify(patGet())), k: k };
}
function applyPattern(i) {
  var p = userPatterns[i]; if (!p) return;
  pushHistory(); patSet(p.d); PAT_KEYS.forEach(function (q) { if (p.k && p.k[q] !== undefined) setVal(q, p.k[q]); });
  curPattern = i; patName = p.n; showOverlay('PATTERN', p.n); dirty = true;
}
function savePatternNamed(name) {
  loadUserPatterns();
  var pr = capturePattern(name), at = -1; userPatterns.forEach(function (p, i) { if (p.n === name) at = i; });
  if (at >= 0) userPatterns[at] = pr; else { userPatterns.push(pr); at = userPatterns.length - 1; }
  curPattern = at; patName = name;
  if (saveUserPatterns()) showOverlay('PATTERN SAVED', name);
  dirty = true;
}
function stepPattern(d) {
  loadUserPatterns(); if (!userPatterns.length) { showOverlay('PATTERNS', 'none saved yet: use the disk'); return; }
  var i = curPattern < 0 ? (d > 0 ? 0 : userPatterns.length - 1) : (curPattern + d + userPatterns.length) % userPatterns.length; applyPattern(i);
}
function deletePattern(i) {
  var p = userPatterns[i]; if (!p) return; userPatterns.splice(i, 1);
  if (curPattern === i) curPattern = -1; else if (curPattern > i) curPattern--;
  if (saveUserPatterns()) showOverlay('PATTERN DELETED', p.n);
}
/** the bar in the SEQ header, in place of the name box */
function patternBar(x, y, w, h, size) {
  var hn = hover === 'pt:name', hs = hover === 'pt:save';
  R.push({ id: 'pt:prev', kind: 'button', x: x, y: y, w: 14, h: h }, { id: 'pt:name', kind: 'button', x: x + 14, y: y, w: w - 50, h: h },
    { id: 'pt:next', kind: 'button', x: x + w - 36, y: y, w: 14, h: h }, { id: 'pt:save', kind: 'button', x: x + w - 20, y: y, w: 20, h: h });
  rr(x, y, w, h, 4); rgba([0, 0, 0], 0.35); g.fill(); rr(x + 0.5, y + 0.5, w - 1, h - 1, 4); rgba(patBrowse ? ACCENT : [1, 1, 1], patBrowse ? 0.6 : hn ? 0.14 : 0.06); g.set_line_width(1); g.stroke();
  chevron(x + 8, y + h / 2, -1, hover === 'pt:prev'); chevron(x + w - 29, y + h / 2, 1, hover === 'pt:next');
  text(fit(patName, w - 58, F_MED, size, 0.1), x + 14 + (w - 50) / 2, y + h / 2 + size * 0.36, F_MED, size, hn ? ACCENT : INK, 0.9, 0.5, 0.1);
  var sx = x + w - 10, sy = y + h / 2; rgba(hs ? ACCENT : DIM, 1); g.set_line_width(1.2);   // save: a disk
  rr(sx - 4.5, sy - 4.5, 9, 9, 1.5); g.stroke(); g.new_path(); g.rectangle(sx - 2.5, sy - 4.5, 5, 3); g.fill(); g.new_path(); g.rectangle(sx - 2.5, sy + 1, 5, 2.5); g.fill();
}
/** the saved patterns, over the grid */
function patternBrowser(x, y, w, h) {
  if (!patBrowse) return;
  rr(x, y, w, h, 6); rgba([0.025, 0.028, 0.032], 0.97); g.fill(); rr(x + 0.5, y + 0.5, w - 1, h - 1, 6); rgba(ACCENT, 0.35); g.set_line_width(1); g.stroke();
  text('SAVED PATTERNS', x + 10, y + 14, F_BOLD, 7.5, ACCENT, 1, 0, 1.4);
  text('click to load · the disk in the bar saves the pattern playing', x + 118, y + 14, F_BOLD, 7.5, DIM, 1, 0, 0.4);
  iconButton('pt:close', x + w - 22, y + 4, 16, 15, function (cx, cy) { g.new_path(); g.move_to(cx - 3, cy - 3); g.line_to(cx + 3, cy + 3); g.move_to(cx + 3, cy - 3); g.line_to(cx - 3, cy + 3); g.stroke(); });
  if (!userPatterns.length) { text('No patterns saved yet — make one, then click the disk', x + w / 2, y + h / 2 + 3, F_MED, 9, FAINT, 1, 0.5, 0); return; }
  var cols = 3, rows = PAT_PER_PAGE / cols, pages = Math.max(1, Math.ceil(userPatterns.length / PAT_PER_PAGE)); patBrowse.page = Math.min(patBrowse.page, pages - 1);
  var cw = (w - 20) / cols, ly = y + 24, rh = Math.min(16, (h - 50) / rows);
  for (var k = 0; k < PAT_PER_PAGE; k++) {
    var i = patBrowse.page * PAT_PER_PAGE + k, p = userPatterns[i]; if (!p) break;
    var ix = x + 10 + Math.floor(k / rows) * cw, iy = ly + (k % rows) * rh, cur = i === curPattern, id = 'pt:p:' + i, hot = hover === id;
    R.push({ id: id, kind: 'pattern', i: i, x: ix, y: iy, w: cw - 4, h: rh - 1 });
    if (cur || hot) { rr(ix, iy, cw - 4, rh - 1, 4); rgba(cur ? ACCENT : [1, 1, 1], cur ? 0.18 : 0.07); g.fill(); }
    text(fit(p.n, cw - 14, F_MED, 8.5, 0), ix + 6, iy + rh / 2 + 3, F_MED, 8.5, cur ? ACCENT : INK, cur ? 1 : 0.88, 0, 0);
  }
  var fy = y + h - 21;
  if (curPattern >= 0) pill('pt:del', x + 10, fy, 56, 15, 'DELETE', false, ACCENT, 'button', null, 7);
  if (pages > 1) {
    R.push({ id: 'pt:pgprev', kind: 'button', x: x + w - 66, y: fy, w: 16, h: 14 }, { id: 'pt:pgnext', kind: 'button', x: x + w - 38, y: fy, w: 16, h: 14 });
    chevron(x + w - 58, fy + 7, -1, hover === 'pt:pgprev'); chevron(x + w - 30, fy + 7, 1, hover === 'pt:pgnext');
    text((patBrowse.page + 1) + '/' + pages, x + w - 44, fy + 10, F_BOLD, 7.5, DIM, 1, 0.5, 0);
  }
}
/** a click on the bar or in the list; true when handled (any other click closes the list) */
function patternClick(r) {
  if (patBrowse && (!r || r.id.indexOf('pt:') !== 0)) { patBrowse = null; dirty = true; return true; }
  if (!r || r.id.indexOf('pt:') !== 0) return false;
  if (r.id === 'pt:prev') stepPattern(-1);
  else if (r.id === 'pt:next') stepPattern(1);
  else if (r.id === 'pt:save') { namingPattern = true; outlet(1, 'name'); }
  else if (r.id === 'pt:name') { loadUserPatterns(); patBrowse = patBrowse ? null : { page: Math.max(0, Math.floor(curPattern / PAT_PER_PAGE)) }; }
  else if (r.id === 'pt:close') patBrowse = null;
  else if (r.kind === 'pattern') { applyPattern(r.i); patBrowse = null; }
  else if (r.id === 'pt:del') deletePattern(curPattern);
  else if (r.id === 'pt:pgprev') patBrowse.page = Math.max(0, patBrowse.page - 1);
  else if (r.id === 'pt:pgnext') patBrowse.page++;
  dirty = true; return true;
}
var PATTERN_INFO = ['Patterns', '‹ › step through your saved patterns; the name opens the list; the disk saves the pattern playing (steps, length, swing…) under a name. Saved apart from the sound presets, in "' + PRODUCT + ' User Patterns.json" next to the device.'];

//
// Presets and banks of the STS family's instruments (STS-MINI, STS-SQ80): the factory banks (built in), User (saved
// by itself next to the device as a .json file) and any bank loaded from a file. A preset is a sound only: the
// sequencer, its pattern and the arpeggiator are never touched. The preset bar sits on top of the display; its name
// opens the browser over it. Concatenated after the device's face. Injected by the build: PRODUCT (the device's
// name: files and messages), ON_ACCENT (text on the accent colour), FACTORY, SOUND_KEYS.

// a factory preset may hold only what differs from Init (the first preset): cleanPreset fills in the rest
var banks = FACTORY.map(function (b) { return { name: b.name, presets: b.presets.map(cleanPreset), factory: true }; });
var userBank = { name: 'User', presets: [], user: true }; banks.push(userBank);
var userLoaded = false, imports = [], curBank = 0, curPreset = 0, presetName = 'Init', snapshot = '', browse = null;
function capture(name) {
  var snd = {}; SOUND_KEYS.forEach(function (k) { snd[k] = Math.round(vals[k] * 100) / 100; });
  var o = { n: name, s: snd };
  if (typeof presetExtra === 'function') { var x = presetExtra(); if (x !== undefined && x !== null) o.x = x; }   // what a device keeps beside the knobs (STS-W8: its USER table)
  return o;
}
function stateKey() { var c = capture(''); return SOUND_KEYS.map(function (k) { return Math.round(c.s[k] * 10); }).join(','); }
function applyPreset(b, i) {
  var pr = banks[b].presets[i]; if (!pr) return;
  if (typeof applyPresetExtra === 'function') applyPresetExtra(pr.x);
  SOUND_KEYS.forEach(function (k) { if (pr.s[k] !== undefined) setVal(k, pr.s[k]); });
  curBank = b; curPreset = i; presetName = pr.n; snapshot = stateKey(); dirty = true;
}
function stepPreset(d) {
  var b = curBank, i = curPreset + d;
  while (i < 0 || i >= banks[b].presets.length) {   // walk on into the neighbouring banks
    if (i < 0) { b = (b - 1 + banks.length) % banks.length; i = banks[b].presets.length - 1; }
    else { b = (b + 1) % banks.length; i = 0; }
    if (banks[b].presets.length) break;
  }
  if (banks[b].presets.length) applyPreset(b, Math.max(0, Math.min(banks[b].presets.length - 1, i)));
}
function say(t) { showOverlay('PRESETS', t); }
// files: Max dictionaries read and write JSON
function readJson(path) { var d = new Dict(); d.import_json(path); return JSON.parse(d.stringify()); }
function writeJson(path, o) { var d = new Dict(); d.parse(JSON.stringify(o)); d.export_json(path); }
function bankDir() { var f = PATCHER && PATCHER.filepath ? '' + PATCHER.filepath : ''; var k = Math.max(f.lastIndexOf('/'), f.lastIndexOf('\\')); return k > 0 ? f.slice(0, k + 1) : ''; }
function userPath() { var d = bankDir(); return d ? d + PRODUCT + ' User Bank.json' : ''; }
var BANK_FORMAT = PRODUCT.toLowerCase() + '-bank';   // sts-mini-bank, sts-sq80-bank
function validBank(o) { return o && o.presets && o.presets.length !== undefined; }
function cleanPreset(p) {
  var init = FACTORY[0].presets[0].s, snd = {}; SOUND_KEYS.forEach(function (k) { snd[k] = p.s && p.s[k] !== undefined && isFinite(+p.s[k]) ? +p.s[k] : init[k]; });
  var o = { n: '' + (p.n || 'Preset'), s: snd }; if (typeof p.x === 'string') o.x = p.x; if (typeof p.c === 'string' && p.c.length < 24) o.c = p.c;
  return o;
}
function loadUserBank() {
  var path = userPath(); if (!path) return;
  try { var f = new File(path, 'read'); var exists = f.isopen; f.close(); if (!exists) return; } catch (e) { }   // nothing saved yet: no 'file not found' in the Max console
  try { var o = readJson(path); if (validBank(o)) { userBank.presets = o.presets.map(cleanPreset); (o.imports || []).forEach(function (q) { importBank(q, true); }); } } catch (e) { }
}
function saveUserBank() {
  var path = userPath(); if (!path) { say('no folder for the User bank — EXPORT it'); return false; }
  try { writeJson(path, { format: BANK_FORMAT, version: 1, name: 'User', presets: userBank.presets, imports: imports }); return true; } catch (e) { say('could not write the User bank'); return false; }
}
function importBank(path, quiet) {
  try {
    var o = readJson(path); if (!validBank(o) || !o.presets.length) { if (!quiet) say('not a ' + PRODUCT + ' bank'); return; }
    var name = '' + (o.name || path.replace(/^.*[\/\\]/, '').replace(/\.json$/i, ''));
    var b = { name: name, presets: o.presets.map(cleanPreset), path: path }, at = -1;
    banks.forEach(function (x, i) { if (x.path === path) at = i; });
    if (at >= 0) banks[at] = b; else banks.push(b);
    if (imports.indexOf(path) < 0) { imports.push(path); if (!quiet) saveUserBank(); }
    if (!quiet) { say('loaded ' + name); if (browse) browse.bank = at >= 0 ? at : banks.length - 1; }
  } catch (e) { if (!quiet) say('could not read that file'); }
}
// the dialogs' answers (from the patch)
function savename() {
  // [dialog] answers "symbol <text>": the word symbol is Max's type tag, not part of the name
  var parts = Array.prototype.slice.call(arguments); if (parts.length && ('' + parts[0]) === 'symbol') parts.shift();
  var name = parts.join(' ').replace(/^\s+|\s+$/g, ''); if (!name) return;
  if (typeof namingPattern !== 'undefined' && namingPattern) { namingPattern = false; savePatternNamed(name); return; }
  var pr = capture(name), at = -1; userBank.presets.forEach(function (p, i) { if (p.n === name) at = i; });
  if (at >= 0) userBank.presets[at] = pr; else { userBank.presets.push(pr); at = userBank.presets.length - 1; }
  var ub = banks.indexOf(userBank); curBank = ub; curPreset = at; presetName = name; snapshot = stateKey();
  if (saveUserBank()) say('saved to User: ' + name);
  if (browse) browse.bank = ub; dirty = true;
}
function loadbank(path) { importBank('' + path, false); dirty = true; }
function exportbank(path) {
  path = '' + path; if (!/\.json$/i.test(path)) path += '.json';
  var b = banks[browse ? browse.bank : curBank];
  try { writeJson(path, { format: BANK_FORMAT, version: 1, name: b.name, presets: b.presets }); say('exported ' + b.name); } catch (e) { say('could not write that file'); }
}
function deletePreset() {
  if (banks[curBank] !== userBank || !userBank.presets[curPreset]) { say('only User presets can be deleted'); return; }
  var n = userBank.presets[curPreset].n; userBank.presets.splice(curPreset, 1); curPreset = Math.max(0, curPreset - 1);
  if (saveUserBank()) say('deleted ' + n);
}
/** after the parameters are attached: the User bank, and whether the set holds Init or its own sound */
function startPresets() {
  if (!userLoaded) { userLoaded = true; loadUserBank(); if (typeof loadUserPatterns === 'function') loadUserPatterns(); }
  snapshot = stateKey(); var init = FACTORY[0].presets[0], same = SOUND_KEYS.every(function (k) { return Math.abs(vals[k] - init.s[k]) < 0.05; });
  presetName = same ? 'Init' : 'Live Set'; if (!same) snapshot = '';
}

// ==== drawing: the bar on the display, the browser over it ======================================================
function presetBar(x, y, w) {
  var by = y + 8, bh = 17, bk = banks[curBank], mod = snapshot && stateKey() !== snapshot, hb = hover === 'p:bank', hn = hover === 'p:name';
  R.push({ id: 'p:bank', kind: 'button', x: x + 8, y: by, w: 56, h: bh }, { id: 'p:prev', kind: 'button', x: x + 66, y: by, w: 16, h: bh },
    { id: 'p:name', kind: 'button', x: x + 82, y: by, w: w - 128, h: bh }, { id: 'p:next', kind: 'button', x: x + w - 46, y: by, w: 16, h: bh }, { id: 'p:save', kind: 'button', x: x + w - 28, y: by, w: 20, h: bh });
  rr(x + 8, by, w - 16, bh, 5); rgba([1, 1, 1], 0.04); g.fill();
  rr(x + 9, by + 1, 54, bh - 2, 4); rgba(browse ? ACCENT : [1, 1, 1], browse ? 0.92 : hb ? 0.12 : 0.07); g.fill();
  text(fit(bk.name.toUpperCase(), 48, F_BOLD, 7.5, 0.6), x + 36, by + 11.5, F_BOLD, 7.5, browse ? ON_ACCENT : DIM, 1, 0.5, 0.6);
  chevron(x + 74, by + 8.5, -1, hover === 'p:prev'); chevron(x + w - 38, by + 8.5, 1, hover === 'p:next');
  text(fit(presetName + (mod ? ' *' : ''), w - 136, F_MED, 9.5, 0), x + 82 + (w - 128) / 2, by + 12, F_MED, 9.5, hn ? ACCENT : INK, 1, 0.5, 0);
  var sx = x + w - 18, sy = by + 8.5, hs = hover === 'p:save'; rgba(hs ? ACCENT : DIM, 1); g.set_line_width(1.2);   // save: a disk
  rr(sx - 4.5, sy - 4.5, 9, 9, 1.5); g.stroke(); g.new_path(); g.rectangle(sx - 2.5, sy - 4.5, 5, 3); g.fill(); g.new_path(); g.rectangle(sx - 2.5, sy + 1, 5, 2.5); g.fill();
}
var PER_PAGE = 10;   // five rows: the page arrows sit under them
function browser(x, y, w, h) {
  var b = banks[browse.bank], ty = y + 30;
  rr(x + 1, y + 28, w - 2, h - 29, 6); rgba([0.025, 0.028, 0.032], 1); g.fill();
  // bank tabs, three at a time
  var first = Math.max(0, Math.min(browse.bank - 1, banks.length - 3));
  R.push({ id: 'br:tabprev', kind: 'button', x: x + 4, y: ty, w: 16, h: 16 }, { id: 'br:tabnext', kind: 'button', x: x + w - 20, y: ty, w: 16, h: 16 });
  if (banks.length > 3) { chevron(x + 12, ty + 8, -1, hover === 'br:tabprev'); chevron(x + w - 12, ty + 8, 1, hover === 'br:tabnext'); }
  for (var t = 0; t < Math.min(3, banks.length); t++) {
    var bi = first + t, tw = (w - 44) / 3, tx = x + 22 + t * tw, sel = bi === browse.bank, id = 'br:tab:' + bi, hot = hover === id;
    R.push({ id: id, kind: 'btab', bank: bi, x: tx, y: ty, w: tw - 3, h: 16 });
    rr(tx, ty, tw - 3, 16, 8); rgba(sel ? ACCENT : [1, 1, 1], sel ? 0.92 : hot ? 0.12 : 0.06); g.fill();
    text(fit(banks[bi].name.toUpperCase(), tw - 10, F_BOLD, 7.5, 0.5), tx + (tw - 3) / 2, ty + 11, F_BOLD, 7.5, sel ? ON_ACCENT : DIM, 1, 0.5, 0.5);
  }
  // the presets, two columns
  var pages = Math.max(1, Math.ceil(b.presets.length / PER_PAGE)); browse.page = Math.min(browse.page, pages - 1);
  var ly = ty + 21;
  if (!b.presets.length) text(b.user ? 'Save a sound with the disk' : 'Empty bank', x + w / 2, ly + 42, F_MED, 9, FAINT, 1, 0.5, 0);
  var onPage = Math.min(PER_PAGE, b.presets.length - browse.page * PER_PAGE), rows = Math.max(1, Math.ceil(onPage / 2));
  for (var k = 0; k < PER_PAGE; k++) {
    var pi = browse.page * PER_PAGE + k, pr = b.presets[pi]; if (!pr) break;
    var col = Math.floor(k / rows), row = k % rows, ix = x + 6 + col * ((w - 12) / 2), iy = ly + row * 13.5, iw = (w - 12) / 2 - 3;
    var cur0 = browse.bank === curBank && pi === curPreset, idp = 'br:p:' + pi, hp = hover === idp;
    R.push({ id: idp, kind: 'preset', bank: browse.bank, i: pi, x: ix, y: iy, w: iw, h: 13 });
    if (cur0 || hp) { rr(ix, iy, iw, 13, 4); rgba(cur0 ? ACCENT : [1, 1, 1], cur0 ? 0.18 : 0.07); g.fill(); }
    text(fit(pr.n, iw - 16, F_MED, 8.5, 0), ix + 6, iy + 9.5, F_MED, 8.5, cur0 ? ACCENT : INK, cur0 ? 1 : 0.88, 0, 0);
  }
  if (pages > 1) {
    var gy0 = y + h - 40;
    R.push({ id: 'br:pgprev', kind: 'button', x: x + w - 66, y: gy0, w: 16, h: 14 }, { id: 'br:pgnext', kind: 'button', x: x + w - 38, y: gy0, w: 16, h: 14 });
    chevron(x + w - 58, gy0 + 7, -1, hover === 'br:pgprev'); chevron(x + w - 30, gy0 + 7, 1, hover === 'br:pgnext');
    text((browse.page + 1) + '/' + pages, x + w - 44, gy0 + 10, F_BOLD, 7.5, DIM, 1, 0.5, 0);
  }
  // actions
  var fy = y + h - 21, ax = x + 6;
  [['br:load', 'LOAD', 40], ['br:export', 'EXPORT', 50], ['br:del', 'DELETE', 48, false, CORAL]].forEach(function (a) {
    if (a[0] === 'br:del' && !b.user) return;
    pill(a[0], ax, fy, a[2], 15, a[1], !!a[3], a[4] || ACCENT, 'button', null, 7); ax += a[2] + 3;
  });
  iconButton('br:close', x + w - 22, fy, 16, 15, function (cx, cy) { g.new_path(); g.move_to(cx - 3, cy - 3); g.line_to(cx + 3, cy + 3); g.move_to(cx + 3, cy - 3); g.line_to(cx - 3, cy + 3); g.stroke(); });
}

// ==== clicks ======================================================================================================
/** a click while the browser is open, or on the bar; true when handled */
function bankClick(r) {
  if (browse && (!r || (r.id.indexOf('br:') !== 0 && r.id.indexOf('p:') !== 0))) { browse = null; dirty = true; return true; }   // a click outside closes it
  if (!r) return false;
  if (r.kind === 'preset') applyPreset(r.bank, r.i);
  else if (r.kind === 'btab') { browse.bank = r.bank; browse.page = 0; }
  else if (r.id === 'br:tabprev') { browse.bank = (browse.bank - 1 + banks.length) % banks.length; browse.page = 0; }
  else if (r.id === 'br:tabnext') { browse.bank = (browse.bank + 1) % banks.length; browse.page = 0; }
  else if (r.id === 'br:pgprev') browse.page = Math.max(0, browse.page - 1);
  else if (r.id === 'br:pgnext') browse.page++;
  else if (r.id === 'br:load') outlet(1, 'open');
  else if (r.id === 'br:export') outlet(1, 'export');
  else if (r.id === 'br:del') deletePreset();
  else if (r.id === 'br:close') browse = null;
  else if (r.id === 'p:bank' || r.id === 'p:name') { browse = browse ? null : { bank: curBank, page: Math.floor(curPreset / PER_PAGE) }; about = false; }
  else if (r.id === 'p:prev') stepPreset(-1);
  else if (r.id === 'p:next') stepPreset(1);
  else if (r.id === 'p:save') { if (typeof namingPattern !== 'undefined') namingPattern = false; outlet(1, 'name'); }
  else return false;
  dirty = true; return true;
}
/** for the tests: what the bar shows */
function presetState() { return { name: presetName, modified: !!(snapshot && stateKey() !== snapshot), bank: banks[curBank].name, preset: curPreset, browsing: !!browse }; }
var BANK_INFO = ['Presets', '‹ › step through the presets; the name opens the browser (banks, LOAD, EXPORT); the disk saves the sound to the User bank. * = changed since loaded. Presets are sounds only: the sequencer is left alone (save patterns with the disk in the SEQ header).'];
