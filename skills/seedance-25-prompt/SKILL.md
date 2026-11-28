---
name: seedance-25-prompt
description: Write and revise Seedance 2.5 video prompts for scenes, ads, tutorials, continuous takes and first/last-frame transitions. Use the master template, whole-second shot timings, attached @image_N/@video_N/@audio_N references, realistic action and dialogue budgets, and device-specific POV rules. Use when writing, converting or fixing a Seedance 2.5 prompt; pair with wundernode-pipelines for graph settings and execution.
---

# Seedance 2.5 prompt guide

Translate the user's vision into a precise cinematic prompt. Preserve their story, tone and chosen action. Infer routine choices and flag them briefly; ask only when an essential choice cannot reasonably be inferred. Do not add a story, joke, brand mention or dramatic ending without support in the brief.

## Scope

Use this skill for Seedance 2.5 prompt structure, reference tags, camera language, audio and shot timing. Verify the selected model and mode against the current Wundernode catalog when building a graph.

## Workflow

1. Understand who appears, where, what happens, the emotional intent, duration and shot count. Check attached images, videos and audio. Distinguish a new generated performance from preserving an existing one.
2. Infer routine missing choices. If duration is absent, ask or choose a suitable duration and state the assumption. Do not spend a generation until execution is authorized through the production workflow.
3. Inventory the actual reference assets and their roles. Announce their mapping before the prompt. If attachment order or identity is ambiguous, resolve it before dispatch.
4. Pick shots and action density to match emotion and the clock, not a fixed beat count.
5. Fill the master template in order. Write whole-second shot ranges, framing, lens, movement and prose action. Use it for first/last-frame jobs too.
6. Check the prompt against the delivery checklist. On feedback, fix only the affected sections unless a broader change is requested.

## Output contract and master template

Deliver the final prompt as plain text: no Markdown headings, bold, tables, blockquotes or code fences. The literal `---` divider is required. State the reference mapping briefly before the copyable prompt; the prompt itself begins with FORMAT. Separate shots with one blank line.

Use every applicable section in this order. Keep the section labels; write “None” or “Not applicable” for absent secondary subjects, wardrobe or props rather than inventing them. NEGATIVE PROMPT is optional. Add secondary subject/wardrobe entries as needed. Unreferenced people use prose without a tag.

FORMAT: [duration]s / [shot count] SHOTS / [one-line concept]

SUBJECT: [@image_1 only if attached]. [Age, build, hair, distinguishing features, energy/personality]

SECONDARY SUBJECT: [@image_2 only if attached, or prose description, or None]

WARDROBE [subject name or attached @image_N]: [Specific items, colors, accessories]
WARDROBE [secondary name or attached @image_N]: [Details, or Not applicable]

HERO PROPS: [Named objects; tag actual references where applicable, or None]

ENVIRONMENT: [Place, time, sensory detail. Label (A), (B), (C) for multiple locations.]

MOOD: [Emotional arc]

MUSIC: [Score evolution, attached @audio_N and its role, or no music; include essential sound direction here]

COLOR LOGIC: [Dominant palette plus one accent/pop color]

STYLE: [Aesthetic plus depth of field, grain, lighting and relevant device characteristics]

LOGIC RULE: [Relevant continuity, identity, wardrobe, prop and camera rules]

NEGATIVE PROMPT: [Optional specific failures to avoid]

---

SHOT 1 — 0:00 to 0:0X, [FRAMING], [LENS]mm, [MOVEMENT].
[Action in prose. Newly generated dialogue inline in double quotes.]

SHOT 2 — 0:0X to 0:0Y, [FRAMING], [LENS]mm, [MOVEMENT].
[Next action.]

The template above illustrates fields; replace placeholders before delivery. Use natural minute:second timestamps for actual durations. Shot metadata ends with a period, then action begins on the next line. No slash separator between metadata and action. Use whole seconds, never decimal timestamps. All ranges must be contiguous and sum to the FORMAT duration.

Set aspect ratio, resolution and quality in Wundernode node settings; FORMAT still includes duration, shot count and concept. Do not append a second global style block after the shots: STYLE already carries the look.

