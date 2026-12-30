# Proposal

## Why

The Medford Walk always shows a fixed light, whatever the day outside is like. The Cambridge Walk already has a "Live Cambridge" light: the real sun position, current weather, falling rain or snow and clouds that drift with the wind. All of it lives in shared code under `viewer/` that the Medford Walk already imports from. `medford/walk/src/light.mjs` leaves the live light out only because nobody wired it. Reusing it gives Medford live weather with no new weather code to maintain.

An earlier draft of this change built a separate Medford weather module with its own Open-Meteo request, icons and a place lookup. The owner chose to adapt the upstream feature instead (2026-12-29).

## What Changes

- **Live Medford in the Light menu.** A new entry in the Display menu's Light list. Choosing it sets the illustrated sky from the real sun position and the current weather: cloud cover, fog, night, falling rain or snow, and cloud drift with the wind. It is off by default and the default view is unchanged. The choice stays in the link as `?light=live`.
- **A "Medford now" line.** While Live Medford is on, the page shows the time, temperature, conditions and the source of the reading with the time it was reported.
- **The shared weather module, unchanged.** The Walk calls `watchLiveWeather` from `viewer/live-weather.js`. It asks the National Weather Service for the latest observation at Boston Logan (station KBOS) and falls back to Open-Meteo. Both requests are made only while Live Medford is on.
- **Stated limits.** The module's location is Cambridge City Hall, about 3 miles from Medford Square, and the station is Logan Airport. The page and the README say so. The sun angle differs by a small fraction of a degree. The Open-Meteo fallback is a model estimate for the Cambridge point.
- **Honest failure.** When neither service answers, or the reading is more than 90 minutes old, the line reads "Solar time only (weather offline)" and the sky follows the sun alone. No temperature or condition is filled in.
- Out of scope: weather icons, a Medford-specific weather point, the Open-Meteo geocoding API, forecasts, alerts, wet-street reflections, the Time Machine, weather on the Medford home pages, and any edit to `viewer/` or to the Cambridge Walk.

## Capabilities

### New Capabilities
- `live-weather`: The optional Live Medford light in the Medford Walk: when the Walk may ask a weather service, what the status line shows and how it names its source and limits, what happens with no reading, and which weather effects are illustration.

### Modified Capabilities
(none)

## Impact

- **Medford Walk source:** `medford/walk/src/light.mjs` (the Live Medford entry, the weather watcher, the status line, rain and snow, cloud drift), `medford/walk/src/life.mjs` (lamps lit at night under Live Medford), `medford/walk/walk.css` (the status line), `medford/walk/README.md`, tests in `medford/walk/walk.test.mjs`.
- **Shared code, read only:** imports `watchLiveWeather` from `viewer/live-weather.js` and `precipitation` from `viewer/rain.js`, and uses the existing `lighting.set(name, plain, compact, live)` and `lighting.drift` in `viewer/lighting.js`. No file under `viewer/`, `walk/` or any Cambridge output is edited, so Cambridge outputs stay byte-identical.
- **Generated outputs:** `medford/walk/app.js` and the digest in `medford/walk/index.html`, rebuilt with `node medford/walk/bundle.mjs`.
- **Outside services:** `api.weather.gov` and, as fallback, `api.open-meteo.com`, both without a key, contacted only while Live Medford is on. Each sees the visitor's IP address, as any server does. The requests carry a fixed station or point, never the visitor's or the walker's position. Open-Meteo's free API is for non-commercial use with attribution; the status line names the source of each reading.
- **Dependencies:** none new.
