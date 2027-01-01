---
name: wundernode-product-change-impact
description: Preview which existing images and video shots need replacing after a product, logo or packaging update. Use for the cost of changing an SKU across a campaign in WunderNode. Read-only.
---

# Product change impact

Default to a dry run in chat. For project access, use an authorized WunderNode MCP connection (https://www.wundernode.com/agents/). Check live tool schemas. If a tool is unavailable, provide the plan and label missing evidence. Never modify the project or spend credits.

Identify the source project, current product and proposed difference. Resolve the precise library entry through `list_entities` and `get_entity`. Confirm the reference revision and distinguish same-named objects by ID. A product name match alone does not prove a dependency.

1. Use `preview_entity_impact` for the current entity_id and graph_slug. Join affected output IDs with `get_output_dependencies` and selected takes from `get_storyboard`. Inspect linked scenes separately where scope requires it. Keep direct references, downstream clips and legacy unknowns distinct.
2. Mark approved deliverables that depend on each affected output. De-duplicate shared stills and clips by stable output ID. For example, one bottle image feeding three selected clips counts as one image plus three videos. Check manually composited logos and copy outside the graph as unverified.
3. Build an estimate in dependency order, using `search_models` and `estimate_cost` for matching settings. Separate the cost of the selected cut from all historical alternatives. Show coverage gaps rather than pricing unknown jobs at zero.
4. Distinguish predicted impact from existing stale work. `plan_regeneration` can describe current regeneration needs. A proposed update that has not happened will not necessarily appear there.

Return impacted selections, reusable assets, unknowns, estimated costs and a proposed first test. Do not edit the entity, bind new references, replace approvals or run any nodes.
