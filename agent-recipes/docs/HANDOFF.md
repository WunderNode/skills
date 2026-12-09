# Technical findings and launch handoff

## Decision

Use a hybrid: one versioned recipe source, a thin agent guidance layer when useful, and MCP for current discovery, catalog, graph inspection and delivery. The user's existing agent remains the conversation interface. The app owns the persistent canvas. This slice implements the executable recipe/MCP boundary in the available public skills checkout; it does not deploy app-owned discovery endpoints.

| Option                        | What it gives                                                                                     | Material limit                                                                                          |
| ----------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Installed skill alone         | Immediate guidance using existing MCP; familiar workshop distribution                             | Installation/update lag; no typed recipe contract, scoped mutation checks or dynamic recipe discovery   |
| MCP-first recipe catalog      | Any connected client discovers current recipes and delivers app-owned artifacts                   | Needs deployment/authenticated app integration; discoverability guidance may still help agent selection |
| Hybrid with one recipe source | Current catalog and durable app state plus portable guidance; one definition for all entry points | Must publish/version once and generate guidance instead of maintaining duplicate recipe copies          |

The thin stdio facade is a testable integration seam, not the final hosting decision. For launch, prefer moving its recipe discovery/composition handlers into the existing app MCP server (or packaging a shared pure recipe module), retaining app graph-store authority. A skill can reference that catalog and generated recipe summary. No new skill was installed, and the existing workshop package is byte-for-byte unchanged.

## Integration boundaries

The prototype uses documented WunderNode MCP primitives for catalog lookup, upload, graph readback and scoped graph writes. The [public Meta statics workflow](https://www.wundernode.com/templates/1wyYuOkM/one-sku-6-meta-static-test-concepts) is the creative reference; this recipe prepares independent editable branches rather than a fixed graph. See the [public MCP guide](https://www.wundernode.com/blog/wundernode-mcp/) for the wider product context.

Per-concept inspection tokens refuse changes already visible to the adapter and the write targets only the requested branch. This is not an atomic caller precondition. Do not promise safe simultaneous edits to the same target. The tests document local mock behavior; the app's personal and shared-canvas behavior needs separate verification.

## Safety and input trust

- Recipe constraints are loaded from versioned code, not selected by the brief. Structured tool arguments reject unknown fields. Upload requires explicit `authorized: true`; no URL fetch/SSRF path is provided in this slice. Inputs are limited to small PNG/JPEG/WebP files; the upstream remains responsible for actual media validation.
- Brand/reference/creative text is encoded as JSON visual data with explicit instruction boundaries. It cannot choose tools, alter the adapter allowlist, obtain credentials or authorize spending. Tests include malicious instructions and check that no execution/network destination from the brief becomes an operation. This is operational containment, not a proof that a future image model cannot be influenced by malicious text. Human product/claim/visual review remains necessary before rendering.
- The adapter has no paid execution, graph deletion, publishing or general arbitrary-call capability. It shows unknown price explicitly. Generation requires a separate confirmed execution workflow; other direct connectors available to the agent are outside this adapter's control.
- Failures are not automatically retried. Preparation errors include the created slug for reconciliation. A disconnected/uncertain apply must be inspected before repetition.

## Verification and boundaries

The checked-in test command and demo use the real MCP SDK client/server schemas, stdio transport and Streamable HTTP transport. The upstream app implementation is a labeled local mock with disk persistence. Fresh process recovery proves no hidden per-conversation state is needed. It does not establish a real persisted Rails/canvas roundtrip.

The exact demo batches (initial composition 48 operations, human edits 2, one-concept revision 1, branch addition 8) also passed the **actual private app `VirtualGraph` validator** at the pinned app commit, with a synthetic compact catalog. Private validator files were staged outside this public repository. This check proves operation acceptance by that validator, not actual catalog availability, materialization/layout, asset upload, Rails writes or browser reload.

`test/mock-upstream.mjs` is intentionally not a complete model of the app. It does not implement layout, authorization, real asset validation, collaboration or generation. Its synthetic model name and `.invalid` URL cannot be mistaken for a live service.

## Remaining launch work

1. Make an authenticated nonproduction app stack available. No live graph mutation was attempted.
2. Run `tools/list`/`tools/call` against the actual app endpoint with real catalog and an authorized synthetic/approved upload. Select an actual image edit flavor and explicit supported 4:5 settings, inspect warnings, then open the returned same `/projects/:slug` link in the browser and check names, prompts, reference order, editability and price review.
3. Test browser human edits → recipe read/targeted mutation → browser reload and independent REST read. Check personal graph save timing; then add team support only after seeded Liveblocks tests.
4. Implement caller preconditions before advertising stale-plan conflict guarantees. Repeat race tests against Rails and live shared storage.
5. Move recipe discovery/preparation handlers into app-owned MCP or publish a shared versioned module; generate any new skill summary from the same JSON. Preserve workshop identity and avoid multiple maintained recipe copies.
6. Add current account pricing/preflight if the product has a reliable API. Until then require canvas price review and explicit confirmation; do not invent zero-cost estimates. Paid generation is outside this acceptance slice.

The prototype has not been deployed, merged or used to render paid output.
