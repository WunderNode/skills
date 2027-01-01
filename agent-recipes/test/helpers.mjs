import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { readFile } from "node:fs/promises";
import { model } from "./mock-upstream.mjs";
export async function freshRecipeClient(url) {
  const client = new Client({ name: "fresh-agent", version: "1.0.0" });
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [new URL("../src/server.mjs", import.meta.url).pathname],
    env: url ? { WN_MOCK: "1", WN_MCP_URL: url } : {},
    stderr: "pipe",
  });
  await client.connect(transport);
  return client;
}
export async function upstreamClient(url) {
  const client = new Client({ name: "human-canvas-fixture", version: "1.0.0" });
  await client.connect(new StreamableHTTPClientTransport(new URL(url)));
  return client;
}
export async function call(client, name, args = {}) {
  const result = await client.callTool({ name, arguments: args });
  if (result.isError) throw new Error(result.content[0].text);
  return JSON.parse(result.content[0].text);
}
export async function input(extra = {}) {
  return {
    recipe_id: "meta-statics",
    name: "Synthetic bottle • Meta concept board",
    brief:
      "A reusable bottle for commuters. Warm cream and forest green, soft daylight, understated editorial photography. Preserve the bottle and label.",
    approved_claims: ["Reusable bottle"],
    model: structuredClone(model),
    product: {
      content_base64: (
        await readFile(
          new URL("../demo/synthetic-product.png", import.meta.url),
        )
      ).toString("base64"),
      content_type: "image/png",
      filename: "synthetic-product.png",
      authorized: true,
    },
    ...extra,
  };
}
