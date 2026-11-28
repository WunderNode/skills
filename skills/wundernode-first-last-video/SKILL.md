---
name: wundernode-first-last-video
description: Generate a new shot between a supplied first frame and last frame on Wundernode. Use for join these two images, start here and end here, before-and-after reveals, product rotations, visual transformations and matches between scenes.
---

# Connect two frames with a generated shot

Use the Wundernode MCP when the user wants a generated clip and has left tool choice open. Use Wundernode Pipelines for builds, spend and result reporting.

1. Identify the exact opening and destination images and their roles. Compare framing, aspect ratio, identity, orientation and perspective. Use compatible crops when the user authorizes changes to the frames. Large mismatches benefit from a deliberate camera move, a motivated occlusion, or an intermediate shot. If exact endpoint pixels are a delivery requirement, inspect the output and plan a conventional finishing step if needed.
2. Choose one visual path. **Before/after:** keep the camera and persistent objects locked while the named change occurs. **Product reveal:** travel from detail to hero framing with a clear direction and product geometry held. **Stylized transition:** specify the visual mechanism and when it occurs. Keep the destination stable for a short final beat.
3. In the live catalog select **Image to Video** with a model flavor that accepts the opening image and last-frame input. Seedance 2.5, Veo 3.1 and Kling 3.0 are candidates when both ports are supported. In the verified Wundernode catalog, Seedance 2.5 **Reference-to-Video** does not accept dedicated endpoints and Gemini Omni **Image to Video** lists the last frame as unsupported. Use the actual input names and port indices returned for the chosen node.
4. Connect both frames in order, write the motion in between, set supported duration and format, and attach a video display. Inspect an approved preview at the opening, middle and end. Check the destination hold, framing and continuity. Keep both anchors and report the editable project and selected output.

Example: “Start with the empty tabletop from the first frame. The camera stays fixed as a hand slides the boxed product into the exact landing position shown in the last frame. The hand withdraws. Hold the final composition with the package upright and fully visible.”
