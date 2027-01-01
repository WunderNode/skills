---
name: wundernode-video-rough-cut
description: Trim and join existing video clips into a hard-cut rough cut, vertical ad or review reel using WunderNode. Use to assemble selected takes without new generation.
---

# Rough cut assembly

Default to a dry run in chat. For project access, use an authorized WunderNode MCP connection (https://www.wundernode.com/agents/). Check live tool schemas. If a tool is unavailable, provide the plan and label missing evidence. Confirm scope before writes or uploads. Before spending credits, verify the paying account, estimate and authorized cap including retries.

Confirm source order, intended duration, resolution, FPS and whether to retain segment audio. Read `get_storyboard` and `export_preflight` for selected material. Inspect supplied graph assets separately. Flag missing or outdated sources. Keep the master and accepted selections untouched.

1. Draft a manifest table with shot ID, source, in/out and running duration. Specify half-open intervals in seconds and reject negative, inverted or out-of-source bounds. Two three-second ranges and a four-second closer produce ten seconds. Check picture order and avoid clipping dialogue.
2. For each segment reference one asset_id or take_id with its shot_id. Specify start and end for trims. Set output_profile width, height, aspect and fps explicitly. For example, 1080 by 1920 requires aspect 9/16. Set audio_policy to segment_audio or muted and freshness_policy to fresh_only. Surface mismatches before assembly.
3. Return the edit list for a dry run. When authorized to save a rough cut, call `assemble_video` with graph_slug and the manifest. Track its uuid with `get_video_assembly`. For a lost response recover the same frozen manifest instead of switching source IDs. Report a pending job as pending.
4. Check actual duration, framing and audio at each join. Hand off transitions, burned captions and continuous sound design separately if required. Mark uninspected playback explicitly.

Return the stored review asset when ready, source list, runtime and finishing notes. Creating a stored cut changes the project even when it costs zero generation credits.
