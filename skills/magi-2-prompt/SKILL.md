---
name: magi-2-prompt
description: Write or revise MAGI 2 video prompts for WunderNode, including timed cuts, tracking shots, spatial reveals, first/last frames and reference-driven scenes.
---

# Direct a shot with MAGI 2

Return a paste-ready prompt and the matching node settings. Match the amount of direction to the brief. A single action can fit in a sentence. Use a timeline when a reveal, camera move, sound or edit has to land on cue.

## Choose the input that carries the brief

- **Text to video.** Establish the subject, starting composition and location in words. For a text-only test, translate what you see in the reference into camera directions and leave media inputs empty.
- **Image to video.** The Start Image sets the first frame. Describe what begins moving, how the camera responds, and where the motion settles. If an End Image is supplied, give the subject enough time and a plausible path to reach that composition.
- **Reference to video.** Identify each attached asset by its role using the node's labels, such as “Image 1 supplies the coat and face” or “Video 1 supplies the camera path.” Number each media type separately in input order. Describe the new shot, including any pose or action that should change.

Set duration and aspect ratio on the node. For a silent deliverable, turn Generate Audio off. If sound matters, describe its source and cue it against a visible action. Check the current flavor for available settings.

## Write the direction

Open on something the viewer can already see. For a moving shot, describe subject and camera separately. Choose a fixed landmark that shows how fast each travels. For a reveal, give the hidden subject a position before it appears, identify what blocks the lens, and say which movement clears the obstruction.

For a sequence, give each shot a time range within the selected duration. Mark each intended cut and describe the first composition after it. Pair a critical cut time with a visible event. Carry exact prop ownership, side of a boundary and direction of travel across cuts when they affect the story.

**Example prompt · 10 seconds · 16:9 · audio off**

> 0–7 seconds. Low wide view down a station platform. A porter pushes a yellow luggage cart away from us. The camera rolls forward more slowly. The cart grows smaller while a tiled pillar slides past the left edge of frame. A passenger waits on the far side of the pillar. Her red umbrella first comes into view as the camera clears the tiles. Hold until the cart stops beside her.
>
> 7–10 seconds. Hard cut as the cart stops. Tight side view of the passenger’s hand closing around the suitcase handle. The porter lets go once her grip is firm. End as the case lifts clear of the cart.

## Revise against the footage

Identify the first visible deviation. If the subject recedes but the camera looks parked, name a close landmark the lens must pass. If a reveal happens early, specify who can see what before and after the obstruction. If a reaction shot comes out too wide, define its frame edges, such as “forehead to chin, hands below frame.” When a cut lands early, compare its actual time with the requested time and try an end condition for the preceding shot. Treat that change as a hypothesis until a new take confirms it.

For the provider's worked examples, see [Sand.ai’s MAGI 2 prompt guide](https://sand.ai/resource/magi-2-prompt-guide/).
