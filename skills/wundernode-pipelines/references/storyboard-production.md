# From an approved script to a cut

Use the tools advertised by this connection. The planning, review and receipt helpers below may only be present in a feature build. If a helper is missing, perform its checks explicitly when possible and disclose manual work. Never assume a planned operation ran.

## Agree on the result

Ask only for missing decisions that change the work. Establish the product reference and exact offer, format, duration, dramatic beat, visual style, cast and one must-keep detail. Suggest a direction if unspecified. Quote a pilot and the optional changes separately. Leave model selection to the agent unless the owner asks. Verify the payer and authorized cap, including retries. An estimate does not reserve funds.

Write a short shot list. For each shot specify action, speaker and exact line, in and out states, edit length, and observable picture and sound checks. A silent product insert still needs a sound check. Separate the copy that must be typeset exactly from generated imagery. State who will handle overlays and captions.

## Prepare and inspect one test

1. Read `get_storyboard` and `get_graph`. On an authorized new board use `import_storyboard` with narration spans and explicit shot references. Import replaces the existing board. Use targeted edits on existing work.
2. For a new video batch, inspect `get_node_catalog` and `search_models`. Check the flavor's disabled inputs, port numbers, types and prices. Use `prepare_shot_batch` only for unlinked drafts. Supply its adapter from the current catalog, approved image node IDs on the production graph and common direction. Keep duration types as published. The default requires exact seconds. Opt into `duration_policy` of `cover` for longer takes only when the owner accepts the extra cost. For two edits of 3.75 and 2.25 seconds on a four-second minimum, price eight seconds. Confirm the proposed cuts after playback.
3. Send each returned estimate to `estimate_cost`. Check quantity, credits, account and approved scope. For authorized setup apply each batch once using `apply_operations`. Resolve temporary IDs through the response's node_ids. Inspect warnings, prompt text, dialogue, all saved settings and ordered connections with `get_graph`. Link the generation node for each shot via `update_storyboard_shot`. Read back the board. Never resend a successful batch.
4. Run the highest-risk shot first. Use one idempotency key per intended dispatch. On insufficient funds stop spending. Review the actual result at full size and with sound. Fix the failure before paying for related shots. Keep retry costs in the same ledger.

## Two ways to assemble

**Generated video.** Obtain the actual task-linked take and select it for review. With `review_production`, pass requirements for each active shot. Inspect media separately. Return each current review key and candidate ID with the observed timestamp or sound for every check. Use unknown for missing evidence. The tool checks supplied observations and provenance. It cannot watch footage. Keep approvals separate. Accept only reviewed takes within delegated authority, then rerun review and strict preflight. Use `plan_production_cut` with accepted fresh takes in edit order. Specify both start and end in seconds for a trim. Recheck the manifest against the reviewed selections.

**Supplied clips.** For whole clips already edited elsewhere, use `plan_source_cut` only for accepted, same-project uploads. Compare the inspected bytes with each stored checksum. Get the pins from scoped `export_preflight` using strict mode, required approval and allow_unknown for these uploads only. Include the reviewed shot, candidate and asset IDs, checksum, picture observations and audio observations. Report external work. Never substitute a raw asset for a stale or unverified generated take.

## Verify delivery

Pass only the reviewed manifest to `assemble_video`. Poll `get_video_assembly` by UUID. For `check_cut_receipt` build the expected order from the approved plan before reading the result. Supply the output profile, audio policy and each shot ID, source start and duration. Include the expected take ID for generated footage or asset ID plus stored checksum as revision for uploads. A match covers technical metadata. Check downloaded bytes against the output checksum and size. Watch the export through all joins, with and without sound. Check lip timing, logo, spelling, framing, CTA and silence. Report gaps explicitly.

For a single revision, keep the previous cut, edit the target shot and check the actual linked prompt and references. Reprice just that change. Review the replacement before selection. For opening variants, preserve the approved remaining source IDs, revisions, trim ranges and audio. Recheck each assembled file. Return the private playable cut, editable project, actual elapsed time, costs, remaining defects and decisions. Keep private URLs out of public logs. Publishing and ad spend require separate permission.
