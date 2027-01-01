// Repeatable no-spend demo: two real SDK transports, explicitly mocked app boundary.
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { startMock } from "../test/mock-upstream.mjs";
import {
  freshRecipeClient,
  upstreamClient,
  call,
  input,
} from "../test/helpers.mjs";
const root = new URL("../.demo/", import.meta.url).pathname;
await mkdir(root, { recursive: true });
const statePath = join(root, `mock-state-${Date.now()}.json`);
const mock = await startMock(statePath);
let agent = await freshRecipeClient(mock.url);
const human = await upstreamClient(mock.url);
const transcript = [];
const record = (speaker, text, evidence) =>
  transcript.push({ speaker, text, ...(evidence ? { evidence } : {}) });
const role = (graph, name) =>
  graph.graph.nodes.find((n) => n.layout?.group_id?.endsWith(":" + name));
try {
  record(
    "boundary",
    "MOCK ONLY: no WunderNode account, Rails server, live canvas, provider, credits or publication involved. The recipe server and SDK stdio/HTTP transports are real.",
  );
  record(
    "user",
    "Use this synthetic bottle photo and short brand brief to prepare six Meta static concepts. Show the editable board and price review; do not render.",
  );
  record(
    "agent",
    "Discover recipe and current node catalog. Select the Meta statics recipe and fixture image edit model. Natural-language intent is mapped to tool arguments by this scripted client, not a tested LLM interpreter.",
    {
      recipes: await call(agent, "list_recipes"),
      tools: (await agent.listTools()).tools.map((t) => t.name),
    },
  );
  await call(agent, "get_recipe", { recipe_id: "meta-statics" });
  await call(agent, "get_recipe_node_catalog");
  const initial = await call(agent, "prepare_recipe", await input());
  record(
    "agent",
    "Prepared six named branches and an unknown-price review card; nothing rendered.",
    {
      canvas_url: initial.canvas_url,
      validation: initial.validation,
      concepts: initial.concepts.map((c) => c.id),
    },
  );
  const flatlay = role(
    mock.state.graphs[initial.graph_slug],
    "concept:flatlay:prompt",
  );
  await call(human, "apply_operations", {
    graph_slug: initial.graph_slug,
    cleanup_orphans: false,
    operations: [
      {
        tool: "set_widget_value",
        args: {
          node_id: flatlay.id,
          widget_name: "text",
          value:
            flatlay.widgets.text + "\nHuman edit: use a pale stone surface.",
        },
      },
      {
        tool: "add_note",
        args: {
          text: "Human: preserve this note for client review.",
          color: "purple",
        },
      },
    ],
  });
  record(
    "human canvas edit (fixture)",
    "Changed flat-lay art direction and added a client-review note.",
  );
  await agent.close();
  agent = await freshRecipeClient(mock.url);
  const inspected = await call(agent, "inspect_recipe_canvas", {
    graph_slug: initial.graph_slug,
  });
  record("user", "Make only the studio hero warmer, with soft amber light.");
  const revised = await call(agent, "revise_recipe_concept", {
    graph_slug: initial.graph_slug,
    concept_id: "studio",
    expected_token: inspected.concepts.find((c) => c.id === "studio").token,
    direction: "Make the studio hero warmer, with soft amber light.",
  });
  assert.equal(revised.canvas_url, initial.canvas_url);
  assert.match(
    revised.concepts.find((c) => c.id === "flatlay").current_prompt,
    /Human edit/,
  );
  record(
    "agent",
    "Revised only studio; retained human flat-lay edit and note on the same board.",
    { canvas_url: revised.canvas_url },
  );
  record("user", "Keep that. Add a premium dark-background studio branch.");
  const branched = await call(agent, "add_recipe_branch", {
    graph_slug: initial.graph_slug,
    concept_id: "studio",
    expected_token: revised.concepts.find((c) => c.id === "studio").token,
    direction:
      "Premium close-up with a restrained dark background, preserving product and brand constraints.",
    branch_id: "studio-premium",
  });
  assert.equal(branched.canvas_url, initial.canvas_url);
  record(
    "agent",
    "Added a seventh branch and renewed price review, preserving all prior branches.",
    {
      canvas_url: branched.canvas_url,
      concepts: branched.concepts.map((c) => c.id),
      validation: branched.validation,
    },
  );
  const calls = mock.state.calls.map((c) => c.name);
  assert.equal(calls.filter((n) => /run|render|publish/.test(n)).length, 0);
  await writeFile(
    join(root, "transcript.json"),
    JSON.stringify(transcript, null, 2),
  );
  await writeFile(
    join(root, "final-inspection.json"),
    JSON.stringify(branched, null, 2),
  );
  await writeFile(
    join(root, "evidence.json"),
    JSON.stringify(
      {
        boundary: "mock only; SDK transports real",
        statePath,
        canvas_url: branched.canvas_url,
        initial_concepts: 6,
        final_concepts: 7,
        same_canvas_link: true,
        human_edit_preserved: true,
        paid_calls: 0,
        revision_guarantee: "none across agent read and upstream load",
        calls,
      },
      null,
      2,
    ),
  );
  console.log(
    JSON.stringify(
      {
        boundary: "MOCK ONLY — not a live canvas link",
        statePath,
        evidence: join(root, "evidence.json"),
        transcript: join(root, "transcript.json"),
        canvas_url: branched.canvas_url,
        concepts: 7,
        same_link: true,
        human_edit_preserved: true,
        paid_calls: 0,
      },
      null,
      2,
    ),
  );
} finally {
  await agent.close();
  await human.close();
  await mock.close();
}
