---
name: wundernode-video-cost-estimate
description: Compare AI video generation costs for a batch, find affordable settings and calculate the number of takes within a budget. Use for quotes, cost per clip or retry planning through WunderNode. Read-only.
---

# Video cost estimate

Default to a dry run in chat. For project access, use an authorized WunderNode MCP connection (https://www.wundernode.com/agents/). Check live tool schemas. If a tool is unavailable, provide the plan and label missing evidence. Never modify the project or spend credits.

Collect output count, billable duration per attempt, resolution, reference type, audio and any budget. Separate hard requirements from flexible settings. Quote missing values as labeled scenarios. A photo and a reference video can imply different operations.

1. Find candidates with `search_models` and verify input ports, duration limits and resolution using `get_node_catalog`. Exclude unsupported combinations before comparing prices. Without a connection, consult https://www.wundernode.com/models.json and label estimates provisional or unavailable.
2. Use `estimate_cost` with the exact returned slug, quantity and applicable seconds, resolution, audio, quality and video_reference settings. For source-priced edits use measured source duration. Group identical jobs, splitting different settings into separate lines. A batch quote already includes quantity.
3. Budget separately for stills, initial clips and retakes. For ten five-second clips with two optional retries total, compare quantities ten and twelve, each at five seconds. Quote a per-attempt rate only when pricing supports it. Estimate additional affordable attempts using the actual batch pricing and remaining cap. Never assume an acceptance rate.
4. For an authorized team balance check, use `get_team_credits` and compare spendable credits with the planned total. A quote alone never establishes capacity or availability.

Return an as-of date, assumptions, source, viable choices, excluded options with reasons, credits, USD and budget headroom. Identify the cheapest compatible route and the largest uncertainty. Do not create a project, upload or dispatch anything.
