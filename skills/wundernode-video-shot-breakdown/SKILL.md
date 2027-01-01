---
name: wundernode-video-shot-breakdown
description: Analyze a reference video shot by shot, extract cut times and representative frames, and flag uncertain transitions. Use for an edit decision list or pacing study in WunderNode.
---

# Video shot breakdown

Default to a dry run in chat. For project access, use an authorized WunderNode MCP connection (https://www.wundernode.com/agents/). Check live tool schemas. If a tool is unavailable, provide the plan and label missing evidence. Confirm scope before writes or uploads. Before spending credits, verify the paying account, estimate and authorized cap including retries.

Establish which source the user can analyze, its runtime and the desired time unit. If given only a link you cannot read, provide a blank shot log and identify the missing media. Avoid guessing timestamps from a transcript.

1. For an existing analysis, retrieve `get_shot_detection` with graph_slug and detection_uuid. For an authorized new analysis of a stored asset, use `detect_shots` with graph_slug and asset_id. A pending result is not a second job. Poll by its detection UUID. Keep the source checksum, manifest version and timebase.
2. Read intervals as [start, end). Preserve measured boundaries and source precision. Review likely dissolves, flashes, fast pans and abrupt lighting changes. Keep uncertain cuts visible. A sample just before the last frame is more useful than the end timestamp.
3. Record shot number, in/out, duration, frame asset IDs, composition, camera movement and narrative function. Only annotate visible details you could inspect. Verify the intervals cover the source without overlaps or holes. For an opening-hook study, report the first product appearance separately from first cut.
4. If corrections are requested, propose the exact merge or split with a reason. Save only approved corrections through `correct_shot_plan`. Preserve the measured manifest separately.

Return a shot log with median duration, fastest sequence and unresolved boundaries. For example, two adjacent ranges [0, 1.2) and [1.2, 3) total three seconds. Do not start an adaptation or render.
