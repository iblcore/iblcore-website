---
title: lfpack
description: "Lossy compression for Neuropixels LFP recordings, to about 1.5% of their size, in files that can be read back a piece at a time."
weight: 8
tool_category: [compression, electrophysiology]
tool_status: stable
works_with: Neuropixels LFP recordings
docs: https://int-brain-lab.github.io/lfpack/
code: https://github.com/int-brain-lab/lfpack
tutorial: https://int-brain-lab.github.io/lfpack/tutorials/first-compression.html
related: [/resources/datasets/brainwide-map]
---

## Hours of LFP in a few megabytes {label="What it does"}

lfpack compresses the local field potential (LFP) of Neuropixels recordings, keeping what analyses need while making the files far smaller:

- **Compression.** Cleans, downsamples to 250 Hz and denoises each recording, then stores it in about 1.5% of the space: roughly 20 MB per hour of a 384-channel Neuropixels 1.0 probe.
- **Reading back.** Any stretch of a recording can be read without decompressing the rest, in the same way as raw SpikeGLX files in IBL code.
- **Viewing.** The viewephys viewer opens lfpack files directly.
- **The Brain-wide Map LFP.** The IBL used it to release the LFP of the Brain-wide Map: 699 recordings, in three levels of quality of 7.7, 14.9 and 31.9 GB.
