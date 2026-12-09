# WunderNode AI Video Skills

Nine Wundernode skills for turning product photos into video, keeping characters consistent, and editing footage with your AI assistant.

## Install in Codex or Claude Code

Paste this into your assistant:

> Install the WunderNode skills from https://github.com/WunderNode/skills and connect my Wundernode account. Follow SETUP.md in that repository. Handle the setup you can and tell me where to click if I need to sign in or approve access. Verify that Wundernode is connected before creating a project or spending credits.

For camera movement, timed cuts and reveals, see the [MAGI 2 prompting skill](skills/magi-2-prompt/SKILL.md).

## Try it

Start a new chat, attach a product photo, and say:

> Use Wundernode to turn this photo into a short vertical product video. Build an editable canvas and show me what it will cost before rendering.

See the [setup and update instructions](SETUP.md) and the [video workflow examples](VIDEO-WORKFLOWS.md).

## Find a workflow

| What you want to do | Skill |
| --- | --- |
| Build an editable graph and review costs before rendering | [WunderNode pipelines](skills/wundernode-pipelines/SKILL.md) |
| Turn product photos into a video ad | [Product video](skills/seedance-product-video/SKILL.md) |
| Turn an approved ad concept into fresh footage | [Ad adaptation](skills/seedance-ad-adaptation/SKILL.md) |
| Create a reusable character reference | [Character sheets](skills/wundernode-character-sheets/SKILL.md) |
| Keep a character consistent across shots | [Character scenes](skills/seedance-character-scenes/SKILL.md) |
| Animate between two exact compositions | [First and last frames](skills/wundernode-first-last-video/SKILL.md) |
| Edit existing video with Kling O3 or Gemini Omni | [Video editing](skills/wundernode-video-edit/SKILL.md) |
| Write a multimodal or multi-shot brief | [Seedance 2.5 prompting](skills/seedance-25-prompt/SKILL.md) |
| Direct camera movement, blocking and reveals | [MAGI 2 prompting](skills/magi-2-prompt/SKILL.md) |

To select skills interactively in a supported coding agent environment, run `npx skills add WunderNode/skills`. Installing a skill and connecting an account are separate steps. See [setup](SETUP.md) for authentication.

## Explore without rendering

- [ChatGPT connection guide](https://docs.wundernode.com/mcp/chatgpt) and [Claude connection guide](https://docs.wundernode.com/mcp/claude)
- [Public model rates in USD](https://www.wundernode.com/models.json) and [plans and pricing](https://www.wundernode.com/pricing.md)
- [Machine-readable workflow index](https://www.wundernode.com/recipes/retrieval.json) and [help index](https://www.wundernode.com/help/retrieval.json)

Try asking your assistant to compare the price of ten five-second product shots with two compatible models and wait for approval before creating anything.
