# Design

## Context

The Cambridge Walk's live light is made of shared pieces, all under `viewer/`:

- `live-weather.js`: `watchLiveWeather(update)` paints at once from the sun position, fetches the National Weather Service observation for KBOS and falls back to Open-Meteo, repaints every minute and refetches every 10 minutes. It calls `update(look, status, source)` and returns a stop function.
- `lighting.js`: `createLighting(...).set(name, plain, compact, live)` takes that look when `name` is `"live"`, and `drift(wind, dt)` moves the clouds.
- `rain.js`: `precipitation(kind, pixelRatio)` returns the falling rain or snow points.

`medford/walk/src/light.mjs` already builds its light with `createLighting` and already offers the same static looks. `lightName` already accepts `"live"`. What is missing is the menu entry, the watcher, the status line and the particles.

Latitude, longitude and the station are constants inside `live-weather.js`. Cambridge files are the regression fixture and are not edited.

## Goals / Non-Goals

**Goals:** Live Medford as a light choice, with the same sky, rain, snow and cloud drift as Cambridge; a status line that says where the reading came from; no request unless chosen; no edit to shared or Cambridge files.

**Non-Goals:** icons, a Medford weather point, geocoding, forecasts, wet-street reflections, the Time Machine.

## Decisions

### 1. Import the shared module unchanged

`light.mjs` imports `watchLiveWeather` and uses the look it hands back. Alternatives: a Medford copy with Medford's point (drifts from upstream and has to be kept in step), or adding parameters to the shared file (edits a Cambridge file). The cost of importing unchanged is that the sun is computed for Cambridge City Hall and the Open-Meteo fallback asks for that point. Both are about 3 miles from Medford Square. KBOS is the nearest hourly station for both cities. The status line and README state this.

### 2. The watcher runs only while Live Medford is drawn

`light.mjs` starts the watcher when the look is `live` and the style is Illustrated, and stops it otherwise. Stopping clears the look held, removes the particles and hides the line. This keeps the Walk's rule that no third-party request is made unless the visitor asks.

`watchLiveWeather` calls back once before it returns. The first call only stores the look; later calls reapply the light.

### 3. The status line

A `div#liveWeather` with `role="status"` created by `light.mjs`, reading "Medford now · " and the module's status text. Its `title` and a short visible note give the limits: "Weather observed at Boston Logan (NWS KBOS) or estimated by Open-Meteo for Cambridge, about 3 miles away. Sky, rain and snow are illustration." The words "Open-Meteo" link to open-meteo.com, as its licence asks.

### 4. Rain, snow and drift

The particles are added to the scene when the look reports `rain` or `snow` and disposed when it stops. Each frame advances their time and wind drift and sets the street height and slope under the camera from the Medford terrain. `lighting.drift` moves the clouds. When the system asks for reduced motion the particles are not drawn and the clouds do not drift.

### 5. Lamps at night

`life.mjs` lights lamps and vehicle lights when `light.look()` is the dusk look. `light.look()` keeps returning the menu value, so the link and menu are unchanged. A new `light.dusk()` says whether the drawn light is dusk or night: the Blue hour look, or Live Medford with a night factor above zero or the dusk look chosen by the sun. `life.mjs` asks that instead.

### 6. The default tune applies only to the default look

`TUNE` is applied only when the look is `springAfterRain`, so Live Medford takes the shared look as Cambridge draws it.

## Risks / Trade-offs

- **The reading is not Medford's.** Logan is on the harbour and can differ from Medford in temperature, fog and showers. Mitigation: the line names the station and the note says so.
- **Upstream may change the module's interface.** Mitigation: a test asserts the exports used exist, so a merge that changes them fails the suite.
- **Night was never tuned for Medford.** The shared night dims the sun and tints the sky; Medford's own materials may read too dark or too bright. Mitigation: compare screenshots at night and dusk before release; listed as unverified until done.
- **Third-party requests.** Mitigation: off by default, stated in the README.

## Migration Plan

None. The change is additive and off by default. Removing the menu entry removes the feature.

## Open Questions

- Whether a Medford point for Open-Meteo is worth a small upstream change that lets the shared module take coordinates. Not needed for this change.
