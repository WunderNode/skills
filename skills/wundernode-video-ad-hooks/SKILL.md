---
name: wundernode-video-ad-hooks
description: Create multiple opening hooks for an existing video ad and keep the approved body, offer, and ending unchanged. Use for split tests or first-three-second variants in WunderNode.
---

# Ad hook variations

Default to a dry run in chat. For project access, use an authorized WunderNode MCP connection (https://www.wundernode.com/agents/). Check live tool schemas. If a tool is unavailable, provide the plan and label missing evidence. Confirm scope before writes or uploads. Before spending credits, verify the paying account, estimate and authorized cap including retries.

Find the first clean seam into the approved body. Record its timestamp, frame, gesture, eyeline, sound and final spoken word before the join. An opening line that crosses the cut needs a later seam or an explicit audio edit. If you cannot inspect the source, request a frame or label your proposed seam provisional.

1. Lock the source take ID and body interval. With access, use `get_storyboard` and `get_output_dependencies` to verify the selection. Avoid working from whichever output finished last.
2. Change one variable per test. Offer a control and two hypotheses, each with opening image, exact line, end pose, duration and reason to keep watching. For a missing suitcase, test an empty carousel against two hands grabbing one handle. Use the same brand reveal and CTA in both.
3. Check durations in `get_node_catalog`. If a model needs a longer clip than the opening, budget the full generated duration via `estimate_cost` and plan the trim. Charge only for new material and planned retries.
4. After authorization, generate each opener on its own branch. For an approved rough cut use `assemble_video` with identical body segments, timing, profile and audio policy. Review the seam at normal speed, first muted, then with audio. Check that the common body points at the same source interval in every manifest.

Return a table of variant ID, hypothesis, first frame, line, join time, source body ID, cost and review flags. Recommend a common test metric such as three-second hold rate. Avoid declaring a winner without measured exposure.
