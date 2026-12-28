# Product

<!-- impeccable:product-schema 1 -->

Open Medford, the site at openmedford.org. Confirmed by the owner on 2026-12-28 (Open Artifacts page AUJBp46SjQons4AV).

## Platform

web

## Users

People who live in Medford, Massachusetts, and people thinking about moving there, served equally: both want to see a street, a block or a building before they go. A second audience is neighbours who want to help, by checking a fact or sending a dated photo or record.

## Product Purpose

Let anyone walk Medford's streets in 3D and see what the public record says about any building and parcel, with live MBTA buses and trains moving through the same scene. Success means a visitor steps into the Walk, and some of them come back to help fix the record.

## Positioning

Every building, parcel and street is drawn from a named public record with its date (City of Medford, MassGIS, OpenStreetMap, MBTA). Illustration is labelled and can be switched off. Listing sites and map apps do not show the record behind what you see, or let you correct it.

## Operating Context

Static pages served from a Cloudflare Worker with static assets (deploy/). Site pages have no build step and fetch nothing from other hosts: no web fonts, no third-party scripts; each page sets a strict Content-Security-Policy. The Walk, atlas, map, streets, trees and transit tools are their own apps under medford/ and keep their own styles.

## Capabilities and Constraints

- The Walk: eye-height or rooftop view on any street, address search, tap a building for its assessor record, start where you are (`walk/#here`), named places (Medford Square, West Medford, Wellington, Tufts, the Mystic Lakes, the Fells).
- Live MBTA departures, live vehicles and ride along; SeeClickFix reports nearby.
- Also: the 3D atlas, parcel map, street map, tree finder and transit map.
- Q&A (medford/qa/), How it was made, Specs, Contact (form handled by the Worker).

## Brand Commitments

- The name Open Medford and the existing mark (medford/home/mark.svg: house roofs and a river on an ink tile).
- Credit Open Cambridge as the work this is built on. Say plainly that this is not a City site.
- Required credits: "© OpenStreetMap contributors" and "City of Medford GIS: reuse terms unconfirmed".
- Copy: plain, active, specific sentences. No stacked kicker, slogan and intro. No "not X but Y" contrasts. Real counts only.
- It must not feel like a real-estate listing site, a City government portal or a tech startup launch page: it is a neighbour's project with real records.

## Evidence on Hand

- Real screenshots in medford/home/previews/: the Walk on High Street (walk.jpg), a live ride along on a Green Line E train (ride.jpg), the atlas, parcel map, street map, tree finder and transit map.
- Real counts: 14,823 parcels and 17,942 structures.
- No testimonials, user numbers or press exist. Do not invent any.

## Product Principles

1. Every claim names its source and its date.
2. Show the place first, explain it second.
3. Keep illustration and record visibly apart.
4. Anyone can check it, and anyone can help fix it.

## Accessibility & Inclusion

WCAG AA contrast, full keyboard access, and pages that work on a phone.
