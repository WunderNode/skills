# Set up Wundernode for the workshop

## Claude chat

1. In Claude, open **Settings → Connectors → Add custom connector**. Name it **Wundernode**, paste `https://app.wundernode.com/api/mcp`, and approve access in the browser.
2. In **Customize → Skills**, choose **Add → Upload a skill** and select [wundernode-workshop-claude.zip](https://raw.githubusercontent.com/WunderNode/skills/master/wundernode-workshop-claude.zip). Upload the ZIP as downloaded. If Claude asks to enable code execution and file creation for custom skills, enable it in Settings.
3. Start a new chat, enable the Wundernode connector if needed, and try: “Use my Wundernode workshop skills. Check that Wundernode is connected and show me the plan to turn a product photo into a short clip. Stop before rendering.”

Claude chat requires you to add the connector and upload the ZIP yourself. For an update, return to the same download link and replace the installed workshop skill with the new ZIP.

## Codex desktop or Claude Code

Attach the downloaded **Wundernode workshop kit** to your agent, or open the unzipped folder in the agent. Paste this message:

> Please set up Wundernode using https://github.com/WunderNode/skills. Install all Wundernode skills for this app using the steps in SETUP.md. Connect the official Wundernode MCP at https://app.wundernode.com/api/mcp. Do the setup you can perform here and show me exactly where to click if you need me to approve account access. Once connected, check that the tool catalog is visible. Stop before creating a project, uploading an asset, or spending credits.

### Instructions for the agent

- Identify the host as Codex or Claude Code. Locate the repo root containing `skills/` after extracting the workshop kit if needed. Use the official Git source at https://github.com/WunderNode/skills to enable source-based updates. If the user supplied the local kit for offline setup, use its extracted folder.
- With Node.js/npm available, run `npx skills add <repo-or-local-path> -g -a <codex-or-claude-code> -s '*' -y`, replacing the placeholders with the actual source and the one current host ID. Scope the install to this host. If npm is missing, follow the host’s filesystem skill instructions and copy the skill folders with their references intact. Use the wildcard only against the official Wundernode release source or this kit folder. Preserve unrelated files and skill installations.
- Inspect existing MCP configuration before adding an entry. In Codex, use `codex mcp add wundernode --url https://app.wundernode.com/api/mcp` and, if needed, `codex mcp login wundernode`. If the CLI is unavailable, use Codex's MCP settings or ask the attendee to use the connector setup shown in their app.
- In Claude Code use `claude mcp add --scope user --transport http wundernode https://app.wundernode.com/api/mcp`. Guide the attendee to type `/mcp`, select Wundernode and choose **Authenticate**. Account access requires the attendee's approval.
- Open a fresh session if needed to see the skills or MCP tools. Confirm availability with the read-only node catalog. Explain any step the current host prevents you from doing.

Standard ChatGPT browser chats on personal plans are a poor fit for this workshop. Direct people to Claude chat or Codex desktop for the live demo.

## Update later

For an install from the official Git repo, attendees can paste this into Codex or Claude Code:

> Update my Wundernode workshop skills from their official source, including any new skills in the latest release. Keep my other skills as they are. Tell me if I need a fresh chat.

Use the installed skill metadata to verify the official source. For Git-sourced Skills CLI installs, update only installed skills from this pack using `npx skills update <installed-wundernode-skill-names> -g`. Then rerun the official Wundernode pack install command to pick up new skill names, which an update of existing skills alone won't install. For a local ZIP or folder, download the replacement from the same workshop page. Current models and supported inputs are read from the live Wundernode catalog during the workflow.

[Wundernode’s Claude connection guide](https://www.wundernode.com/blog/wundernode-mcp/) · [Skills CLI](https://github.com/vercel-labs/skills) · [Claude custom skills](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills)
