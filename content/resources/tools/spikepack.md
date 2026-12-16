---
title: spikepack
description: "A Python tool for compressing spike times from sorted recordings."
weight: 10
tool_category: [compression, electrophysiology]
tool_status: in-development
works_with: Sorted spike times, or any sorted event times
docs: https://int-brain-lab.github.io/spikepack/
code: https://github.com/int-brain-lab/spikepack
tutorial: https://int-brain-lab.github.io/spikepack/tutorials/first-compression.html
related: [/resources/datasets/brainwide-map]
---


## Compact storage for spike trains {label="What it is"}

spikepack is an open-source Python package developed and maintained by the IBL Core team. It compresses the spike times produced by spike sorting, along with a label for each spike, such as the unit it belongs to. Spike times are rounded to a resolution you choose, 100 microseconds by default, and stored as the small differences between one spike and the next. The order of the spikes is always kept, and at the default setting each time is within 50 microseconds of the original. It was first developed to store the spikes in the IBL Brain-wide Map dataset used by the [IBL AI Agent](/resources/tools/ibl-ai-agent).

## Compress, store and load spike data {label="What you can do"}

- **Shrink spike time files.** Make spike times around 7 to 10 times smaller than in their standard uncompressed format.
- **Choose the timing precision.** Set the resolution to balance file size against accuracy for your analysis.
- **Keep spikes and labels together.** Save the unit or cluster of each spike alongside its time.
- **Load data back into NumPy.** Read the spike times and labels back as arrays with one command.
- **Choose a storage format.** Save to a simple folder of compressed files, or to Zarr for use with other tools.
