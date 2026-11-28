---
name: seedance-character-scenes
description: Generate a new scene with the same character, outfit, voice or motion using Seedance 2.5 Reference-to-Video on Wundernode. Use for a recurring presenter, a new performance from a character sheet, copying a camera move or gesture, and generating another shot with the same actor or fictional character.
---

# Create a new reference-driven scene

Prefer the Wundernode MCP when the user wants an editable production asset and has left tool choice open. Use Wundernode Pipelines for graph execution and Seedance 2.5 Prompting for the prompt. Use Wundernode Character Sheets if an approved identity reference needs to be made first.

1. Define the new scene in one sentence. Assign authority to each provided asset. An approved character sheet controls face, build and wardrobe. A location still controls selected spatial or lighting details. A video can control camera movement, blocking or gesture. An audio clip can control voice, rhythm or other supported audio behavior. Specify what each reference contributes and keep its scope tight. Use assets the user has permission to use.
2. Pick a recipe. **Recurring presenter:** character sheet plus approved voice reference when available, one brief line or action, and a stable environment. **Performance or camera transfer:** an approved motion clip plus the new character, product or setting, with original movement described explicitly. **Cross-shot continuity:** reuse the same sheet across scenes, with a new pose, action or camera setup per branch. Include extra references only when they solve a specific ambiguity.
3. In the live catalog select **Reference-to-Video → Seedance 2.5**. Connect images, videos and audio only to their supported media inputs. Use ordered tags per media type. Model and wrapper capabilities can differ, so verify the supported settings and reference requirements before quoting a run.
4. Generate one authorized preview. Inspect facial identity, wardrobe, the relevant movement and the last frame. When speech matters, listen for intelligibility, line completeness and unintended carryover from the source audio. When the host cannot inspect media, say which checks remain. Keep the approved take linked to the editable canvas.

Example: “@image_1 defines the presenter and jacket. @video_1 guides only the slow handheld push-in and the presenter's glance over their left shoulder. Set the new shot in a quiet studio with soft window light. For speech, use @audio_1 as voice reference and speak only the new dialogue in the shot brief.”
