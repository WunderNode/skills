---
name: wundernode-microdrama-ads
description: Plan a vertical micro-drama ad series for a brand. Use for serialized mini dramas, cliffhangers, returning casts, or an episode that works as a standalone commercial. Draft in chat before using WunderNode.
---

# Micro-drama ads

Default to a dry run in chat. For project access, use an authorized WunderNode MCP connection (https://www.wundernode.com/agents/). Check live tool schemas. If a tool is unavailable, provide the plan and label missing evidence. Confirm scope before writes or uploads. Before spending credits, verify the paying account, estimate and authorized cap including retries.

Start with a brand URL, product brief or photo. Identify the buyer, one visible product behavior and a constraint that makes it matter. If evidence is missing, label the assumption and avoid unsupported performance claims. Offer two premises with different conflicts. Each must survive the silent first frame and lose its resolution if the product is removed.

1. For the chosen premise, write a one-line series rule, a cast list, setting and recurring prop. Outline three episodes. Give each an immediate problem, a decision, a visible payoff and one unresolved question. End each with a clear action the viewer can take.
2. Script only the pilot first. Make a timed table of picture, exact line, action, entry/exit state of the prop and reference needed. Time the lines aloud if possible. Allow space for reactions. Favor one location and two speaking roles for a first test.
3. Offer a cheap still preview before motion. Identify the hardest interaction. For a spill, check both table geometry and cup position in before/after frames, and tie the incidental gesture to a line. For the reaction shot, reuse the prior exit frame where possible. Check the actual sound, eyelines and product mark. Mark unseen or unheard details unknown.
4. For an approved production, look up recurring characters, objects and environments with `list_entities`. Keep reference IDs, wardrobe changes, location rules and end states per episode. Check `get_storyboard` before any write. Use `import_storyboard` only for an authorized new board. It replaces an existing board. Price one pilot and its retake allowance separately via `search_models` and `estimate_cost`. Hold later episodes until the pilot passes review.

## One change, then alternative openings

1. Before editing, record the shot UUID, its linked node and production graph, selected takes, ordered references, timing and exact offer. Keep the previous take available. If the owner says “lose the wink,” confirm which reaction changes and what stays fixed.
2. For an authorized change, use `update_storyboard_shot` on that shot alone. This edits the plan. A linked node can still say “wink.” Read `get_graph` in the scene's production graph or the root when appropriate. Compare the actual prompt and its incoming text connections with the revised direction. Update only the authorized input. If it is shared, isolate the branch first or stop before affecting another shot.
3. Read back both records. Verify the unchanged shots, selected takes, references, dialogue, timing and settings. Report any mismatch and stop before rendering. A saved prompt is not a new take. Quote just the replacement and wait for budget approval if needed. Review the result against the original before changing the selection.
4. Follow the [hook workflow](../wundernode-video-ad-hooks/SKILL.md) for a control and two new openings. Reuse the exact approved body and sound from the join onward. Distinguish planned, rendered, reviewed and exported. Report elapsed time, decisions, retries, actual charges and external edits separately from estimates.

Example for a luggage tag. Two strangers claim the same suitcase at baggage claim. A matching tag resolves ownership. In the last beat, the rightful owner notices a second bag bearing their name. Return both pitches, pilot timing, continuity notes, estimate assumptions and the next decision.