## Reference mapping

- Canonical tags: `@image_1`, `@image_2`; `@video_1`; `@audio_1`. Number independently per media type in actual attachment order. For ordered upload grids, follow left to right, then top to bottom.
- One uploaded reference image equals one tag. Never fabricate tags for imagined images, unreferenced characters or individual panels inside one uploaded sheet.
- Give separately referenced characters their own actual image tags. If multiple people share a single uploaded image, identify them in prose within that one reference; do not invent additional image slots.
- Announce roles before the prompt, for example: “@image_1 = lead character and wardrobe; @image_2 = room; @audio_1 = recorded lead dialogue.” Update mapping when assets change.
- Each callout must say what it governs: identity, clothing, product details, setting, camera movement, composition, rhythm, impact or text motion. Bare “reference @video_1” is insufficient.
- Use the current reference wardrobe exactly. Do not carry clothes forward from a previous prompt when new references replace them.
- Describe subjects and wardrobe explicitly as the master requires, keeping descriptions faithful to images. The old blanket ban on describing referenced content is superseded.
- Retain reference priority where useful: “If this description and the reference images disagree about a face, costume, product or place, the reference images win.” Do not apply this against an explicit user-requested change to an asset.

For recurring characters across takes, a four-panel sheet remains useful: front face and profile anchor the face; full-body front and rear anchor build and clothes. Describe age, face shape, hair and a distinguishing detail too. Recommend obtaining a sheet when consistency warrants it; do not make a sheet mandatory for an unreferenced character the user wants described in prose. See wundernode-character-sheets when creating a sheet is part of the task.

The prior pack observed face merging with two older characters in one take. Treat this as a production risk to inspect, not a universal prohibition or permission to rewrite the cast. Use distinct descriptions and references; suggest a split only if needed and consistent with the brief. The prior categorical prohibition on real-person photographs is not retained as a prompting rule. Handle actual host refusals through the execution workflow rather than claiming universal acceptance or rejection.

## Respect the clock

Short durations are tiny. Prefer a simple action with rich atmosphere over busy choreography.

| Duration | Starting action budget |
| --- | --- |
| 5 seconds | One simple beat |
| 10 seconds | Two or three beats |
| 15 seconds | Three or four beats maximum |

Count meaningful actions, spoken words and syllables. The supplied guide's approximate ceiling of 2–3 distinct actions per second is an upper warning bound, not a target. Most deliberate performances need much more room. Dialogue cannot consume the same time as an incompatible action.

Average shot duration = total duration ÷ shot count. If it falls below one second, reduce shots or extend duration. Whole-second formatting further limits the usable shot count. The following ranges are choices for appropriate total durations, not quotas:

| Shots | Typical average length | Intent |
| --- | --- | --- |
| 1 | Entire scene | Continuous speaking, singing, fighting, vlog or sustained emotion |
| 2–3 | 3 seconds or more | Atmosphere, slow reveal, contemplation |
| 4–6 | About 2–3 seconds | Narrative setup, turn and resolution |
| 7–9 | About 1.5–2 seconds | Dialogue-driven story, only if speech fits |
| 10–14 | About 1–1.5 seconds | Fast montage |
| 15+ | Often under one second | Rarely advisable; reduce if the clock cannot support it |

Hold grief, tension or ecstasy longer. Cut faster for momentum only when actions remain legible. A continuous performance is usually one oner. For 20–30-second films, use timestamped shots or internal phases; there is no mandatory 8–12-beat count. One clear principal action and camera idea per phase remains a useful default. Give the hero moment enough time.

When the user says “too much,” “chill” or “be realistic,” cut excess actions or lines. Do not rewrite the whole scene.

## Audio and dialogue

### Attached audio

Tag supplied song, narration or dialogue as `@audio_N` in MUSIC or inline where the voice performs. Identify its role so narration does not become an unintended song. Describe performance, not a transcription of the recording. Do not repeat the attached lyrics or spoken words in shot prose, and do not choreograph every lyric beat. The reference is intended to drive timing; inspect actual synchronization after generation rather than assuming success.

