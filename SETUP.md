# Set up WunderNode skills

## Install the skills

Use the command for your assistant.

**Codex**

```sh
npx skills add https://github.com/WunderNode/skills -g -a codex -s '*' -y
```

**Claude Code**

```sh
npx skills add https://github.com/WunderNode/skills -g -a claude-code -s '*' -y
```

To update the skills or pick up newly added skills, rerun the install command for your assistant.

## Connect WunderNode

The prompting skills work on their own. To build or run a graph, connect the WunderNode MCP server.

- In Codex, run `codex mcp add wundernode --url https://app.wundernode.com/api/mcp`, then `codex mcp login wundernode` if needed.
- In Claude Code, run `claude mcp add --scope user --transport http wundernode https://app.wundernode.com/api/mcp`. Open `/mcp`, select WunderNode and authenticate.

Ask the assistant to list the available WunderNode nodes to verify the connection.

## Check discovery without spending credits

Inspect the connected server's tool list. If available, use `search_recipes` with a short query such as `product photo`, then pass the returned ID to `get_recipe`. Use `search_models` to look up the exact operation slug and `estimate_cost` for a batch estimate. Confirm that the response names the model, quantity, currency and credits. Check `get_node_catalog` for live inputs and supported settings.

If the client has an older tool list, reconnect or use the [public agent directory](https://www.wundernode.com/llms.txt). A price lookup does not authorize a paid generation.
