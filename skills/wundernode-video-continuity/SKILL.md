---
name: wundernode-video-continuity
description: Review continuity across multiple video shots or episodes for mismatched eyelines, screen direction, wardrobe, identity, sound or prop state. Use before retakes or picture lock in WunderNode. Read-only.
---

# Continuity audit

Default to a dry run in chat. For project access, use an authorized WunderNode MCP connection (https://www.wundernode.com/agents/). Check live tool schemas. If a tool is unavailable, provide the plan and label missing evidence. Never modify the project or spend credits.

Start with the selected cut and any intentional discontinuities. With access, read `get_storyboard`, `get_graph_outputs` and `get_output_dependencies` for the relevant selections. Use `get_entity` for the approved references. Retain the actual take IDs. A reference is evidence of intent, not evidence of what appeared on screen.

1. Build a state table for each cut. Compare the last readable frame of A to the first readable frame of B. Track who faces whom, camera side, light direction, outfit, position, hand occupancy, object orientation and product marks. Check start and end of motion as well as still frames.
2. Play through dialogue and room tone at the join. Flag unexpected words, missing syllables or a sound cut mid-action. Mark anything you could not see or hear unverified. Separate creative changes from violations of a stated constraint.
3. Assign each issue a timestamp, two take IDs, expected and observed state, severity and evidence. For example, a mug moving from left to right hand during a continuous line needs either an insert showing the transfer or a corrected second angle.
4. Recommend the smallest viable repair in order of cost. Try a trim, an existing alternative or a crop before regeneration. For a mismatched reaction, consider the previous exit frame as the next reference. Use `plan_regeneration` only for actual dependency changes. It cannot diagnose visual mistakes.

Return a prioritized repair list and a list of protected shots. Leave selections, approvals and assets untouched.
