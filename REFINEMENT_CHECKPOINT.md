# The Eternal City · Leon’s repeatable refinement brief

Local review only · December 12, 2026 · Codex cycles 001–010 together on codex/eternal-refinement, based on 6bb1075. Separate from Leon’s 485f157. These two lighting passes overlap. Use the reviewed Codex branch as the starting point if Jason chooses it. Do not stack the second fill or automatically merge the earlier lighting experiment.

## Instructions for Leon

When Jason says RUN IT AGAIN, read this file, ETERNAL_REFINEMENT_LEDGER.md, REFINEMENT_METRICS.json and REFINEMENT_BACKLOG.md from this branch. Pick up at the first pending item. The next cycle here is 012. The published baseline for cycle 011 is 8af0ae4. Cycle 011 and its golden root follow-up are packaged together. Check origin/main and live HTML before starting work. See evidence/eternal-refinement/codex/cycle-011/review.html and the followups array in REFINEMENT_METRICS.json.

Coordination with Leon — his parallel Tree study descends from 6bb1075. Inspect his latest head before selecting work. The root vein motif has been adapted to the current Tree. Do not import the earlier Tree or its lighting over this checkpoint. Codex owns arrival composition and wayfinding. Hold cycle 013 if the root study overlaps. Reconcile visually against 8af0ae4 or later before porting any part. Never replace the current index with an older branch copy. Keep the reference photographs in sight. Aim for luminous marble, legible gold relief, clear white fruit and a distant skyline that rewards a second look.

- RUN IT AGAIN completes one cycle. RUN FIVE or RUN TEN completes that many successive cycles, checking for new instructions between passes.
- CONTINUOUS repeats while the session is running. Pause for STOP, loss of verification, a conflict, a canon decision or two consecutive unsuccessful attempts. No unattended task is installed.
- CHECKPOINT records the current state and pauses. STATUS reports the last verified change, evidence, next target and any gaps without editing. STOP preserves all work, marking incomplete changes as unverified.
- Work in your own isolated branch and worktree. Confirm base and working status before editing. Never overwrite another builder’s checkout or reset their branch. No publishing or integration into main without explicit approval.

## One cycle

1. Read STATE.md, GHOST_PROTOCOL.md and GHOST_ATLAS.md for constraints, then check the actual code and recent evidence. Protect sacred ground. Jason explicitly requested this Tree redesign. New construction on occupied ground still needs clearance.
2. State one visible problem, two or more fixed comparison views, likely cost and a measurable success condition. Save a clean baseline and witness outside the repo.
3. Make one reversible, localized improvement. Respect tier reductions, local deterministic RNG, instancing and spatial culling. Protect silent eternal daylight, the Tree at origin, white fruit, twelve existing bindings, scroll bytes, gates, bridges, walkability, camera paths and the hero GLB slots. No new canon, primitive figures or plantings.
4. Run the comparisons below. Review at walking height, in flight and at touch size. Check adjacent sightlines. Every fifth cycle repeat the citywide composition review. Every tenth repeat the complete performance and interaction audit.
5. Keep only clear wins. If worse, undo only your own change. Record rejected trials and avoid repeating them. Mark missing measurements PROVISIONAL and pause before committing. For verified changes, update the ledger, metrics, atlas, state, backlog and checkpoint. Make one local commit. Report KEPT, REVERTED or PROVISIONAL, evidence, measured cost and next action.

## Reproduce

Use the repository root. Python requires Pillow and Playwright with Chrome installed. Run the camera script once per version using separate unused folders outside Git. It takes the GPU lock. The capture is a composition test. Use the separate sustained performance and reader battery before acceptance.

    node tools/build-witness.mjs verify
    python3 tools/refinement-views.py "$EVIDENCE/before"
    # Implement the change, then refresh the witness per tools/build-witness.mjs.
    node tools/build-witness.mjs verify
    python3 tools/refinement-views.py "$EVIDENCE/after"
    python3 tools/eternal-light.py "$EVIDENCE/before" "$EVIDENCE/after"
    git diff --check

Investigate a five-level drop in low or median luminance or a rise above 0.5 percentage points in near-white area. Compare against both the preceding pass and the approved reference to catch slow drift. Confirm window.__ETERNAL_LIGHT_AUDIT__().pass. Check for red on the Tree, glare, flicker and clipped details.

The local project folder is ~/Documents/Codex/2026-12-12/okay-brother-we-re-gonna-build. Historical review files live under evidence/eternal-refinement/codex/ there. The sibling recovery/refine.py adapter uses CITY set to the candidate checkout and runs from the project’s eternal-city directory. It substitutes candidate HTML only. If assets change, serve the matching assets too. Use the approved local reader at localhost:8180. Keep reader credentials and bodies outside all evidence. Use unique result names for every run.

    python3 -u ../recovery/refine.py battery "$RUN/desktop" desktop review
    python3 -u ../recovery/refine.py battery "$RUN/mobile" mobile review
    python3 -u ../recovery/refine.py ix-sweep "$RUN/districts" all
    python3 -u ../recovery/refine.py x-review "$RUN/gates"
    python3 -u ../recovery/refine.py refine-fruit "$RUN/interaction" mobile

RUN is relative to evidence. Inspect logs for the candidate witness, zero errors, exact twelve tap IDs and bodies, 144 SHA-256 prefix bc797d33ac634674, unchanged probes, zero shadow casters and zero red Tree pixels. Enforce 50 desktop / 25 touch FPS, 700k exterior / 350k interior triangles. Touch emulation on the Mac is not physical iPad validation.

## Current override · The Mountain Falls

The Tree and pool are on hold at Jason’s request. The prior 012 wayfinding and 013 plaza plan is paused. Preserve the Tree and daylight from e61b590 and review outer scenery first. The Mountain Falls is a local checkpoint. Recheck remote history before integration.

## 2026-12-13 · Phase XV · Beyond the Living Sea

Local only. Evidence under evidence/eternal-refinement/codex/xv includes review.html, Beyond-the-Living-Sea.mp4 and measurements.json. Check the shores tour in Celestial Voyages on physical iPad next. Hold publication for approval. Preserve the Tree and Mountain Falls.

## 2026-12-13 · Phase XVI · Walking the two shores

Local only. See evidence/eternal-refinement/codex/xvi/review.html and measurements.json. Integrate Leon’s façade work separately. Preserve the landing routes and test both touch controls and the return pose. Keep the Tree on hold.

## 2026-12-13 · Waterfront paving and arrivals

Local waterfront candidate only. Evidence in evidence/eternal-refinement/codex/quays. Keep the parallel façade study separate until reviewed. Regenerate the build witness after integration, then rerun the Metal suite with particular attention to Gate 9 and reverse views.

## 2026-12-13 · Phase 16B · Integrated waterfronts

Use the combined waterfront build for future refinements. Both branches are represented in the merge. See evidence/eternal-refinement/codex/combined16 for local measurements and release checks. Verify the served HTML and reader after publishing.
