# THE GHOST ATLAS — the census of the standing city
> **WO-20260720c · the eyes of the outside architect.** THE GHOST PROTOCOL
> (GHOST_PROTOCOL.md) gives an architect the city's LAWS; this atlas gives
> it the city's CENSUS — what already stands, where, and what is genuinely
> empty. Born from the GHOST-BUILD-03 refusal (2026-07-20): the architect
> designed a throne onto the Tree of Life's own ground because it could not
> see. **No build order may target ground this atlas marks OCCUPIED without
> first sending an INFORMATION REQUEST and receiving the Builder's answer.**
> Maintained by the Builder; updated whenever a build lands. Companion to
> STATE.md (the ledger of HOW it was built — this is the map of WHAT stands).

## HOW TO USE THIS ATLAS (architect's contract)
1. Before drawing, find your target zone below. **OCCUPIED = ask first.**
   **EMPTY/OPEN = fair ground** (still subject to every law in the protocol).
2. Coordinates: right-handed, +Y up, **+Z = gate 0 (REUBEN) = the arrival
   axis**. Gates lie at azimuth k·π/6, k=0..11 (angle measured from +Z,
   `angOf(x,z)=atan2(x,z)`). Radii in meters from origin.
3. Number your orders **GHOST-BUILD-nn** (your own series). V-x, C-x, S-x,
   F-x, L-x, P-x are the Seer's blueprint lanes — never reuse them.
4. The live instruments: `__CITY.census()` (per-mesh tris at the current
   pose), `__CITY.colliders` (counts), `__CITY.houses` (figure slots),
   `__CITY.probe(x,z,...)` (collision truth), `__CITY.tours`. Ask the
   Builder to run any of them for you.


## WO 002 — CURRENT OCCUPANCY SUPPLEMENT (verified 2026-09-07)

> **Authoritative feature inventory lives in `STATE.md` → "WO 002 — CURRENT SNAPSHOT (verified 2026-09-07)".** This supplement records only what WO 002 observed about *occupancy and access*, and does not duplicate that inventory.
> Build: `283e713d5846b28df32f50b51580e2b27439a703`; protected `index.html` SHA256 `c301f201…6ad7991`; every observation carries a positive in-page build-identity assertion (Law 41). Desktop only — Apple M4 / Chromium 151 / ANGLE Metal, 1280×828, DPR 1, tier 2, hour fixed 0.5.
> **The radial/vertical organization and every protected-zone marking below are unchanged.** Nothing here grants access or construction permission. **An old "OPEN" or "UNBUILT" label is not current clearance**, and absence from one frame is not proof of an empty site.

| zone / anchor | observed occupant | instantiated extent | access status | evidence | pending |
|---|---|---|---|---|---|
| r 0–25 Tree plaza | Tree of Life (procedural); **mirror state active at the Tree plaza; reflected content not inspected in Pass One** | `__CITY.mirror` `{on, near:true here, str .32, 640×414}` | walked; **SACRED · IMMOVABLE, unchanged** | E-01 | reflected content inspection |
| r 70–110 districts | `buildEnterable` present in source, called conditionally | **not counted** | **UNVERIFIED** — see C-1 | source `:3368`, `:3633` | enterability count |
| ≈(70.96, 71.41) | **THE COUNCIL CHAMBER** anchor | 1 | anchor live; **not entered** | `__ROOMS.council` | ordinary user path |
| 4 stations on one avenue | **THE DISCOVERY PATH** | **4** anchors w/ facing vectors | anchors live; **not entered** | `__ROOMS.path` (len 4) | station-by-station check |
| ≈(−34.74, 95.60), hall 13.5×11.4×23.6 | **THE SPHERE OF THE CODEX** | 1 | anchor live; **not entered** | `__SPHERE` | hall entry |
| gate-2 reach ≈(−37.83, 9.58, 58.61) | **OPEN GATES** rose anchor | 1 of 9 exposed | anchor live | `__ROSE1` | nine roses enumerated |
| city-wide route | **THE SEVENTH TOUR** (`opengates`, 130 s) | enlisted, 7th of 7 | **enlisted, not flown** | `__CITY.tours` len 7 | end-to-end flight |
| r 180+ outer world | ring bodies + older impostor ranks | ring = **1 FIRST CITY + 11 sisters = 12** (from source) | **Horizon sampled; ring-body walkability and ordinary access not established in Pass One; no construction clearance** | E-04, `SISTER_ROSTER` | runtime roster not exposed; walkability untested |
| niches / wayfare | 12 niche spots, 25 wayfare glyphs | 12 / 25 | live | `__CITY.niches`, `__CITY.wayfare` | occupancy of each niche |

