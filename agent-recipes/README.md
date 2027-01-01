# WunderNode agent recipes — first slice

An executable prototype in the skills repository: the user's existing agent discovers a recipe, selects a current image-edit model, and composes a persistent editable graph through WunderNode MCP. Follow-ups target the same graph. The workshop skills, ZIP, setup and branding are unchanged.

**Verified here:** real MCP SDK stdio → recipe service → real SDK Streamable HTTP → **mock WunderNode store**. Six prepared concepts, human edits, scoped follow-up, seventh branch, same mock URL, disk recovery, and zero generation calls. Also checked exact demo operations with the real app's `VirtualGraph` validator using a synthetic catalog. **No live WunderNode canvas, Rails roundtrip, OAuth session, browser layout or paid output was verified.** The `.invalid` demo URL is deliberately not a live link.

## Run from a fresh client

Node 20.20.2 or later; tested here on Node 24.22.3.

```sh
cd agent-recipes
npm ci --ignore-scripts
npm test
npm run demo
```

The demo spawns a new stdio recipe server/client, discovers tools and recipe, builds the graph through a loopback HTTP MCP server, edits it as a human, restarts the agent, revises studio, then adds a branch. It records `.demo/transcript.json`, `.demo/evidence.json`, `.demo/final-inspection.json` and a mock disk store. The fixture PNG is a procedurally drawn synthetic bottle packshot, not a photograph or a generated ad. No network service beyond loopback is used by demo/tests after installation. Natural-language turns are shown alongside scripted agent tool choices; this does not test an LLM's intent interpretation.

Optional app compatibility check with an authorized private frontend checkout:

```sh
node scripts/check-app-validator.mjs /path/to/wundernode-frontend
```

This reads only `validateOperation.js` and `batchSize.js`, stages them in a temporary module directory, and validates the demo's operations. It uses the synthetic catalog and cannot prove live API or canvas compatibility. The private source is never included in this package.

## Connect an agent

This additive prototype is **not included in the workshop installer or ZIP**. Add a stdio MCP server named `wundernode-recipes` with command `node` and argument `/absolute/path/to/agent-recipes/src/server.mjs` in your agent's existing MCP configuration. Recipe discovery works without credentials.

For a separately authorized live staging trial, configure `WN_MCP_TOKEN` outside chat in the server environment. The adapter uses only the official `https://app.wundernode.com/api/mcp` endpoint. It has no OAuth login/token storage implementation; an already authenticated client can instead supply `RecipeService` with a `WunderNodeClient`. Do not paste keys into chat, recipe data, files or arguments. No live writes were attempted during this task.

The agent flow is:

1. Call `list_recipes`, then `get_recipe` and `get_recipe_node_catalog`.
2. Select an image **edit** node, exact flavor, supported prompt/image/output ports and explicit supported 4:5 settings from that catalog. No `api_N` ID or paid model is baked into the recipe.
3. Ask for missing photo/brief or authorization to upload. `prepare_recipe` takes one explicitly authorized PNG/JPEG/WebP as canonical base64 (up to 2 MiB), a short brief, optional exact approved claims/offer and up to three authorized style references. Assets may leave the host for WunderNode. It creates a personal graph, uploads inputs and applies one atomic composition batch.
4. Return `canvas_url`, mechanical checks and **unknown price** review. All six concepts have their own editable text source, image editor, display and named annotation. The price review is visible on canvas.
5. For “make only the studio hero warmer,” inspect the existing graph, pass its studio token and the new direction to `revise_recipe_concept`. For a new direction alongside it, use `add_recipe_branch`. Preserve direct human edits; never silently rebuild the board.
6. For `TARGET_CHANGED`, missing roles, input/model/connection drift or uncertain writes, inspect/reconcile the existing graph. Do not automatically retry creation or mutation. Return the known slug so the user can recover the same artifact.

`prepare_recipe` may leave an empty/partially prepared graph if upload or composition fails. Its error includes the graph slug. Retain it for recovery; this prototype never deletes graphs automatically.

The recipe adapter cannot call `run_node`, even with confirmation. To render later, a separately authorized execution flow must show model, count, settings, payer and current total price, then obtain explicit human confirmation before using ordinary WunderNode generation tools. “Prepare,” brief text, reference text and recipe discovery never authorize spending. If the existing agent also has direct WunderNode tools, its broader permissions still need this rule; this adapter cannot constrain a separate connector.

## Source and architecture

[One versioned recipe](recipes/meta-statics.v1.json) holds inputs, constraints, adaptation rules, six concepts and a semantic example graph. The MCP facade reads that same source for discovery and composition. Persisted `layout_group` roles and annotation nodes use existing app features; no canvas programming overhaul, model LLM intermediates or template-clone API is introduced. The app remains the authority for graph ownership, IDs, revisions, assets and shared state.

See [technical findings and launch handoff](docs/HANDOFF.md) for architecture comparisons, source revisions, concurrency limits and remaining live work.
