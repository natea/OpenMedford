# Draft data requests (task 1.10)

**None of these drafts has been sent.** They are drafts for the owner to review, edit and send, or not. No agent sends, posts or emails them.

Drafted 2026-12-27 UTC from the Stage 1 lane results. Every dataset, URL and count in them comes from a lane document, named in the draft.

| Draft | Recipient (by office) | What it asks |
| --- | --- | --- |
| [planning-zoning.md](planning-zoning.md) | Planning office | The zoning map as a file, the edition and date of the zoning ordinance, which zoning layer is current, and reuse terms |
| [assessor-engineering-gis.md](assessor-engineering-gis.md) | Assessing Department, with the Engineering Department (GIS) | Reuse terms for the public City GIS layers (parcels, structure outlines with `HEIGHT` and `ELEV`, address points, sidewalks, centerlines, zoning, parks, tree inventory, yearly plantings), the unit, method and capture date of `HEIGHT` and `ELEV`, and the assessor plan sheets |
| [tree-warden.md](tree-warden.md) | Tree Warden (Forestry) | The tree inventory and planting lists, a link to each file, two count questions, and reuse terms |
| [treesmedford.md](treesmedford.md) | TreesMedford | What inventory or planting data TreesMedford holds, whether it differs from the City's, and on what terms it could be shared |
| [parks-recreation.md](parks-recreation.md) | Recreation Department | Which spelling is right for Brook or Brooks Park and Royall or Royal Park, and where three unmapped parks are (Hormel Stadium Facility, Riverbend Park, Memorial Park). Added 2026-12-27 from `docs/medford/parks-to-check.md`. |

## Before sending

- Replace `[your name]`, `[your contact]`, `[date]` and `[repository link]`. Add the recipient's office address from the City's site. The drafts name offices only, never staff.
- TreesMedford's contact address was not recorded by any lane. Find it on the group's own site before sending.
- Check that every link still opens. Several City file links were seen only in Internet Archive copies, because the City site refused automated requests (`docs/medford/city-sources.md`).
- Send each letter once. Record the date sent and any answer as an evidence note, not in these drafts.

## Verification

Each draft names the dataset, the intended public use and the license question. Checked with:

```sh
python3.13 -I -c "
import pathlib,re
for p in sorted(pathlib.Path('docs/medford/requests').glob('*.md')):
    if p.name=='README.md': continue
    t=p.read_text()
    print(p.name,'urls',len(re.findall(r'https?://',t)),'use',('non-commercial' in t),'license',('PDDL' in t and 'CC0' in t),'placeholders',('[your name]' in t and '[your contact]' in t))"
```

Output on 2026-12-27:

```text
assessor-engineering-gis.md urls 2 use True license True placeholders True
parks-recreation.md urls 1 use True license False placeholders True
planning-zoning.md urls 7 use True license True placeholders True
tree-warden.md urls 4 use True license True placeholders True
treesmedford.md urls 2 use True license True placeholders True
```

The Assessor and Engineering draft and the Tree Warden draft give most layer addresses as paths after one base URL, so their URL counts are low. The Recreation draft asks about park names only, not reuse terms, so it has no license question; the parks layer's terms are asked in the Assessor and Engineering draft.