**Two interior captures were attempted and FAILED to establish anything.** Deep-linking to the council and sphere anchors placed the camera inside marble geometry; those frames prove a coordinate was reached, not that a room exists or can be entered. They are excluded from evidence. The anchors above stand on runtime getters, not on those frames.


## THE RADIAL MAP (ground level, walkable disc r<130 + roads beyond)

### r 0–25 · THE TREE OF LIFE PLAZA — **OCCUPIED · SACRED · IMMOVABLE**
- **THE TREE OF LIFE** at origin (§12): the city's heart by the Seer's
  sealed canon (Rev 22). Procedural great tree (trunk lathe + ten carrying
  boughs + crown canopy w/ breathing shader), **twelve fruit of light = one
  InstancedMesh** bearing the Supreme scrolls (all 12 lit, incl. 144/672/787)
  — tap a fruit, the verbatim reader opens. God-column, golden foot pool
  (THE WELLING shader), dais rings, witnesses' ground, royal-blue mosaic,
  mirror floor (tier 2). Zero-red law binds HERE (Law 3: pixel-scanned).
- Figure houses waiting: `treeOfLife`×1 (procedural stands, yields to GLB).
- **NOTHING may displace, crowd, or re-center this plaza. The center of the
  city is the Tree, never a throne.**

### r 25–70 · THE LIVING MIDDLE — **OCCUPIED (dense)**
- **THE STREET OF GOLD** (§10): the +Z avenue from gate 0 to the Tree —
  burnished gold pavement band, arcaded colonnades WITH gold capital
  collars + segmental arches (already built, merged, zero draws), garlands,
  lecterns, banners, walkers' processional paths (Law 15: never build on
  the circuits — fountain rings r≈11.2/12.4 local, street lines x≈±2.2–2.6).
- **THE FOUNTAIN COURT** (§11) centre (−52, 8): tiered marble fountain
  (hero GLB), spray, hour-linked RAINBOW bow, six lathe urns, four plinths
  (empty `fountainAngel` houses ×4), witness ring, gardens' ring r15.4 local.
- **THE GREAT SANCTUARY** (§13) x[42,86] z[−21,9]: walled hall (walls h18,
  its own colliders + floor platform y.4), glory columns, pavement pools,
  lectern column, eight-point-star nave inlay, altar platform + walkable
  ramp (its own closure), consecration column. `sanctuaryHost`×4 empty.
- **THE RIVER OF LIFE** (LOOP 10): spring under the throne dais →(2.12,z)
  channel down the throne approach → west run along z≈−34 → THE WEST
  AVENUE canal (z≈2.5, x−40..−112.5) → under-wall grate. Crossing stones,
  TWO BRIDGES (x=−77, −110.5 — each with stepped platform closures),
  weirs. Water is UNCROSSABLE except at bridges/stones (colliders enforce).
