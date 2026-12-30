# Tasks

## 1. Live Medford light

- [x] 1.1 Add `live` ("Live Medford") to `LOOKS` in `medford/walk/src/light.mjs` and start and stop `watchLiveWeather` as design decision 2 describes, passing the look held to `lighting.set`. Verify: `node --test medford/walk/walk.test.mjs` passes with a test that `LOOKS` holds `live` and that the shared exports used exist.
- [x] 1.2 Add the status line with its source note and Open-Meteo link, and its style in `medford/walk/walk.css`. Verify: with Live Medford on, the line shows the time and a source or "Solar time only (weather offline)"; with another light it is hidden.
- [x] 1.3 Draw rain and snow from `viewer/rain.js` and drift the clouds, skipping both under reduced motion. Verify: with a forced rain look the particles are in the scene; after choosing Daylight they are gone.
- [x] 1.4 Add `light.dusk()` and have `medford/walk/src/life.mjs` use it for lamps. Verify: Blue hour still lights the lamps; the walk tests pass.

## 2. Words and build

- [x] 2.1 Update `medford/walk/README.md`: the Light section, and the statement about third-party requests. Verify: the README names both services, when they are asked, and the Logan and Cambridge limits.
- [x] 2.2 Rebuild with `node medford/walk/bundle.mjs`. Verify: `node medford/walk/bundle.mjs --check` passes and `git status` shows no change under `viewer/`, `walk/` or `walk.html`.
- [x] 2.3 Run `python3 check_project.py` and `python3 check_project.py --viewer`. Verify: both pass.

## 3. Look at it

- [x] 3.1 Open the Medford Walk with `?light=live` in a browser at desktop and phone size and compare with the default light at the same place. Verify: screenshots of both; the status line does not cover the header controls.
- [x] 3.2 Check night and rain by forcing a look, at Medford Square and on a residential street. Verify: screenshots; anything that reads wrong is listed.
