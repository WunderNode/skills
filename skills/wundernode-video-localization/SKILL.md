---
name: wundernode-video-localization
description: Localize an ad for another language or region by fitting translated dialogue, captions and calls to action to existing shots. Use for a market-specific edit plan with WunderNode.
---

# Video localization

Default to a dry run in chat. For project access, use an authorized WunderNode MCP connection (https://www.wundernode.com/agents/). Check live tool schemas. If a tool is unavailable, provide the plan and label missing evidence. Confirm scope before writes or uploads. Before spending credits, verify the paying account, estimate and authorized cap including retries.

Ask for the target locale and audience if missing. Preserve the source master and its language. Identify locked names, product claims, offer terms, units and words shown inside the footage. Flag any local price, legal text or availability that needs confirmation.

1. Use `get_storyboard` with full enabled for approved source text and shot links. If only footage is available, align against verified dialogue and mark uncertain words. Make a cue sheet with in/out, original line, target line, speaker, on-screen text and affected shot ID.
2. Write for the available speaking time. Read each line at the intended pace when possible. Shorten phrasing before proposing a longer shot. Preserve negations and qualifiers. For example, a line offering “up to 20%” must keep the ceiling. Test the target text in the intended crop and flag cues crossing a shot change.
3. Separate reusable imagery, caption-only changes, dubbing and visible mouth edits. Use `search_models` and `get_node_catalog` to confirm actual voice, language and editing support before proposing production. Leave unsupported operations as editor handoffs. Require authorization to use a person's voice or likeness.
4. On an authorized destination board distinct from the original, use `create_script_revision` for translated narration. Check needs_review, preserve original shot mappings where valid, and use `get_storyboard_coverage` after explicit relinking. A script revision alone changes neither sound nor picture.

Return the bilingual cue sheet, timing overruns, reusable ranges and unresolved claims for native review. Offer a short test of the hardest line before a full paid pass.
