# STS-808 — parameters

Every parameter the host sees, in host order (the order is the parameter id: `dsp/D8Params.h`). Ranges are in the
parameter's own units; the interface may show some of them in friendlier ones (a cutoff in Hz, a time in ms).
All 207 are automatable and saved with your project.

- [Global](#global)
- [Bass Drum](#bass-drum)
- [Snare Drum](#snare-drum)
- [Low Tom](#low-tom)
- [Mid Tom](#mid-tom)
- [Hi Tom](#hi-tom)
- [Low Conga](#low-conga)
- [Mid Conga](#mid-conga)
- [Hi Conga](#hi-conga)
- [Rim Shot](#rim-shot)
- [Claves](#claves)
- [Hand Clap](#hand-clap)
- [Maracas](#maracas)
- [Cowbell](#cowbell)
- [Cymbal](#cymbal)
- [Open Hat](#open-hat)
- [Closed Hat](#closed-hat)
- [Delay](#delay)
- [Reverb](#reverb)
- [Bus](#bus)
- [Glue](#glue)
- [Lo-Fi](#lo-fi)
- [Sequencer](#sequencer)

## Global

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 176 | Metal Tune | −50 … 50 st | 0 st |
| 177 | Hat Choke | Off · On | On |
| 178 | Velocity | 0 … 100 % | 70 % |
| 179 | Age | 0 … 100 % | 25 % |
| 180 | MIDI Map | Pads · GM | Pads |
| 185 | Ping-Pong | Off · On | On |
| 189 | Drive On | Off · On | Off |
| 198 | Volume | 0 … 100 % | 40 % |
| 201 | Free Tempo | 40 … 220 | 120 |
| 202 | Steps | 1 … 16 | 16 |
| 203 | Pattern Bars | 1 · 2 · 4 | 1 |
| 204 | Swing | 0 … 100 % | 0 % |
| 205 | Accent | 0 … 100 % | 55 % |
| 206 | Flam Time | 5 … 60 ms | 22 ms |

## Bass Drum

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 0 | Bass Drum Tune | −50 … 50 st | 0 st |
| 1 | Bass Drum Click | 0 … 100 % | 30 % |
| 2 | Bass Drum Decay | 0 … 100 % | 45 % |
| 3 | Bass Drum Punch | 0 … 100 % | 42 % |
| 4 | Bass Drum Drive | 0 … 100 % | 0 % |
| 5 | Bass Drum Level | 0 … 100 % | 80 % |
| 6 | Bass Drum Pan | −50 … 50 (left … right) | 0 |
| 7 | Bass Drum Delay Send | 0 … 100 % | 0 % |
| 8 | Bass Drum Reverb Send | 0 … 100 % | 0 % |
| 9 | Bass Drum Mute | Off · On | Off |
| 10 | Bass Drum Solo | Off · On | Off |

## Snare Drum

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 11 | Snare Drum Tune | −50 … 50 st | 0 st |
| 12 | Snare Drum Tone | 0 … 100 % | 50 % |
| 13 | Snare Drum Decay | 0 … 100 % | 45 % |
| 14 | Snare Drum Snappy | 0 … 100 % | 50 % |
| 15 | Snare Drum Drive | 0 … 100 % | 0 % |
| 16 | Snare Drum Level | 0 … 100 % | 72 % |
| 17 | Snare Drum Pan | −50 … 50 (left … right) | 0 |
| 18 | Snare Drum Delay Send | 0 … 100 % | 0 % |
| 19 | Snare Drum Reverb Send | 0 … 100 % | 0 % |
| 20 | Snare Drum Mute | Off · On | Off |
| 21 | Snare Drum Solo | Off · On | Off |

## Low Tom

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 22 | Low Tom Tune | −50 … 50 st | 0 st |
| 23 | Low Tom Tone | 0 … 100 % | 35 % |
| 24 | Low Tom Decay | 0 … 100 % | 45 % |
| 25 | Low Tom Noise | 0 … 100 % | 40 % |
| 26 | Low Tom Drive | 0 … 100 % | 0 % |
| 27 | Low Tom Level | 0 … 100 % | 66 % |
| 28 | Low Tom Pan | −50 … 50 (left … right) | −12 |
| 29 | Low Tom Delay Send | 0 … 100 % | 0 % |
| 30 | Low Tom Reverb Send | 0 … 100 % | 0 % |
| 31 | Low Tom Mute | Off · On | Off |
| 32 | Low Tom Solo | Off · On | Off |

## Mid Tom

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 33 | Mid Tom Tune | −50 … 50 st | 0 st |
| 34 | Mid Tom Tone | 0 … 100 % | 35 % |
| 35 | Mid Tom Decay | 0 … 100 % | 45 % |
| 36 | Mid Tom Noise | 0 … 100 % | 40 % |
| 37 | Mid Tom Drive | 0 … 100 % | 0 % |
| 38 | Mid Tom Level | 0 … 100 % | 66 % |
| 39 | Mid Tom Pan | −50 … 50 (left … right) | 0 |
| 40 | Mid Tom Delay Send | 0 … 100 % | 0 % |
| 41 | Mid Tom Reverb Send | 0 … 100 % | 0 % |
| 42 | Mid Tom Mute | Off · On | Off |
| 43 | Mid Tom Solo | Off · On | Off |

## Hi Tom

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 44 | Hi Tom Tune | −50 … 50 st | 0 st |
| 45 | Hi Tom Tone | 0 … 100 % | 35 % |
| 46 | Hi Tom Decay | 0 … 100 % | 45 % |
| 47 | Hi Tom Noise | 0 … 100 % | 40 % |
| 48 | Hi Tom Drive | 0 … 100 % | 0 % |
| 49 | Hi Tom Level | 0 … 100 % | 66 % |
| 50 | Hi Tom Pan | −50 … 50 (left … right) | 12 |
| 51 | Hi Tom Delay Send | 0 … 100 % | 0 % |
| 52 | Hi Tom Reverb Send | 0 … 100 % | 0 % |
| 53 | Hi Tom Mute | Off · On | Off |
| 54 | Hi Tom Solo | Off · On | Off |

## Low Conga

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 55 | Low Conga Tune | −50 … 50 st | 0 st |
| 56 | Low Conga Tone | 0 … 100 % | 30 % |
| 57 | Low Conga Decay | 0 … 100 % | 40 % |
| 58 | Low Conga Slap | 0 … 100 % | 35 % |
| 59 | Low Conga Drive | 0 … 100 % | 0 % |
| 60 | Low Conga Level | 0 … 100 % | 66 % |
| 61 | Low Conga Pan | −50 … 50 (left … right) | 14 |
| 62 | Low Conga Delay Send | 0 … 100 % | 0 % |
| 63 | Low Conga Reverb Send | 0 … 100 % | 0 % |
| 64 | Low Conga Mute | Off · On | Off |
| 65 | Low Conga Solo | Off · On | Off |

## Mid Conga

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 66 | Mid Conga Tune | −50 … 50 st | 0 st |
| 67 | Mid Conga Tone | 0 … 100 % | 30 % |
| 68 | Mid Conga Decay | 0 … 100 % | 40 % |
| 69 | Mid Conga Slap | 0 … 100 % | 35 % |
| 70 | Mid Conga Drive | 0 … 100 % | 0 % |
| 71 | Mid Conga Level | 0 … 100 % | 66 % |
| 72 | Mid Conga Pan | −50 … 50 (left … right) | 6 |
| 73 | Mid Conga Delay Send | 0 … 100 % | 0 % |
| 74 | Mid Conga Reverb Send | 0 … 100 % | 0 % |
| 75 | Mid Conga Mute | Off · On | Off |
| 76 | Mid Conga Solo | Off · On | Off |

## Hi Conga

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 77 | Hi Conga Tune | −50 … 50 st | 0 st |
| 78 | Hi Conga Tone | 0 … 100 % | 30 % |
| 79 | Hi Conga Decay | 0 … 100 % | 40 % |
| 80 | Hi Conga Slap | 0 … 100 % | 35 % |
| 81 | Hi Conga Drive | 0 … 100 % | 0 % |
| 82 | Hi Conga Level | 0 … 100 % | 66 % |
| 83 | Hi Conga Pan | −50 … 50 (left … right) | −6 |
| 84 | Hi Conga Delay Send | 0 … 100 % | 0 % |
| 85 | Hi Conga Reverb Send | 0 … 100 % | 0 % |
| 86 | Hi Conga Mute | Off · On | Off |
| 87 | Hi Conga Solo | Off · On | Off |

## Rim Shot

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 88 | Rim Shot Tune | −50 … 50 st | 0 st |
| 89 | Rim Shot Tone | 0 … 100 % | 50 % |
| 90 | Rim Shot Decay | 0 … 100 % | 40 % |
| 91 | Rim Shot Hard | 0 … 100 % | 45 % |
| 92 | Rim Shot Drive | 0 … 100 % | 0 % |
| 93 | Rim Shot Level | 0 … 100 % | 66 % |
| 94 | Rim Shot Pan | −50 … 50 (left … right) | 8 |
| 95 | Rim Shot Delay Send | 0 … 100 % | 0 % |
| 96 | Rim Shot Reverb Send | 0 … 100 % | 0 % |
| 97 | Rim Shot Mute | Off · On | Off |
| 98 | Rim Shot Solo | Off · On | Off |

## Claves

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 99 | Claves Tune | −50 … 50 st | 0 st |
| 100 | Claves Tone | 0 … 100 % | 20 % |
| 101 | Claves Decay | 0 … 100 % | 40 % |
| 102 | Claves Hard | 0 … 100 % | 20 % |
| 103 | Claves Drive | 0 … 100 % | 0 % |
| 104 | Claves Level | 0 … 100 % | 66 % |
| 105 | Claves Pan | −50 … 50 (left … right) | −14 |
| 106 | Claves Delay Send | 0 … 100 % | 0 % |
| 107 | Claves Reverb Send | 0 … 100 % | 0 % |
| 108 | Claves Mute | Off · On | Off |
| 109 | Claves Solo | Off · On | Off |

## Hand Clap

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 110 | Hand Clap Tune | −50 … 50 st | 0 st |
| 111 | Hand Clap Tone | 0 … 100 % | 50 % |
| 112 | Hand Clap Decay | 0 … 100 % | 45 % |
| 113 | Hand Clap Spread | 0 … 100 % | 45 % |
| 114 | Hand Clap Drive | 0 … 100 % | 0 % |
| 115 | Hand Clap Level | 0 … 100 % | 70 % |
| 116 | Hand Clap Pan | −50 … 50 (left … right) | 0 |
| 117 | Hand Clap Delay Send | 0 … 100 % | 0 % |
| 118 | Hand Clap Reverb Send | 0 … 100 % | 0 % |
| 119 | Hand Clap Mute | Off · On | Off |
| 120 | Hand Clap Solo | Off · On | Off |

## Maracas

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 121 | Maracas Tune | −50 … 50 st | 0 st |
| 122 | Maracas Tone | 0 … 100 % | 50 % |
| 123 | Maracas Decay | 0 … 100 % | 40 % |
| 124 | Maracas Length | 0 … 100 % | 30 % |
| 125 | Maracas Drive | 0 … 100 % | 0 % |
| 126 | Maracas Level | 0 … 100 % | 60 % |
| 127 | Maracas Pan | −50 … 50 (left … right) | 18 |
| 128 | Maracas Delay Send | 0 … 100 % | 0 % |
| 129 | Maracas Reverb Send | 0 … 100 % | 0 % |
| 130 | Maracas Mute | Off · On | Off |
| 131 | Maracas Solo | Off · On | Off |

## Cowbell

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 132 | Cowbell Tune | −50 … 50 st | 0 st |
| 133 | Cowbell Tone | 0 … 100 % | 40 % |
| 134 | Cowbell Decay | 0 … 100 % | 45 % |
| 135 | Cowbell Ring | 0 … 100 % | 40 % |
| 136 | Cowbell Drive | 0 … 100 % | 0 % |
| 137 | Cowbell Level | 0 … 100 % | 62 % |
| 138 | Cowbell Pan | −50 … 50 (left … right) | −10 |
| 139 | Cowbell Delay Send | 0 … 100 % | 0 % |
| 140 | Cowbell Reverb Send | 0 … 100 % | 0 % |
| 141 | Cowbell Mute | Off · On | Off |
| 142 | Cowbell Solo | Off · On | Off |

## Cymbal

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 143 | Cymbal Tune | −50 … 50 st | 0 st |
| 144 | Cymbal Tone | 0 … 100 % | 50 % |
| 145 | Cymbal Decay | 0 … 100 % | 55 % |
| 146 | Cymbal Attack | 0 … 100 % | 45 % |
| 147 | Cymbal Drive | 0 … 100 % | 0 % |
| 148 | Cymbal Level | 0 … 100 % | 62 % |
| 149 | Cymbal Pan | −50 … 50 (left … right) | 12 |
| 150 | Cymbal Delay Send | 0 … 100 % | 0 % |
| 151 | Cymbal Reverb Send | 0 … 100 % | 0 % |
| 152 | Cymbal Mute | Off · On | Off |
| 153 | Cymbal Solo | Off · On | Off |

## Open Hat

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 154 | Open Hat Tune | −50 … 50 st | 0 st |
| 155 | Open Hat Tone | 0 … 100 % | 50 % |
| 156 | Open Hat Decay | 0 … 100 % | 42 % |
| 157 | Open Hat Attack | 0 … 100 % | 35 % |
| 158 | Open Hat Drive | 0 … 100 % | 0 % |
| 159 | Open Hat Level | 0 … 100 % | 62 % |
| 160 | Open Hat Pan | −50 … 50 (left … right) | −6 |
| 161 | Open Hat Delay Send | 0 … 100 % | 0 % |
| 162 | Open Hat Reverb Send | 0 … 100 % | 0 % |
| 163 | Open Hat Mute | Off · On | Off |
| 164 | Open Hat Solo | Off · On | Off |

## Closed Hat

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 165 | Closed Hat Tune | −50 … 50 st | 0 st |
| 166 | Closed Hat Tone | 0 … 100 % | 50 % |
| 167 | Closed Hat Decay | 0 … 100 % | 40 % |
| 168 | Closed Hat Attack | 0 … 100 % | 30 % |
| 169 | Closed Hat Drive | 0 … 100 % | 0 % |
| 170 | Closed Hat Level | 0 … 100 % | 66 % |
| 171 | Closed Hat Pan | −50 … 50 (left … right) | −6 |
| 172 | Closed Hat Delay Send | 0 … 100 % | 0 % |
| 173 | Closed Hat Reverb Send | 0 … 100 % | 0 % |
| 174 | Closed Hat Mute | Off · On | Off |
| 175 | Closed Hat Solo | Off · On | Off |

## Delay

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 181 | Delay Time | 1/16 · 1/8T · 1/8 · 1/4T · 1/8D · 1/4 · 1/4D · 1/2 | 1/8D |
| 182 | Delay Feedback | 0 … 100 % | 35 % |
| 183 | Delay Tone | 0 … 100 % | 55 % |
| 184 | Delay Return | 0 … 100 % | 50 % |

## Reverb

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 186 | Reverb Size | 0 … 100 % | 35 % |
| 187 | Reverb Damp | 0 … 100 % | 50 % |
| 188 | Reverb Return | 0 … 100 % | 50 % |

## Bus

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 190 | Bus Drive | 0 … 100 % | 30 % |
| 191 | Bus Drive Tone | 0 … 100 % | 60 % |

## Glue

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 192 | Glue On | Off · On | Off |
| 193 | Glue Amount | 0 … 100 % | 40 % |
| 194 | Glue Release | 0 … 100 % | 40 % |

## Lo-Fi

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 195 | Lo-Fi On | Off · On | Off |
| 196 | Lo-Fi Bits | 0 … 100 % | 40 % |
| 197 | Lo-Fi Rate | 0 … 100 % | 30 % |

## Sequencer

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 199 | Sequencer | Off · On | Off |
| 200 | Sequencer Sync | Free · Host | Host |


[← back to the README](../README.md)
