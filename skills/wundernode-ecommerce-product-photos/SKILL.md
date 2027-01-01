---
name: wundernode-ecommerce-product-photos
description: Plan and create ecommerce product photography from reference images, including catalog packshots, detail crops and lifestyle stills. Use for SKU galleries and storefront image sets in WunderNode.
---

# Product photography

Default to a dry run in chat. For project access, use an authorized WunderNode MCP connection (https://www.wundernode.com/agents/). Check live tool schemas. If a tool is unavailable, provide the plan and label missing evidence. Confirm scope before writes or uploads. Before spending credits, verify the paying account, estimate and authorized cap including retries.

Identify the exact SKU, front and side references, finish, required crop and marketplace constraints. Separate what the source proves from unseen features. For missing views, request a reference or choose another composition instead of inventing the back of the package.

1. Draft a three-image shot list. Give the hero image a simple surface, fixed angle and grounded shadow. Show one verified feature in a detail image. Give the lifestyle shot a plausible scale reference. Lock relative proportions, label spelling, finish and included accessories across the set.
2. Prefer a crop of the original for small printed details. For an edited backdrop, preserve original product pixels where possible. Use `search_models` for image editing and `get_node_catalog` to verify image references, masks, crop settings and resolution. Cost a single test still separately from the set with `estimate_cost`.
3. After authorization, reuse stored assets or `upload_asset` to the chosen graph. Use `apply_operations` to create separate branches with catalog ports and displays. Check reference order in `get_graph`. Render the pilot via `run_node` only within approval, then use `get_run_status` and `get_graph_outputs`.
4. Compare at full size and thumbnail size. Check edge halos, label text, cap geometry, color and contact shadows. For a bottle with a gold cap, a silver cap fails even when the lighting is attractive. Hold the batch on identity defects.

Return an asset list keyed by SKU and placement, review flags and remaining estimate. Distinguish a proposed image from a verified result.
