# WunderNode AI Video Skills

Use these 21 skills with your AI assistant to plan a shoot, make images and video, review takes and hand the selected media to an editor.

## Install in Codex or Claude Code

Paste this into your assistant:

> Install the WunderNode skills from https://github.com/WunderNode/skills and connect my Wundernode account. Follow SETUP.md in that repository. Handle the setup you can and tell me where to click if I need to sign in or approve access. Verify that Wundernode is connected before creating a project or spending credits.

For camera movement, timed cuts and reveals, see the [MAGI 2 prompting skill](skills/magi-2-prompt/SKILL.md).

## Try it

Start a new chat, attach a product photo, and say:

> Use Wundernode to turn this photo into a short vertical product video. Build an editable canvas and show me what it will cost before rendering.

See the [setup and update instructions](SETUP.md) and the [video workflow examples](VIDEO-WORKFLOWS.md).

## Find a workflow

### Plan, review and deliver

These skills default to a dry run. Try “Draft three opening hooks for this ad and show where each would rejoin the existing footage. Keep it in chat.” You can start planning without a connected account. Project inspection and production require a WunderNode connection.

| What you want to do | Skill |
| --- | --- |
| Pitch a recurring story with the product in the plot | [Micro-drama ads](skills/wundernode-microdrama-ads/SKILL.md) |
| Test openings while preserving the approved body | [Ad hook variations](skills/wundernode-video-ad-hooks/SKILL.md) |
| Convert a script into a timed shot list | [Script to storyboard](skills/wundernode-script-to-storyboard/SKILL.md) |
| Measure cuts and produce a reference shot list | [Video shot breakdown](skills/wundernode-video-shot-breakdown/SKILL.md) |
| Compare compatible model costs and a retake budget | [Video cost estimate](skills/wundernode-video-cost-estimate/SKILL.md) |
| Find continuity errors across adjacent shots | [Continuity audit](skills/wundernode-video-continuity/SKILL.md) |
| Adapt dialogue, captions and timing for a new market | [Video localization](skills/wundernode-video-localization/SKILL.md) |
| Create a consistent set of stills from SKU references | [Product photography](skills/wundernode-ecommerce-product-photos/SKILL.md) |
| Scope a packaging change across existing videos | [Product change impact](skills/wundernode-product-change-impact/SKILL.md) |
| Choose among alternative takes of one shot | [Take review](skills/wundernode-video-take-review/SKILL.md) |
| Assemble selected clips into a review video | [Rough cut assembly](skills/wundernode-video-rough-cut/SKILL.md) |
| Deliver selected media to a DaVinci Resolve editor | [Resolve media export](skills/wundernode-resolve-media-handoff/SKILL.md) |

### Generate and edit footage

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
