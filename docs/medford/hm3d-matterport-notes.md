# HM3D and Matterport: can they feed the Medford map and Walk?

Checked 2026-12-27. Research only. Nothing was downloaded, no account was used and no keys were made.

Short answer: do not put HM3D in the public site. A Matterport scan of a real Medford place, made or licensed by its owner, could be tried as a one-place pilot. It would be a linked or embedded illustration, never a record.

Some sources could only be read in part. The places where that matters say "not verified".

## 1. What HM3D contains

- 1,000 scans of "residential, commercial, and civic spaces". Source: [HM3D README](https://github.com/matterport/habitat-matterport-3dresearch) and [aihabitat.org HM3D page](https://aihabitat.org/datasets/hm3d/).
- The paper describes them as "multi-floor residences, stores, and other private indoor spaces". All were scanned with a Matterport Pro2 tripod camera. Source: [Ramakrishnan et al. 2021, section 3](https://arxiv.org/abs/2109.08238).
- Splits: 800 train, 100 val and 100 test scenes (paper, section 5). The test scenes "are held out for evaluation and not publicly released" ([aihabitat.org HM3D](https://aihabitat.org/datasets/hm3d/)). The README also offers a small "minival" set and an "example" set.
- Formats in the v0.2 download ([README](https://github.com/matterport/habitat-matterport-3dresearch), [habitat-sim DATASETS.md](https://github.com/facebookresearch/habitat-sim/blob/main/DATASETS.md)):
  - `glb`: textured meshes.
  - `habitat`: `*.basis.glb` (compressed textures), `*.basis.navmesh` (walkable area).
  - `semantic-annots`: `*.semantic.glb` and `*.semantic.txt` (object labels).
  - `semantic-configs`: `hm3d_annotated_*.scene_dataset_config.json`.
  - v0.1 also offered `obj+mtl` with JPG textures.
- Download sizes, v0.2, from the README tables:

| Split | glb | habitat | semantic-annots |
| --- | --- | --- | --- |
| example | 186 MB | 154 MB | 60 MB |
| minival | 464 MB | 390 MB | 240.6 MB |
| val | 4 GB | 3.3 GB | 2.0 GB |
| train | 32 GB | 27 GB | 8.1 GB |

- HM3D-Semantics v0.2: 216 of the spaces are annotated, with 142,646 object instances and 3,100 rooms. Source: [aihabitat.org HM3D-Semantics](https://aihabitat.org/datasets/hm3d-semantics/) and [paper](https://arxiv.org/abs/2210.05633).

## 2. Licence and access

The terms are the [Matterport End User License Agreement for Academic Use of Model Data](https://matterport.com/legal/matterport-end-user-license-agreement-academic-use-model-data), dated May 18, 2021. The README says: "This is available exclusively for academic, non-commercial uses." and "Access and use of the dataset are subject to the following Terms & Conditions", linking that agreement.

The clauses that matter for a public website (quoted from the agreement):

- 2.2: the licence is to use the dataset "for non-commercial academic purposes only". It is "limited, revocable, royalty-free, non-exclusive".
- 2.4(a)(i) and (ii): no use or distribution of the dataset, or of "Matterport Dataset Derived Information", for any non-academic purpose. Derived information includes "any information or technology derived from the Matterport Dataset".
- 2.4(a)(iv): you may not "use the Matterport Dataset to create interactive online experiences similar" to Matterport products, naming the 3D Showcase.
- 2.4(a)(vii): you may not "attempt to determine or extract the address, owner, or identity of any locations included in the Matterport Dataset, or any other personal information".
- 2.4(b): anything published must carry the agreement or a link to it. Anyone receiving a substantial portion must accept it through a recorded "click-wrap" step.
- 2.4(c): papers need "reasonably prominent attribution to the Matterport Dataset".
- 2.4(d): you give Matterport your name, email and academic institution.
- Section 3: the licence "terminates automatically" on any breach. Matterport may revise the agreement "at any time and without prior notice".

Access: the owner already requested access on the Matterport developer tools page. The approval now links to the GitHub repo, so access is granted to the owner. The [HM3D product page](https://matterport.com/habitat-matterport-3d-research-dataset) describes the same steps: a free Matterport account, then "Request Access" under Developer Tools.

What the accepted terms allow for a public website: in plain terms, very little. Open Cambridge and OpenMedford are public civic projects, not academic research. Publishing HM3D meshes or images in a walkable 3D viewer is close to the "interactive online experiences" clause. A public site also cannot run the click-wrap step the agreement requires for redistribution. Showing HM3D in the Walk would need written permission from Matterport. That is my reading, not legal advice.

What downloading would involve, for later if the owner decides to:

- The README lists direct `.tar` links on api.matterport.com for each split and format, for example `hm3d-example-glb-v0.2.tar` (186 MB) or `hm3d-minival-glb-v0.2.tar` (464 MB). The example set is also in the repo's `example/` folder.
- [habitat-sim DATASETS.md](https://github.com/facebookresearch/habitat-sim/blob/main/DATASETS.md) names a tool: make an API token at my.matterport.com Developer Tools, then run `python -m habitat_sim.utils.datasets_download --username <api-token-id> --password <api-token-secret> --uids hm3d_minival_v0.2`. The page warns the secret is shown only once. habitat-sim is now archived (read-only) on GitHub.
- The smallest useful look is the example set (about 186 MB of glb). Each tar is far over the 25 MiB per-file limit. Every scene would need cutting and compressing before it could be served at all.
- Never commit a token. Keep any download out of the repo.

## 3. Location

- Scans come "from spaces in 38 countries, and 181 geographic regions (states, provinces etc.)", and "In the United States, spaces are located in 43 states" ([paper, section 3](https://arxiv.org/abs/2109.08238); read in the NeurIPS PDF).
- No address, city or coordinate is published. The per-scene metadata on [aihabitat.org](https://aihabitat.org/datasets/hm3d/) is only rating, floors, rooms, furnishing and area.
- The licence forbids trying to work out the address, owner or identity of any space (2.4(a)(vii), quoted above).
- So we cannot know whether any scene is in Medford, and we are not allowed to try.
- Privacy handling: a summary of the arXiv appendix said Matterport tried to blur personal details such as faces, plates and street names, with owner consent. I could not confirm this in the text I read. Treat it as not verified.

## 4. Fit with this project

- Records: HM3D has no date, no address and no traceable source per scene. It can never be a record here.
- Illustration: anonymous interiors from unknown places in 38 countries would not illustrate any Medford building. Putting them inside a real footprint would mislead people.
- Privacy: these are private homes and shops. The project never stores faces, plates or personal details, and the blurring is not verified.
- Licence: academic and non-commercial only, with the online-experience and click-wrap limits above. A public site does not fit.
- Hosting: tars run from 186 MB to 32 GB. Cloudflare Pages allows 25 MiB per file.
- An offline, unpublished test (for example, measuring how a mesh looks in the Walk renderer) might fall under research use. It would still add nothing Medford-specific.

Conclusion: HM3D cannot be used in the public map or Walk.

## 5. What the Matterport developer account adds

Matterport has three tools ([developer overview](https://developers.matterport.com/overview/)):

- Embed SDK: controls an embedded Matterport Showcase iframe, with camera moves and custom overlays ([docs](https://developers.matterport.com/embed-sdk/)).
- Bundle SDK: "a self-hosted version of the Matterport Showcase" with access to the 3D scene graph.
- Model API (GraphQL): reads and edits model data. It can fetch "the OBJ mesh file, the point cloud file, panoramic imagery". It is server-side only ([API docs](https://developers.matterport.com/api/)).

Which spaces it can load:

- The API token "will give you access to every model that belongs to the admin's account". Collaborators "cannot access models through the API" ([API docs](https://developers.matterport.com/api/)).
- "Without PME, only public or unlisted spaces can be embedded in an external page." Private Model Embed "is available to Enterprise customers only" ([PME docs](https://developers.matterport.com/oauth/private-model-embed/)).
- So the Embed SDK can show any public or unlisted space whose owner lets it be embedded. The API only reaches spaces the account owns.

What one SDK key and one API token on the owner's plan would allow:

- The owner's devtools page shows 0 of 1 API tokens and 0 of 1 SDK keys active, with an "Upgrade your plan" prompt. That looks like the free tier.
- One SDK key: embed a public or unlisted Showcase on allowed domains you list ([Embed SDK docs](https://developers.matterport.com/embed-sdk/)), and script its camera and labels. The 3D still loads from Matterport inside their player. It is not hosted by us.
- One API token: read and edit details of spaces the account owns. "Our Model API is available to users at all account levels" ([API docs](https://developers.matterport.com/api/)). It would not reach other people's spaces.
- The free plan holds one active space ([Matterport plans](https://matterport.com/plans)).
- Exact costs of developer tools and of mesh downloads (MatterPak, E57) could not be read. The [pricing article](https://support.matterport.com/s/article/Developer-Tools-Pricing-and-Availability) did not load. A 2020 [announcement](https://matterport.com/blog/announcing-general-availability-matterport-developer-tools) says tiers depend on usage and charges start in production. Not verified.

Terms for reuse ([Matterport Services Agreement](https://matterport.com/legal/msa) and [Terms of Use](https://matterport.com/terms-of-use)):

- 8(c)(xii): no "derivative works of any Matterport Technology".
- 8(c)(ix): no "searchable database of Matterport content or data".
- 12(e), read only in summary: no "export, cache, bulk download, or host API Content outside the Platform except as expressly permitted". Not verified word for word.
- The Terms of Use ban scrapers and crawlers that collect "models, metadata, or other materials".
- The SDK docs say use of the SDK means agreeing to the Matterport SDK Agreement. Its link returned the general legal index, so I could not read it.

So: an embedded Showcase of a Medford public building is possible if the owner of that scan makes it public or unlisted and agrees. It stays in Matterport's player and on Matterport's servers. Copying the mesh into our static Walk is not what the terms allow without a separate licence.

## 6. Recommendation

1. HM3D: do not use. The licence is academic and non-commercial, the scenes are private spaces with no location, and none can be tied to Medford. Revisit only with written permission from Matterport, and even then only as clearly marked filler.
2. Matterport scans of Medford places: try a one-place pilot. Pick one public building whose owner (for example the City) already has a public Matterport tour, or agrees to scan one. Show it as a link, or an embedded Showcase that opens on click, from that building's page. Label it as an illustration with the scan date, the scan owner and a credit. Keep it out of the records layer.

Approvals needed before the pilot:

- The project owner: picking the place and agreeing to load a third-party iframe (it sends visitors' requests to Matterport).
- The rights holder of the scan: written permission to embed, and a check that the tour shows no people, plates, screens or papers.
- If we ever want the mesh in our own Walk: a written licence from the scan owner and from Matterport covering hosting a derived model.
- A human check of the SDK Agreement and current developer tools pricing, which I could not read.
