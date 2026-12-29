# Proposal

## Why

The Medford Walk's street life has cars, trucks, a sweeper and people, but nothing that follows a public schedule except the trains and buses. Kerbside collection is the one street event every resident knows by weekday. The City publishes the calendar (Waste and Recycling Services, July 2026 to June 2027), so the Walk can show trash, recycling and compost going out on the right day and say where each fact came from.

## What Changes

- **A collection calendar from the City's booklet.** Trash weekly. Recycling every other week, Blue or Green by the cart's lid, with Green weeks starting Monday 6 July 2026. Yard and leaves on the opposite week, 1 July to 18 December 2026 and 29 March to 30 June 2027. Labor Day, Thanksgiving, Christmas Day, New Year's Day and Memorial Day move that day and the rest of the week one day on. Outside the booklet's twelve months the Walk knows no calendar and draws nothing.
- **Street days from the City's street list.** Each listed street has a weekday and a lid colour. All sixteen lists are transcribed from the owner's saved copy of the City's page of 28 December 2026: 633 streets have one day. Streets the City splits between two days by house number or stretch have none until addresses can be matched.
- **A refuse truck.** One look-alike truck (green body, white cab, yellow arm, no name or logo) works a listed street on its day, stopping every house or two. On unlisted streets one passes now and then on any collection day.
- **Carts at the kerb.** On a listed street's day, houses and three-deckers put out a trash cart and, on the street's recycling week, a recycling cart with the City's lid colour.
- **Compost bins.** Garbage to Garden collects weekly on the trash day from a 12 gallon bin, by subscription. The Walk puts a bin at about one house in four as illustration.
- **Yard bags.** Paper leaf bags beside the carts on yard and leaves weeks.
- **A date override.** `?day=YYYY-MM-DD` shows another date.
- **Legend and README lines** that separate the City's facts (day, week, lid colour) from illustration (the truck, the hour, which houses, where the carts stand).

Out of scope: a compost truck (no source describes one), collection hours and routes (the City publishes none), buildings over four units, Cambridge.

## Capabilities

### New Capabilities
- `walk-collection-days`: kerbside trash, recycling, compost and yard collection in the Medford Walk on the City's published calendar and street days, with each fact's source.

### Modified Capabilities

None.

## Impact

- New: `medford/walk/src/waste.mjs`, `tour/traffic/garbage75.glb`.
- Changed: `medford/walk/src/life.mjs`, `cars.mjs`, `life-streets.mjs`, `life-props.mjs`, `style.mjs`, `walk.test.mjs`, `medford/walk/README.md`, `tour/traffic/README.md`; regenerated `medford/walk/app.js` and `index.html`.
- Cambridge outputs are untouched.
- The work is already built and uncommitted on branch `natea/detailed-trucks`. This change records it and the tasks still open.
