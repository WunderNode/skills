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