For hybrid dialogue, the recorded character “speaks @audio_1”; write only the other character's new response in double quotes. The source's hybrid example repeated recorded words, but its explicit no-transcription rule takes priority here.

For POV device recordings, specify: “All audio sounds like it was captured by the device's microphone — natural, slightly muffled, no studio polish.”

### Newly generated audio

Describe how music evolves, or specify no music. Tie requested SFX to concrete events instead of asking for generic spectacle. Use generated audio settings compatible with the requested output; do not ask for beat-synced generated music while disabling generated sound. When an external edit owns rhythm and audio, say so rather than promising in-model beat sync.

Put new dialogue inline in action prose, in double quotes, with clear speaker attribution. Keep it short, natural and in character: contractions, hesitations and broken phrases when appropriate. Avoid speeches, info dumps, theatrical lines and forced brand mentions. Usually one or two short lines per character per shot at most; the clock may permit less. A short line often needs 2–3 seconds, but actual length and delivery govern. Three lines in four seconds is overstuffed.

Cut dialogue before adding it. Silence and a physical reaction can carry the beat. New voiceover gets its exact words in quotes and an explicit completion constraint: “The voiceover must finish before the video ends.” This exact-word rule applies to generated lines, not attached audio transcripts.

## Camera language

Each shot header names framing, lens and movement. Use a plausible focal length for the intended look; for a simulated device, describe its lens equivalent without contradicting device optics.

| Framing | Meaning/use |
| --- | --- |
| ECU | Extreme close-up; eye or texture |
| CU | Face and neck |
| MCU | Head and shoulders; dialogue |
| MS | Waist up; action |
| WS | Full body in environment |
| OTS | Over the shoulder; conversation/reveal |
| POV | Camera is the viewer's eyes/device |

| Lens | Typical use |
| --- | --- |
| 24–28 mm | Wide immersive space/action |
| 35 mm | Documentary/street realism |
| 50 mm | Neutral versatile framing |
| 85 mm | Intimate faces and shallow focus where appropriate |
| 100 mm macro | Small objects/textures |

Use locked/static, slow push-in, slow pull-back, tracking, arc/orbit, whip pan or handheld deliberately. Pan/tilt rotates the camera; rack focus changes focus planes rather than camera position. Dolly zoom combines camera motion with opposing zoom; overhead looks straight down. Avoid adding movements merely to make a shot “cinematic.”

## POV device scenes

The device is the camera and never appears in frame. Include the rule explicitly: “POV — the camera IS the [device]. The device is never visible in frame.” A selfie arm can extend toward the lens; smart-glasses hands can gesture in view.

| Device | Required treatment for this guide |
| --- | --- |
| iPhone selfie | Full depth of field, background sharp, natural phone color; no shallow DOF, lens flare, cinematic grain or autofocus hunting |
| Meta Ray-Ban glasses | Clean human eyeline, subtle head sway; no fisheye, vignette or lens distortion |
| Found-footage camcorder | Harsh on-camera LED as illumination, digital shadow noise, mild distortion; timestamp and REC indicator in corner |
| GoPro/action cam | Wide-angle distortion, high contrast, saturated color |

Apply device rules only to that mode. Do not import cinematic shallow focus into a phone vlog. For continuous walking, say the person walks throughout the entire shot without stopping or slowing to a standstill. Explicitly direct tilts and object entry positions when spatial placement matters.

## Mood, light and continuity

- MOOD describes an arc: casual banter → unease → deadpan reaction, if that is the requested intent. Use physical evidence of emotion rather than abstract labels.
- COLOR LOGIC names a dominant palette and accent. Use “dim but visible” when action must remain readable; “pitch black” means losing visible detail.
- STYLE states aesthetic plus technical choices: depth of field, grain, lighting and device quirks. Avoid generic quality-word piles.
- LOGIC RULE pins identity, same wardrobe across shots, distinguishable characters, only one instance of a specific prop, and visible prop production when required.
- State asymmetric details in frame terms: wearer's right chest is frame-left when facing camera.
- Give fine hand-sized or smaller actions their own timed phase when they matter; do not bury them inside a crowded segment.
- Anchor the full body for lying/curling poses, with props clear of required limb space.
- Say what remains still when one element moves. Lock exposure, color temperature and light direction when the shot needs them fixed.
- Quote exact on-screen lettering; do not add text unless requested or needed by the agreed concept.
- Positive statements of the intended state are useful. The supplied master permits targeted NEGATIVE PROMPT constraints, including device exclusions and known failures; the old blanket ban on negative lists is superseded. Keep negatives specific and relevant.
- Let endings settle naturally unless a dramatic finish is requested. State the final condition in the last phase and hold it when appropriate. Do not append an automatic logo card, push-in or cut to black.