- **THE HEAVENLY MARKET** (V-1, near street): six stalls of GIFTS (scroll
  parchments, orbs of light, phials) — **no commerce, no human wares**
  (Seer's ruling). `marketKeeper`×6 empty.
- **THE COURT OF THE RAINBOW** (V-2, fountain court dressing).
- **TWELVE LIBRARIES OF LIGHT** (V-4 passes 1–2, the other Builder's lane):
  domed library houses (coffered oculus dome, floating lamp, gold spines,
  desks) with their OWN arc colliders r2.35 local — sixteen vault/library
  stations total serve 3,846 scrolls in shelves.

### r 70–110 · THE DISTRICTS & GATE PLAZAS — **OCCUPIED**
- **THE DISTRICTS** (§9): seeded gothic blocks between the avenues (three
  rings R=70/86/103) — facades w/ lancet glow windows (MAT.glowArch),
  buttresses, pinnacle forest (~160, one InstancedMesh), campanile needles,
  spires. Deterministic placement (rng-stream law: never disturb the draw
  order). **P-A THE OPEN DOORS:** ALL 60 district buildings (rings R=70/86/103) are
  now ENTERABLE — hollow marble shells via `buildEnterable`, a door facing
  the core, interior ceiling, 3 room styles (apse-chapel / hall of lamps /
  starlit room), each now FURNISHED — pilasters + gold cornice + blind arch,
  plus a focal piece (chapel altar+candlesticks / hall of 4 columns /
  central pedestal). Circle colliders replaced by 5 wall colSegs + furniture
  colliders; doorways open. Interiors are per-building GROUPS distance-culled (shown ≤40m, hidden
  else) so they cost nothing from the aerial/core — reclaimed ~166k tris
  (aerial 439k, headroom ~261k). CARRIED: benches, deeper apses, named
  halls, figure-house slots for the Seer's Meshy angels.

  > **WO 002 — 2026-09-07:** preserved as history; **UNVERIFIED as current guidance.** WO 002 confirmed the mechanism exists in source (`buildEnterable`, `index.html:3368`, called conditionally at `:3633`) but did **not** enter or enumerate a single interior, so "**ALL 60**" is not established by this order. See gap-list item 3 below, which says the opposite, and STATE.md conflict **C-1** — **PENDING SEAT 0**. **C-1 CURRENT GUIDANCE:** District-interior construction exists in source; the extent of ordinary enterability was not verified in Pass One. Neither the old 'all sixty enterable' statement nor the 'unbuilt' opportunity is current construction clearance.
- **TWELVE GATE PLAZAS** (§16) at r≈100 on each spoke: gold rings +
  medallions, pilgrim clusters, vault reveal grounds (each gate's scroll
  vault helix appears at ~15m), plaza circuits (keep 13.2m clear of centres).
- **THE THRONE HALL** (§14) centre (0,−72) r17 — **THE THRONE ALREADY
  EXISTS**: twin gothic thrones (Seer's Meshy GLB), 3-step dais (0,−79.5)
  w/ walkable closure, sea-of-glass annulus, emerald bow, seven lamps, 24
  elder seats, blind arcade, clerestory, dome, own wall-ring collider
  (opening |a|<24° south), interior-culling hysteresis, `nicheFigure`×12
  empty houses. INTERIOR budget law ≤350k binds inside.
- **C-2 VAULTS ILLUMINED** (§14.5) + THE HARVEST (§18.5): 16 stations,
  384 shelf points, every scroll opens verbatim (Law 4 — textContent only,
  144 sha `bc797d33ac634674` is the battery gate).

### r 110–130 · THE WALL RING & FOUNDATIONS — **OCCUPIED**
- **THE OUTER WALL** (§8) centreline r118.5 (WALL_R): 12 monumental gate
  portals (GLB, far-LOD), tribe nameplates, wall band collider w/ GATE_PASS
  ±0.016 rad openings, **THE RAMPARTS** — walkable wall-top (platform y8.5)
  w/ analytic rails + gate end-stops, stair tower at (−13..−24, 112.4).
- **TWELVE FOUNDATION COURSES** (LOOP 9 + L-1): the jewel bands y.35–7.34
  on the island's outer face, Rev 21:19–20 order.
- **THE WATERFALL TERRACE** (§15) sector 225°±18°: floor platform y.25
  r117–138.5, gold filigree railing r137.3, braziers, bench; **RIM FALLS**
  pour from the island face. The wall OPENS here (no gate) — by design.
- **THE INVISIBLE RIM RAIL** r127.4 (RAIL_R): clamps ground walkers from
  the void — **stands down over the causeway corridor AND the eleven
  highway corridors** (see next band). Any new outward walk must add its
  own exemption the same way.

### r 130–180 · THE OUTWARD ROADS — **OCCUPIED (new, sparse — expandable)**
- **THE ARRIVAL CAUSEWAY** (gate 0, |x|≤6, z 127–160): processional bridge
  — lace crest parapets, five plinth pairs (`causewayHost`×10 empty), lamps
  of the way, portal veil + THE APPROACH arrival moment. Its exemption
  corridor (|px|≤6.25, pz 100–160.5) is LOAD-BEARING — never re-clamp.
- **ELEVEN CELESTIAL HIGHWAYS** (WO-20260720b, gates 1–11): 8-wide marble
  decks r129.5–180 along each spoke, low parapets + gilt caps + glow
  borders. Deck edges clamp in resolveCollisions; one platform closure
  floors all corridors. **UNDERSIDE now built (GHOST-BUILD-05):** a central
  aqueduct arcade beneath each deck — four tapered hexagonal marble piers
  (r132→175, foot y-22) + three round marble arch-ribs rising from the -24
  cloud sea. All y<0, NO colliders (topside physics untouched).
- **ELEVEN OVERLOOK LANDING GROUNDS** (GHOST-BUILD-04, WO-20260720d): each
  highway ends in an octagonal marble pad (r6 @ spoke r180) — gold floor
  ring, rim parapet (entry face open), glow rim, and an arched marble
  portal (gold-capped pillars + keystone, own colliders) at r175. Physics:
  deck∪pad union clamp + pad platform closure; HUD area THE OVERLOOK.
  **UNDERSIDE now built (GHOST-BUILD-05):** a four-tier stepped inverted-
  octagonal marble buttress footing (rTop 6.0 → tip y-25.5) with gold
  step-trim under each pad, dissolving into the cloud. y<0, no colliders.
- **THE HIGHWAYS OF GLORY — THE LIGHT** (Seer beauty loop 1, 2026-07-20):
  lamps of the way (gold standard + white-gold glow flame above the bloom
  line) down every deck + around every pad rim, and a radiant glow at each
  arch keystone. Merged, +0 draws. (GHOST-BUILD-05 = the roads' underside
  structure; this = their light — the two lanes reconciled, no overlap.)
  **CARRIED (open reruns):** beefier/lower-springing arcade; tie last pier
  into the footing; edge piers / double arcade; a below-the-rim scout
  vantage; gates 7/8 decks past the terrace railing; pad lamps/finials;
  far-city viewing markers (await the Seer's names).

### r 180+ · THE SEA OF CLOUDS & THE NATIONS — **MOSTLY OPEN**
- Standing: the cloud-sea shader discs (sun-graded), rolling wisps, RIM
  FALLS mist, **the near-nation spire bands** (LOOP 6-D, r185–430 — reborn
  by THE GLORY OF THE NEARER NATIONS: the proven 14-B living-city treatment
  — window-wake at vespers, gilt tips, hour tint, bases dissolving into the
  sea — kept PALER/humbler than the bride and the far nations, Rev 21:24),
  the **far-city impostor cards** (THE JEWELED HORIZON, L-2 / 14-B, r660–800
  — sister cities on the horizon, aerial-tuned), THE PROCEDURAL HEAVEN dome,
  distant spires, motes. All visual fabric — **no walkable ground past
  r180**.
- **OPEN GROUND for future orders:** landing platforms at highway overlooks;
  outer islets; anything BELOW the rim (the underside from the sea).
  The far cities themselves are a declared Seer ambition ("we may go over
  there and build those ones too").


> **WO 002 — 2026-09-07:** the account in this zone predates **THE RING OF THE NATIONS**. It is preserved as history but is **superseded AS CURRENT GUIDANCE** for the outer world by STATE.md snapshot items **S-14 / S-15**. The near-nation spire bands (r 185–430) and far-city impostor cards (r 660–800) described here still stand and are **separate systems** from the later ring. The ring, read from `SISTER_ROSTER`, is **TWELVE bodies = THE FIRST CITY (az 18°, r 240) + ELEVEN gate-sisters** under the default `?ring=12L` — not twelve sisters plus the first. Rendering the nations does **not establish** walkable land, entrances, or ordinary access — and equally does **not certify that none exists**. Walkability and access here are **UNVERIFIED in Pass One, not absent**. No construction clearance.
## THE VERTICAL MAP
- y0: the disc (walkable r<130 via groundAt; platform closures elsewhere).
- y.25 terrace · y.4 sanctuary floor · y1.4 altar · y1.8 throne-hall dais
  top · y2.85/5.65 stair-tower landings · y8.5 THE RAMPARTS walk.
- The sky: sun mean az 232° el 16° (MEAN_SUN — everything aimed at the sun
  aims here); THE LIVING HOUR breathes dawn↔noon + vespers (?hour=).

## THE MOVING & INVISIBLE SYSTEMS (break these and the city dies)
- **Physics:** colCircles 294 · colBoxes 34 · colSegs 2 · ~10 platform
  closures · wall band + rampart rails + rim rail + hall ring — all in
  `resolveCollisions`/`groundAt` (GHOST-02/03 packets hold the raw code).
- **Draw discipline:** 8 baked P.* merges + InstancedMesh for repeats;
  aerial full-view ≈383k tris / ≈340 draws (2026-07-20). Budgets: ≤700k
  exterior / ≤350k interior, FPS floors 50/25 are the TRUE gate (Law 28).
- **THE HARVEST:** 3,846 scrolls; reader is verbatim-or-nothing; 144 sha
  `bc797d33ac634674` gates every commit. Data flows ONE WAY (Law 12).
- **THE SEER'S WINGS:** aerial/hover/orbit + SIX tours (scout · pilgrim ·
  river · ramparts · gates · stones) — all CatmullRom splines in
  GRAND_TOURS; `__CITY.runScoutTour()`, `scoutVantage(1|2|3)`.
- **Hero slots (P-C):** 10 slots, **53 empty houses awaiting the Seer's
  Meshy GLBs** — treeOfLife×1 (procedural stands) · throne×2 (GLB) ·
  fountain×1 (GLB) · gateArch×12 (GLB) · angelStatue×16 · fountainAngel×4
  · causewayHost×10 · marketKeeper×6 · nicheFigure×12 · sanctuaryHost×4.
  Figures arrive ONLY by GLB deposit (MESHY_RUNBOOK.md) — never primitives.

## GENUINELY OPEN GAPS (fair ground, priced lanes)
1. Highway reruns: ~~underside piers~~ **BUILT (GHOST-BUILD-05)**; still
   open — beefier/lower arcade, footing tie-in, edge piers, gate-7/8 re-seat.
2. ~~Overlook landings~~ **BUILT (GHOST-BUILD-04)** — outer islets past
   r186 remain open (new domain).
3. P-A THE OPEN DOORS: district-building interiors (priced, unbuilt).

   > **WO 002 — 2026-09-07:** this line and the r 70–110 entry above ("ALL 60 district buildings … are now ENTERABLE") **contradict each other inside this one document**. WO 002 verified only that `buildEnterable` is defined (`index.html:3368`) and called conditionally (`:3633`); it entered and counted **no** interior. Both statements are preserved unchanged. **DISPUTED — PENDING SEAT 0** (STATE.md snapshot conflict **C-1**). Until ruled, treat these interiors as **UNVERIFIED — not construction clearance**. **C-1 CURRENT GUIDANCE:** District-interior construction exists in source; the extent of ordinary enterability was not verified in Pass One. Neither the old 'all sixty enterable' statement nor the 'unbuilt' opportunity is current construction clearance.
4. The underside read (the island from the sea below): the HIGHWAY/PAD
   underside is now built (GHOST-BUILD-05, arches+footings rising from the
   cloud); the CITY-DISC underside (r<130, the island's own body from
   below) remains open.
5. The far sister cities (Seer ambition, awaits his order).
6. Anything the Seer's walkthrough circles name next (RERUN RULE).

## STANDING PROHIBITIONS (from the protocol, the ones builds trip most)
No figures/vegetation/audio by primitive (THE UPROOTING stands) · zero-red
on the Tree · canon (names, numbering, scripture, money) is the Seer's
alone · never two builders in one checkout (Law 32) · verbatim reader ·
one-way data · InstancedMesh-or-merge for anything repeated.

*Atlas first sealed 2026-07-20 by the Builder, on the Seer's order, after
the GHOST-BUILD-03 refusal. Update on every landed build.*

## 2026-12-12 · Built · permanent daylight

Global lighting correction only. All occupied ground, the Tree, throne hall, gateways, and figure slots retain their coordinates. All tiers use fixed daylight and zero cast shadows. Hour overrides can vary accents but cannot move the key or darken the sky. Gold inlays retain a warm minimum, and the plaza keeps its planar reflections. Verify via window.__CITY.daylight. Carried for review on physical iPad Safari. This is separate from GHOST-BUILD-05, already recorded above.

## Local architecture branch · 2026-12-12

Existing ground remains occupied. The Tree plaza has 12 ornamental bollards at radius 11.4 m and eight urns at radius 20.2 m with circle colliders. The throne remains in its hall. Other details include fountain water, street arches, balustrade filigree, gate trim, sanctuary and skyline ornament. Carry forward a visual check of the rampart alignment. The gap in its rail also appears in the older daylight reference. No new gate names or scripture.

## 2026-12-12 · Ramparts aligned on the existing wall

The earlier rail gap is resolved. The walk at radius 118.5 m and elevation 8.5 m has continuous mitered bays between openings. The gold rails sit 1.18 m either side of the centerline. The large finials now crown outer posts. The 12 gate openings and waterfall terrace opening remain clear. The existing stair tower and collision boundaries are unchanged. This is a repair within the established wall footprint. No additional ground is occupied.

## 2026-12-12 · District entrance clearances

The five north crown sites now share one bearing/radius list for shafts, collars, lace, pinnacles and collision. Bearings 158°, 166° and 194° occupy r112, while 174° and 186° remain at r101. Four cressets now occupy (50°,95), (167°,94), (193°,93), (252°,96). The other eight retain their sector midpoints at r95. All 60 district footprints and door axes remain fixed. Approach houses 29, 45 and 55 from the side along the lane where a neighboring wall limits straight travel (zero-based bldRecords).

## 2026-12-12 · Waterfall terrace crossing and outer wall

The terrace at 225° now has two levels. The ground passage remains open beneath a gold-edged marble vault. Its springers stand at ±(8° − 0.012 radians) from the terrace axis. The 8.5 m walk spans the five terrace bays, with continuous rails. Use the optional sixth probe argument feetY=8.5 to inspect the upper deck. The default tests the lower path. The twelve gate breaks remain. The outer rail has a low marble parapet and the 79 solid bays have exterior pointed frames. No change to the terrace bench, waterfall, or gate locations.

## 2026-12-12 · Mixed foundation stones

The 79 solid bays retain the same wall surfaces, radius and height. Two staggered courses of mixed gemstones occupy y 0.24–1.36 m, framed in gold. A white marble sill rises to y 1.52 m. The upper wall remains marble below the existing gold coping. Maximum sill edging reaches 1.255 m from the wall centerline, inside the existing collision band. The Foundations tour looks toward y 0.80 m from its original flight path. The terrace vault and all gate openings are unchanged.

## 2026-12-12 · Phases I–V review branch

Existing district windows, entrances and rooflines carry additional trim in 12 angular sectors. Existing gate pylons and arches carry ornamental open doors, pearls and light. Four avenue overlays and five compass junctions occupy the existing paving. No new occupied plots, changed colliders or relocated gates. Main gate details can be obscured by the existing sculpted portal from the causeway.

## 2026-12-12 · Phase VI and sanctuary visibility

The existing Tree remains centered at (0,0). Its braid, ten roots, branches, leaf surfaces, twelve fruit materials, pillar and pool inlay have been refined. Fruit anchors remain separate from the treeOfLife replacement slot. No new occupied ground. The sanctuary west doorway at x=42, centered on z=-6, determines the visible wedge of exterior geometry for an interior camera. Collision boundaries, reflected views, exterior views and the opening itself remain unchanged.

## 2026-12-12 · Phase VII

The existing Fountain Court tiers carry pearl and gilt accents, separated spillways, spray, impact rings and a feathered spectral bow. The western canal and its two crossings carry marble and gilded trim. Same footprint, decks, stone crossings, hero and angel slots. WATERS.white, WATERS.gold and WATERS.pearl are exterior geometry batches.

## 2026-12-12 · West Avenue outer bridge

Keep the south landing and approach clear through z=10 at x=-110.5. Gate 9 library now occupies (-110.5,13.2) and faces the bridge. Its guided arrival is (-110.5,8.6). Other gate offsets stay 6.2 m.

## 2026-12-12 · Phase VIII · Throne Hall upper arcade

Occupied above the paired columns at x=±6, z=-59.5, -63.8, -68.1 and -72.4. Six longitudinal arches carry the cornices. Eight outward arches meet the drum at the same z coordinates, above the windows. Keep the aisle, the view toward the Tree and the oculus open. The new work begins above y=9.28 and uses the existing pier footprints. No new floor obstacles.

## 2026-12-12 · Phase IX · Districts

All 60 district buildings retain their footprints and door clearances. Their 37 galleries are decorative, with solid gold coping and corbels. Keep the existing nine rose compositions and nameplates clear. The gallery height and belt course respect the host wall recorded in districtRoseFaces. Near trim uses the 62 m registry, furnishings use 40 m. No new walkable upper floors. Gate 9 remains at (-110.5,13.2).

## 2026-12-12 · Phase X · Skyline and rails

Existing district roofs, five northern spires, arcade, highway and overlook parapets carry new ornament. The Throne Hall lantern crown surrounds the open oculus. The 12 inspection cameras follow existing gate indices. Three low angles (4, 7, 10) sit beneath arches. Elevated review alternatives are recorded outside the repo in evidence/X-alt/alt.json. District exterior trim uses a 58 m radius. No new platforms or colliders.

### 2026-12-12 · Phase XI · Outer waters (local branch)

Supersedes the cloud sea and ring of twelve island models for this branch. The old roster and ring query are retired. Coordinates in metres from the Tree, bearing from +Z. Sea surface y = −12 out to radius 903. Decorative foundation arcades at r130. The 11 walkable roads still lead to existing r180 pads. Their arch ornaments sit on the paired piers at r175, ±3 laterally. No navigation changes. The three scenic viaducts span chords at bearings 0.72, 3.02 and 4.82 radians, offsets 690, 580 and 766. They have no traversable decks. The background at r900 is three blended city and mountain panoramas. No new destinations, names or canon. Inspect KOLOB.* exterior meshes and the falls before adding geometry here.

### 2026-12-12 · Phase XII · Celestial bridges (local)

Eleven highway routes, k=1..11. Paired spire piers at r175, lateral ±3, retain the 0.8 m collision circles. Refined bases and crowns use the existing KOLOB batches. Three solid marble vaults per route span r132–175 on four supports, replacing the thin central ribs. Consider this volume occupied from the deck to the sea. The existing octagonal pad at r180 has reinforced edges. KOLOB.inlays covers the walking strip from r130.45 to 174.25. No change to deck elevation, gate 0 causeway, walking limits, sea level, destinations or canon.

### 2026-12-12 · Phase XIII · Celestial Voyages (local)

Five additional camera routes in voyages. Water-level crossings use the middle vault at r153.5 of spokes 7 and 8, eye above y=−12. Walking Upon the Waters and free exploration use the open sea outside the pads. Free movement is camera-only at y=−10.32, r190–440. Return restores the city position. No new physical platforms. Marine schools use a single depth-tested instanced draw with refraction approximated at the water line. The two scenic crossings at bearings 3.02 and 0.72 have gilded lantern galleries. Their domes and towers are 3D scenery and the mountainous cities at r900 remain panoramic. No visitor access to the outer buildings. The flight path does not reach the panorama cylinder.

## 2026-12-12 · Local Tree refinement

The center remains occupied and sacred. The existing Tree has twelve root flares and a wider tiered crown above the pool, 169 non-interactive white ornaments and twelve unchanged reader targets. Keep airspace around the upper boughs clear. No new walkable ground, collision changes or relocated pillars. The next review concerns banner sightlines on the approach.

## 2026-12-12 · Street of Gold standards · 011

Eight banners centered at x ±3.59 and z 45.14, 57.14, 69.14, 81.14. Rails at y 5.25 are attached to the market awnings. The centerline is free of cloth and ropes. Existing stalls, lanterns and floor colliders remain occupied as before.

## 2026-12-12 · Root goldwork

The existing twelve fluted roots carry tapered gold sweeps in the Tree’s gold batch. No new footprint or collision volumes. Preserve the pool, material settings and canopy.

## Outer coast · The Mountain Falls

Eight non-colliding water curtains follow painted crest bearings on the r900 panorama. Three extend to the sea with surface wakes. Five are high cliff falls. The combined mesh KOLOB.mountainFalls stays outside the walking band. Routes for tour key falls approach from r471 to r776 and leave all established roads, gates and Tree geometry unchanged. No new named cities or landing rights.

## 2026-12-13 · Phase XV · Beyond the Living Sea

Reserve the waterfronts near bearings −0.96 and 2.00 radians, roughly r689–907. Western gold spires and eastern blue domes flank canals. These are flyby sets with no landing surfaces or colliders. Keep the shores tour paths open. Fine geometry cuts at 395 m. Water reflections use a separate skyline approximation.

## 2026-12-13 · Phase XVI · Walking the two shores

The Phase XV flyby-only designation is superseded for the two canal districts. In local coordinates rotated by −0.96 or 2 radians, reserve both promenades at |x| 9–15 from z714 to z865, bridge axes z743 and 795, the upper crossing z824–834 and the two stair runs z749–766.6 and 800.5–819.6. Walk surfaces are y4.015, 13.015 and 22.015. The camera follows shoreFloor and advanceShore with shoreSafe checking tower and gallery footprints. Preserve deck clearance, stair entrances and the edge limits. The sea stairs at the front and rear scenery remain outside the walks.

## 2026-12-13 · Waterfront paving and arrivals

No new footprint. The 6 m paths on |x| 9–15, crossings, stair treads and side courts use a merged paving mesh per shore. Preserve the finished walking heights when modifying adjoining facades. Keep the arrival corridor from local (±1.56, 22.715, 667) to (±12, 5.715, 718) clear.

## 2026-12-13 · Phase 16B · Integrated waterfronts

Retain landing corridors, stair runs and both canal routes. The upper court has a closed ceremonial doorway and rose. Keep ornament clear of the walk. Fine gold collars and cornices use the existing 395 m detail range.
