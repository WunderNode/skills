# Set up WunderNode skills

## Claude Code plugin

Choose either this plugin or the standalone setup below. The plugin bundles the repository's skills with the remote WunderNode MCP connection. You can skip the separate skills installer and manual server setup if you use the plugin. If you already use the standalone setup, keep it to avoid duplicates.

In Claude Code, add [WunderNode's own marketplace](https://github.com/WunderNode/skills) and install the plugin.

```text
/plugin marketplace add WunderNode/skills
/plugin install wundernode@wundernode-tools
/reload-plugins
```

Review the source and permissions before accepting. This marketplace is maintained by WunderNode. It is separate from Anthropic's directory. To use the connected tools, open `/mcp`, select the plugin's WunderNode server and authenticate with the account you want to use. Verify the endpoint is `https://app.wundernode.com/api/mcp`. Keep credentials out of the repository and chat.

Try the following checks.

1. Look for `/wundernode:seedance-product-video` in the skill picker. Ask for a written shot plan only.
2. After authentication, ask “Compare two supported models for five vertical product clips of five seconds each. Quote credits and USD. Only use read-only tools. Do not create, upload, edit or render anything.” Verify the quote against the returned settings. Stop if no compatible models are available.

For updates, run `claude plugin marketplace update wundernode-tools` and `claude plugin update wundernode@wundernode-tools` in your shell, then `/reload-plugins` in Claude Code. If your organization restricts marketplaces, check with your administrator.

### Test a checkout before release

From the repository root, run `claude plugin validate .` and `claude plugin validate .claude-plugin/plugin.json`. Both manifests intentionally omit `version`, so the Git commit controls updates. A validator may warn about that choice. Investigate any other warning or error.

Use a separate Claude Code test profile. Replace `WunderNode/skills` in the add command with the absolute path to this checkout. Install the plugin and repeat the two checks above. Confirm the plugin uses the root `skills/` directory, including any new skills, without maintaining a separate list. The relative source requires the full repository or a local checkout. A URL to the raw marketplace file alone will not work.

## Standalone installation

### Install the skills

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

### Connect WunderNode

The prompting skills work on their own. To build or run a graph, connect the WunderNode MCP server.

- In Codex, run `codex mcp add wundernode --url https://app.wundernode.com/api/mcp`, then `codex mcp login wundernode` if needed.
- In Claude Code, run `claude mcp add --scope user --transport http wundernode https://app.wundernode.com/api/mcp`. Open `/mcp`, select WunderNode and authenticate.

Ask the assistant to list the available WunderNode nodes to verify the connection.

## Check discovery without spending credits

Inspect the connected server's tool list. If available, use `search_recipes` with a short query such as `product photo`, then pass the returned ID to `get_recipe`. Use `search_models` to look up the exact operation slug and `estimate_cost` for a batch estimate. Confirm that the response names the model, quantity, currency and credits. Check `get_node_catalog` for live inputs and supported settings.

If the client has an older tool list, reconnect or use the [public agent directory](https://www.wundernode.com/llms.txt). A price lookup does not authorize a paid generation.
