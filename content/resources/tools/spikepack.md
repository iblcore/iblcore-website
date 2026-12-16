---
title: spikepack
description: "Compact storage for spike times, about 7 to 10 times smaller than plain arrays, with each spike's time kept to within 50 µs."
weight: 10
tool_category: [compression, electrophysiology]
tool_status: in-development
works_with: Sorted spike times, or any sorted event times
docs: https://int-brain-lab.github.io/spikepack/
code: https://github.com/int-brain-lab/spikepack
tutorial: https://int-brain-lab.github.io/spikepack/tutorials/first-compression.html
related: [/resources/datasets/brainwide-map]
---

## Millions of spike times in a few megabytes {label="What it does"}

spikepack compresses sorted spike times, or any sorted event times, with the unit each spike belongs to:

- **Compression.** Stores spike times 7 to 10 times smaller than plain 64-bit times in seconds, by rounding each to a set resolution and storing only the gaps between successive spikes.
- **Precision you choose.** At the default resolution of 100 µs, no spike moves by more than 50 µs, and the order of spikes is kept exactly.
- **Two formats.** A simple folder of files with no extra dependencies, or a standard Zarr group, for use with other tools and reading in chunks.
- **Used for the Brain-wide Map.** It is the format of the compressed Brain-wide Map spikes used by [IBL AI Agent](/resources/tools/ibl-ai-agent), from which it was extracted.
