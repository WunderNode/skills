---
name: wundernode-video-take-review
description: Compare candidate takes of a single shot against a creative brief and recommend a winner or a targeted retake. Use for approval review, product fidelity and selecting a take in WunderNode.
---

# Take review

Default to a dry run in chat. For project access, use an authorized WunderNode MCP connection (https://www.wundernode.com/agents/). Check live tool schemas. If a tool is unavailable, provide the plan and label missing evidence. Confirm scope before writes or uploads. Before spending credits, verify the paying account, estimate and authorized cap including retries.

Begin with the brief and the non-negotiable criteria. Separate mandatory constraints from taste. Read `get_storyboard` and `get_graph_outputs` for the selected shot, linked production scene and current take. Use `get_output_dependencies` to label stale or unknown provenance separately from creative quality.

1. For every candidate record the actual output ID, duration, role and any missing media. Compare equal playback ranges in the intended crop. Watch motion through the interaction, inspect the product at the sharpest frame and listen to all spoken lines. If you only have a thumbnail, restrict the verdict to that frame.
2. Score each requirement as pass, fail or unknown with a timestamp. A visible label error blocks a product hero. Missing audio access leaves dialogue unverified. Rank confirmed passes by creative preference. Recommend a specific repair if none passes.
3. Show the current selection, recommendation, tradeoff and evidence. Leave the selection unchanged unless the user asked to save a choice. Re-read the current selection before acting to catch concurrent edits.
4. When authorized, reuse an existing candidate UUID. For a missing candidate use `add_shot_candidate` with shot_uuid and exactly one graph_asset_uuid or compatible completed task_id, plus the intended output index and kind. Use `select_shot_candidate` with shot_uuid and candidate_uuid and verify via `get_storyboard`. Keep acceptance a separate decision.

Return the comparison and exact selection status. No regeneration is required to compare or select takes.
