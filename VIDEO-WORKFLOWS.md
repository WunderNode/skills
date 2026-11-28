# Wundernode video workflows

Release 1.1.0 · researched and catalog-checked 27 November 2026

These are the prompts to demonstrate during or after the workshop. For a first preview, provide a source you have permission to use and ask the agent to prepare the graph before rendering.

| What people ask for | Wundernode workflow | What to compare in the demo |
| --- | --- | --- |
| “Make a vertical product clip from these photos.” | Seedance 2.5 Reference-to-Video. Hero B-roll, one real-use action, or a new opening hook. | Product silhouette, colorway and label visibility across the shot. |
| “Put the same presenter in a new scene.” | Seedance 2.5 Reference-to-Video. Reuse an approved identity sheet and add a voice, gesture or camera reference as needed. | Face, wardrobe, delivery and camera movement. |
| “Make our version of this ad.” | Seedance 2.5 Reference-to-Video. Use the old ad as a motion or structural reference and the new product photos for identity. | Whether the new hook and product proof read clearly. |
| “Start on this picture and end on that one.” | Image to Video with a first-and-last-frame capable flavor. Try a product reveal, before/after or motivated transition. | Opening composition, credible trajectory and ending hold. |
| “Keep this clip and change the background or product.” | Video Editor. Kling O3 for a visually guided replacement or audio retention setting. Gemini Omni for a text-directed change to the clip. | Subject edges, lighting, performance, alignment and audio. |

For marketing, start with the **product photo to B-roll** demo. It has a low input hurdle and an output that makes sense immediately. Then demonstrate two requests using the same source clip. “Make our version” creates a new take and “keep the performance but replace the background” edits existing footage. This teaches why Wundernode offers both paths.

## Research and capability notes

- ByteDance describes separate identity, action, camera, visual and audio uses for Seedance references. The three Seedance skills turn those controls into jobs users already ask for. Use the live Wundernode catalog because vendor-published limits may differ from the node's configuration. [ByteDance Seedance 2.5](https://seed.bytedance.com/en/blog/one-take-creation-flexible-referencing-introducing-seedance-2-5) · [BytePlus prompt guide](https://docs.byteplus.com/en/docs/modelark/seedance-2-5-prompt-guide?redirect=1)
- First-and-last-frame generation is distinct from general reference guidance. In the Wundernode catalog, Seedance 2.5 supports the endpoints on Image to Video. Veo 3.1 and Kling 3.0 are additional candidates on that node. [Veo endpoint documentation](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/video/generate-videos-from-first-and-last-frames)
- Kling shows background replacement from existing footage. Google recommends asking Gemini Omni for a specific change to an existing clip. On the Wundernode Video Editor, the Kling O3 flavors expose visual refs and an audio retention setting. Gemini Omni exposes source video and text for this mode. [Kling background edits](https://kling.ai/feature/video-background-remover) · [Gemini Omni prompt guide](https://deepmind.google/models/gemini-omni/prompt-guide/)

The Wundernode node and port mappings were checked against the live MCP catalog. No preview generations were dispatched for this release.
