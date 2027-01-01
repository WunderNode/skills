// A loopback MCP fixture, not the WunderNode app or Rails backend.
// Tool shapes follow frontend route.js at 95bbb532...; catalog IDs/model are synthetic.
import { readFile, writeFile } from "node:fs/promises";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { createMcpExpressApp } from "@modelcontextprotocol/sdk/server/express.js";
import { z } from "zod";

export const model = {
  node_type: "api_fixture_edit",
  flavor_name: "Fixture Image Edit",
  prompt_port: 0,
  image_port: 1,
  output_port: 0,
  settings: { aspectRatio: "4:5" },
};
export const catalog = [
  {
    type: "image_input",
    name: "Image",
    executionType: "LOCAL",
    inputs: [{ name: "image", type: "IMAGE", port_index: 0 }],
    outputs: [{ name: "images", type: "IMAGE", port_index: 0 }],
  },
  {
    type: "text_display",
    name: "Text Display",
    executionType: "LOCAL",
    inputs: [{ name: "text", type: "STRING", port_index: 0 }],
    outputs: [{ name: "text", type: "STRING", port_index: 0 }],
    widgets: [{ name: "text", type: "string" }],
  },
  { type: "note", name: "Note", inputs: [], outputs: [] },
  {
    type: model.node_type,
    name: "Image Editor",
    executionType: "API",
    inputs: [
      { name: "prompt", type: "STRING", required: true, port_index: 0 },
      {
        name: "images",
        type: "IMAGE",
        required: true,
        port_index: 1,
        multi_connection: true,
        max_connections: 4,
      },
    ],
    outputs: [{ name: "image", type: "IMAGE", port_index: 0 }],
    default_flavor: model.flavor_name,
    flavors: [
      {
        name: model.flavor_name,
        specific_inputs: [
          {
            key: "aspectRatio",
            input_type: "select",
            settable: true,
            options: [
              { name: "4:5", value: "4:5" },
              { name: "1:1", value: "1:1" },
            ],
          },
        ],
      },
    ],
  },
];
export async function startMock(file) {
  let state;
  try {
    state = JSON.parse(await readFile(file, "utf8"));
  } catch (e) {
    if (e.code !== "ENOENT") throw e;
    state = { graphs: {}, next: 1, calls: [] };
  }
  const hooks = {};
  const persist = () => writeFile(file, JSON.stringify(state, null, 2));
  const get = (slug) => {
    if (!state.graphs[slug]) throw new Error("Unknown graph");
    return state.graphs[slug];
  };
  const response = (value) => ({
    content: [{ type: "text", text: JSON.stringify(value) }],
  });
  function server() {
    const mcp = new McpServer({ name: "MOCK-wundernode", version: "0.1.0" });
    const tool = (name, inputSchema, fn) =>
      mcp.registerTool(name, { inputSchema }, async (args) => {
        try {
          state.calls.push({ name, arguments: structuredClone(args) });
          return response(await fn(args));
        } catch (e) {
          return {
            isError: true,
            content: [{ type: "text", text: e.message }],
          };
        }
      });
    tool(
      "get_node_catalog",
      z.object({ filter: z.string().optional() }),
      () => ({ count: catalog.length, catalog }),
    );
    tool(
      "create_graph",
      z.object({
        name: z.string().optional(),
        description: z.string().optional(),
        team_id: z.number().int().optional(),
      }),
      async ({ name }) => {
        const slug = `mock-${state.next++}`;
        state.graphs[slug] = {
          slug,
          name,
          team: null,
          writable_via_mcp: true,
          sync: { mode: "rest" },
          revision: 1,
          graph: { nodes: [], links: [], connections: [] },
          node_outputs: {},
          assets: {},
        };
        await persist();
        return {
          slug,
          name,
          team: null,
          url_hint: `Open in Wundernode at /projects/${slug}`,
        };
      },
    );
    tool(
      "upload_asset",
      z.object({
        graph_slug: z.string(),
        url: z.string().optional(),
        content_base64: z.string().optional(),
        content_type: z.string().optional(),
        filename: z.string().optional(),
      }),
      async (args) => {
        const graph = get(args.graph_slug);
        const id = `asset-${state.next++}`;
        graph.assets[id] = args;
        await persist();
        return { asset_id: id };
      },
    );
    tool(
      "get_graph",
      z.object({ graph_slug: z.string() }),
      async ({ graph_slug }) => {
        const { revision, assets, ...graph } = get(graph_slug);
        return structuredClone(graph); // Current real get_graph does not expose caller revision.
      },
    );
    tool(
      "apply_operations",
      z.strictObject({
        graph_slug: z.string(),
        operations: z
          .array(
            z.object({
              tool: z.enum([
                "add_node",
                "remove_node",
                "connect_nodes",
                "disconnect_nodes",
                "set_widget_value",
                "set_specific_input_value",
                "set_node_flavor",
                "add_note",
                "duplicate_graph_scope",
              ]),
              args: z.record(z.string(), z.any()),
            }),
          )
          .min(1),
        cleanup_orphans: z.boolean().optional(),
      }),
      async ({ graph_slug, operations }) => {
        await hooks.beforeApply?.(get(graph_slug)); // Models a human change AFTER agent read, BEFORE server load.
        const original = get(graph_slug);
        const revision = original.revision;
        const graph = structuredClone(original);
        const ids = {},
          results = [];
        const resolve = (id) => ids[id] || String(id);
        let temp = 0;
        for (const { tool, args } of operations) {
          if (tool === "add_node" || tool === "add_note") {
            const id = `n-${state.next++}`;
            ids[`temp_${++temp}`] = id;
            const note = tool === "add_note";
            if (!note && !catalog.some((n) => n.type === args.type))
              throw new Error("Unknown type");
            const node = {
              id,
              type: note ? "note" : args.type,
              name: note
                ? "Note"
                : catalog.find((n) => n.type === args.type).name,
              pos: [0, 0],
              size: [374, 340],
              layout: {
                ...(args.layout_group ? { group_id: args.layout_group } : {}),
                ...(args.target
                  ? { note_target: { node_id: resolve(args.target.node_id) } }
                  : {}),
              },
              widgets: note ? { note: args.text } : args.widget_values || {},
              ...(args.flavor_name
                ? {
                    current_flavor: args.flavor_name,
                    specific_input_values: args.specific_input_values || {},
                  }
                : {}),
            };
            graph.graph.nodes.push(node);
            if (args.asset_id) {
              if (!graph.assets[args.asset_id])
                throw new Error("Unknown asset");
              graph.node_outputs[id] = [
                {
                  source: "widget:image",
                  kind: "IMAGE",
                  asset_ids: [args.asset_id],
                  urls: [
                    `https://mock.wundernode.invalid/assets/${args.asset_id}`,
                  ],
                  texts: [],
                },
              ];
            }
            results.push({ tool, success: true, node_id: `temp_${temp}` });
          } else if (tool === "connect_nodes") {
            const from = resolve(args.from_node_id),
              to = resolve(args.to_node_id);
            const source = graph.graph.nodes.find((n) => n.id === from),
              target = graph.graph.nodes.find((n) => n.id === to);
            const out = catalog
              .find((n) => n.type === source?.type)
              ?.outputs?.find((p) => p.port_index === args.from_port_index);
            const into = catalog
              .find((n) => n.type === target?.type)
              ?.inputs?.find((p) => p.port_index === args.to_port_index);
            if (!out || !into || out.type !== into.type)
              throw new Error("Port mismatch");
            graph.graph.links.push([
              `link-${state.next++}`,
              from,
              args.from_port_index,
              to,
              args.to_port_index,
              out.type,
            ]);
          } else if (tool === "set_widget_value") {
            const node = graph.graph.nodes.find(
              (n) => n.id === resolve(args.node_id),
            );
            if (
              !node ||
              args.widget_name !== "text" ||
              typeof args.value !== "string"
            )
              throw new Error("Invalid widget");
            node.widgets.text = args.value;
          } else throw new Error(`Fixture does not implement ${tool}`);
        }
        await hooks.duringApply?.(original); // Models optimistic conflict after server load, before save.
        if (original.revision !== revision)
          throw new Error(
            "STALE_GRAPH_VERSION: fixture optimistic save conflict",
          );
        graph.revision++;
        state.graphs[graph_slug] = graph;
        await persist();
        return { success: true, node_ids: ids, results, removed_orphans: [] };
      },
    );
    return mcp;
  }
  const app = createMcpExpressApp();
  // The SDK express helper's default parser allows 100 KiB, sufficient for the tiny synthetic packshot.
  app.post("/mcp", async (req, res) => {
    const mcp = server();
    const transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
      enableJsonResponse: true,
    });
    try {
      await mcp.connect(transport);
      res.on("close", () => {
        transport.close();
        mcp.close();
      });
      await transport.handleRequest(req, res, req.body);
    } catch (error) {
      if (!res.headersSent) res.status(500).json({ error: error.message });
    }
  });
  app.get("/mcp", (_req, res) => res.sendStatus(405));
  app.delete("/mcp", (_req, res) => res.sendStatus(405));
  const http = await new Promise((resolve) => {
    const h = app.listen(0, "127.0.0.1", () => resolve(h));
  });
  return {
    url: `http://127.0.0.1:${http.address().port}/mcp`,
    state,
    hooks,
    persist,
    close: () => new Promise((resolve) => http.close(resolve)),
  };
}
