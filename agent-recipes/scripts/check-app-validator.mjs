// Optional pure contract check against an authorized local private app checkout.
// No private application source is copied into this public package.
import { readFile, writeFile, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { catalog } from "../test/mock-upstream.mjs";
const frontend = process.argv[2];
if (!frontend)
  throw new Error(
    "Usage: node scripts/check-app-validator.mjs /path/to/wundernode-frontend [mock-state.json]. Run npm run demo first.",
  );
const evidence = JSON.parse(
  await readFile(new URL("../.demo/evidence.json", import.meta.url)),
);
const state = JSON.parse(await readFile(process.argv[3] || evidence.statePath));
const temp = await mkdtemp(join(tmpdir(), "wn-private-validator-"));
const log = console.info;
try {
  await writeFile(join(temp, "package.json"), '{"type":"module"}');
  for (const name of ["validateOperation.js", "batchSize.js"])
    await writeFile(
      join(temp, name),
      await readFile(join(resolve(frontend), "src/app/api/copilot", name)),
    );
  const { VirtualGraph } = await import(
    pathToFileURL(join(temp, "validateOperation.js")).href
  );
  console.info = () => {};
  const results = [];
  for (const call of state.calls.filter((c) => c.name === "apply_operations")) {
    const initial =
      call.arguments.operations[0].tool === "add_node" &&
      call.arguments.operations[0].args.type === "image_input";
    const vg = new VirtualGraph(
      catalog,
      initial
        ? { nodes: [], links: [] }
        : state.graphs[call.arguments.graph_slug].graph,
    );
    for (const [i, operation] of call.arguments.operations.entries()) {
      const result = vg.executeToolCall(operation.tool, operation.args);
      if (!result.success)
        throw new Error(
          `Application validator rejected operation ${i + 1}: ${result.error}`,
        );
    }
    results.push({
      graph_slug: call.arguments.graph_slug,
      operations: call.arguments.operations.length,
      validated: true,
    });
  }
  const report = {
    boundary:
      "Real app VirtualGraph, synthetic catalog; not materializer, Rails or browser persistence",
    results,
  };
  await writeFile(
    new URL("../.demo/app-validator-check.json", import.meta.url),
    JSON.stringify(report, null, 2),
  );
  console.log(JSON.stringify(report, null, 2));
} finally {
  console.info = log;
  await rm(temp, { recursive: true, force: true });
}
