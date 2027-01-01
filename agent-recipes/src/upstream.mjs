import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

// Deliberately excludes run_node, exports, deletion, publication and arbitrary calls.
const ALLOWED = new Set([
  "get_node_catalog",
  "create_graph",
  "upload_asset",
  "get_graph",
  "apply_operations",
]);
export class WunderNodeClient {
  constructor(client) {
    this.client = client;
  }
  async discover() {
    const tools = [];
    let cursor;
    do {
      const page = await this.client.listTools({ cursor });
      tools.push(...page.tools);
      cursor = page.nextCursor;
    } while (cursor);
    for (const name of ALLOWED) {
      if (!tools.some((t) => t.name === name))
        throw new Error(`Missing upstream tool: ${name}`);
    }
    return tools;
  }
  async call(name, args) {
    if (!ALLOWED.has(name))
      throw new Error(
        `Recipe adapter refuses ${name}; paid generation requires separate explicit confirmation.`,
      );
    const result = await this.client.callTool({ name, arguments: args });
    if (result.isError)
      throw new Error(
        result.content?.find((c) => c.type === "text")?.text ||
          `${name} failed`,
      );
    const data =
      result.structuredContent ??
      JSON.parse(result.content.find((c) => c.type === "text").text);
    if (data.success === false)
      throw new Error(`${name} rejected: ${data.error}`);
    return data;
  }
  close() {
    return this.client.close();
  }
}
export async function connectUpstream() {
  const url = new URL(
    process.env.WN_MCP_URL || "https://app.wundernode.com/api/mcp",
  );
  const mock = process.env.WN_MOCK === "1";
  if (mock && !["127.0.0.1", "localhost"].includes(url.hostname))
    throw new Error("Mock mode requires a loopback MCP URL.");
  if (!mock && url.href !== "https://app.wundernode.com/api/mcp")
    throw new Error(
      "Live adapter is restricted to the official WunderNode MCP.",
    );
  const token = process.env.WN_MCP_TOKEN;
  if (!mock && !token)
    throw new Error(
      "Configure WN_MCP_TOKEN outside chat; no live credentials are available.",
    );
  const client = new Client({
    name: "wundernode-agent-recipes",
    version: "0.1.0",
  });
  await client.connect(
    new StreamableHTTPClientTransport(url, {
      requestInit: token
        ? { headers: { Authorization: `Bearer ${token}` } }
        : undefined,
    }),
  );
  const upstream = new WunderNodeClient(client);
  await upstream.discover();
  return upstream;
}