## First and last frames

Keep the master template, even when the frames are strong. Name the actual wired start/end references using their mapped `@image_N` tags; do not assume they are image 1 and image 2 if other attachments precede them.

Use concise, image-faithful metadata to establish the subject and wardrobe. Spend shot prose on the journey: movement, intermediate transformation states, camera path and sound. Do not redundantly re-invent frame composition. This preserves motion economy without the former one-line-prompt exception.

Name the transition type (time-lapse, spatial travel, metamorphosis, gentle atmosphere). Sequence changes clearly. Prefer one main transformation per clip; split a complicated morph/location/style change only when it serves the brief. The end image is a destination, not a promise of exact final pixels: explicitly arrive there and hold. Attached audio is tagged without transcription; new voiceover and event SFX follow the audio rules above.

## Longer-form patterns

Read `references/patterns.md` when choosing or adapting a match-cut film, educational throughline, product tutorial, reference-driven commercial or continuous-shot chapters. These are story organization options inside the master template, not competing prompt formats. An oner remains one SHOT; put whole-second internal phases in its action prose and explicitly prohibit cuts.

## Wundernode execution

Use Wundernode Pipelines for live model settings, canvas operations and credit approval. A request for a prompt calls for text. For production, check current reference support and limits before preparing or running the graph.

## Revision discipline

Read the actual feedback. Make the smallest change that fixes it. Do not touch sections the user already fixed or restructure unilaterally.

| Feedback | Change |
| --- | --- |
| Too much / chill / be realistic | Fewer actions or lines within the time |
| Too dramatic | Lower intensity; remove unrequested push-ins/dramatic endings |
| More emotion | Specific physical performance detail |
| Less dialogue | Cut lines, often roughly half, retaining intent |
| Not a comedy | Remove jokes and deadpan punchlines |
| Format it nicely | Restore master template and clean shot structure |
| Why is X happening? | Fix that spatial/action/logic instruction |
| I already fixed X | Preserve X; change only the remaining problem |

For duplication, add a specific identity/count constraint. For wardrobe/prop drift, state the exact consistent item and reference. For wrong object entry, direct camera framing and entry side/height. For darkness, restore visible detail. Do not treat every defect as a reason for a full rewrite.

## Pre-delivery check

- FORMAT has duration, shot count and concept; template sections appear in order, STYLE before LOGIC RULE and shots.
- Final prompt is plain text, with `---`, consistent headers and blank lines; no Markdown formatting or slash separator between shot metadata and action.
- Whole-second ranges cover the total duration without gaps/overlaps. Shot count matches; oner phases are not extra cuts.
- Each shot has framing, lens, movement and plausible action/dialogue time.
- Every tag resolves to an actual attached asset; mapping is explicit and updated. Unreferenced characters have no invented tags.
- Subject details and explicit wardrobe match references; environment has sensory detail, MOOD an arc, COLOR LOGIC a palette/accent and STYLE technical choices.
- MUSIC describes evolution, no music or actual tagged audio and its role.
- Attached audio words/lyrics are not transcribed. Only new generated lines are quoted inline and time-budgeted.
- Continuity rules and any negatives address actual risks. POV includes device invisibility, matching optics and microphone sound.
- Exact requested on-screen text is quoted; no unrequested end card or forced dramatic ending.
- Ending lands cleanly, reference target is held when needed, and generated voice finishes before the video ends.

For graphs, wiring, settings, upload, cost, dispatch and output inspection, use wundernode-pipelines.
