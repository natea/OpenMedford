# Sound prototype sources

The prototype page ships **no audio files** of its own. It uses the Walk engine, [viewer/street-sound.mjs](../viewer/street-sound.mjs). Before the clips in [audio/sfx](../audio/sfx/SOURCES.md) load, every sound is synthesized in the browser at run time with the Web Audio API: oscillators, filtered noise generated with `Math.random()`, gain envelopes and panners. Once the clips load, buses, trains, the crowd, birds and splashes use them instead; the table below is the synthesized fallback.

| Sound | How it is made | Recording used | License |
| --- | --- | --- | --- |
| Car engine and tires | Sawtooth and triangle oscillators through a low-pass filter, plus band-passed white noise | None | Project MIT license |
| Bus pass-by | The same voice, lower pitch and louder. The "zroom" is the Doppler drop. | None | Project MIT license |
| Traffic bed | Brown noise, low-passed, gain set by nearby car count | None | Project MIT license |
| Crowd murmur | Pink noise through three drifting band-pass "vowel" filters | None | Project MIT license |
| Siren | Square wave sweeping 650 to 1,500 Hz every 4.2 s, Doppler-shifted | None | Project MIT license |
| Horn | Two square waves near 415 and 498 Hz (262 and 330 Hz for a bus) | None | Project MIT license |
| Crash | Decaying 95 to 38 Hz sine thump, band-passed noise crunch and high-passed noise grains | None | Project MIT license |
| Splash and slosh | Swept band-pass noise burst, low thump and short rising sine "bubbles" | None | Project MIT license |
| Crows, geese, songbirds | Sawtooth calls through a band-pass formant, or rising sine chirps | None | Project MIT license |

The synthesis recipes are original to this prototype. They are rough sketches of real sounds and do not imitate any specific recording.

## If a recording is added later

Add one row per file with the file path, the exact source URL, author, license (CC0 or CC BY 4.0 only), attribution text, date downloaded and any edits made. Do not add Epidemic Sound, Sonniss, Pixabay, BBC RemArc or MBTA audio. Their terms do not allow the files to sit in a public repository. See [docs/sound/explore.md](../docs/sound/explore.md).
