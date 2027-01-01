---
name: wundernode-script-to-storyboard
description: Turn a script, narration or voiceover into a timed storyboard with linked scenes and shots. Use to plan visual coverage and find gaps before generating video in WunderNode.
---

# Script to storyboard

Default to a dry run in chat. For project access, use an authorized WunderNode MCP connection (https://www.wundernode.com/agents/). Check live tool schemas. If a tool is unavailable, provide the plan and label missing evidence. Confirm scope before writes or uploads. Before spending credits, verify the paying account, estimate and authorized cap including retries.

Preserve the script verbatim. Mark each narration span with a stable local reference, speaker, exact source text and offsets into the original. Verify the substring before importing. Give pauses and intentional narration-only passages their own treatment. Keep estimated timing separate from measured timing.

1. Make one row per shot with scene, label, span references, intended duration, visible action and continuity constraints. For parallel coverage, link alternate angles to the same span. Count overlapping intervals once when estimating runtime.
2. Check the draft against the script. Every spoken passage must have coverage or an explicit narration-only reason. Flag unmeasured timing, unassigned spans and impossible action budgets. Return the table before saving anything.
3. When authorized to save, call `get_storyboard` first. For a new board use `import_storyboard` with title, script_text, narration_spans and scenes. Use local span refs in narration_span_refs. Use `list_scenes` to resolve any scene_node_uuid to a real scene_node_id. Leave a missing link unset. Reimport replaces existing shots and selections.
4. For an existing board use targeted `update_storyboard_shot` edits. If narration changed, use `create_script_revision` and inspect needs_review before relinking. Supply full replacement lists for changed relationships. Re-read `get_storyboard_coverage`. Report unrendered shots separately from missing coverage.

Example. “I left the keys inside.” can cover a face and an insert of the keys. Show two linked shots and one spoken line. Leave the board in draft for user review.
