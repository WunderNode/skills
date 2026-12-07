# Wundernode AI Video Workshop

Nine Wundernode skills for turning product photos into video, keeping characters consistent, and editing footage with your AI assistant.

## Install in Claude chat

1. [Download the Claude ZIP](https://raw.githubusercontent.com/WunderNode/skills/master/wundernode-workshop-claude.zip). Keep it zipped.
2. In Claude, open **Settings → Connectors → Add custom connector**. Name it **Wundernode**, paste `https://app.wundernode.com/api/mcp`, and approve access.
3. In **Customize → Skills**, choose **Add → Upload a skill** and select `wundernode-workshop-claude.zip`. If your interface uses **Plugins** in place of **Customize**, open **Plugins → Skills**.

## Install in Codex or Claude Code

Paste this into your assistant:

> Install the Wundernode workshop skills from https://github.com/WunderNode/skills and connect my Wundernode account. Follow SETUP.md in that repository. Handle the setup you can and tell me where to click if I need to sign in or approve access. Verify that Wundernode is connected before creating a project or spending credits.

For camera movement, timed cuts and reveals, see the [MAGI 2 prompting skill](skills/magi-2-prompt/SKILL.md).

## Try it

Start a new chat, attach a product photo, and say:

> Use Wundernode to turn this photo into a short vertical product video. Build an editable canvas and show me what it will cost before rendering.

See the [setup and update instructions](SETUP.md) and the [video workflow examples](VIDEO-WORKFLOWS.md).
