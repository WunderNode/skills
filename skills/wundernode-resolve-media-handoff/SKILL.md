---
name: wundernode-resolve-media-handoff
description: Prepare a DaVinci Resolve media-bin ZIP of selected takes, reference plates and narration with provenance and manifests. Use for an editor handoff from WunderNode.
---

# Resolve media export

Default to a dry run in chat. For project access, use an authorized WunderNode MCP connection (https://www.wundernode.com/agents/). Check live tool schemas. If a tool is unavailable, provide the plan and label missing evidence. Confirm scope before writes or uploads. Before spending credits, verify the paying account, estimate and authorized cap including retries.

Pin scope to a project, scene or shot selection. Confirm which plates and narration assets the editor needs. This export preserves original media. For a rendered timeline, request a separate assembly.

1. Read `get_storyboard` to record selected take IDs and approval state. Run `export_preflight` with the requested scope, strict mode, require_approval true and fresh_only. Surface missing, stale, unknown and unapproved selections separately. Do not substitute a newer candidate or relax those settings silently.
2. Return a dry-run packing list with counts and blockers. Split large packages by scene if needed. The current service limit is 500 files or 2 GiB per package. Confirm live limits and flag unknown file sizes. A blocked package needs a resolved selection or explicit instructions about omissions.
3. After authorization, repeat the same scope and policies in `export_package_start` with a unique idempotency_key for that snapshot. Keep the key for retries. Use `export_package_status` until complete and retrieve `export_package_result`. Preserve the package identifier to refresh an expired download while the package is valid.
4. Compare returned manifest counts and selected IDs with the packing list. Record checksum and any omissions. Share the expiring link only with the authorized requester in a private context. Never commit signed links to project notes or distribute the ZIP to a third party without permission.

Return package status, verified counts, expiry and a brief import note. For example, import the original clips into Resolve bins and use the manifest to trace each take. Timeline assembly and transcoding remain separate.
