---
title: lfpack
description: "Compresses Neuropixels LFP recordings to about 1.5% of their size, in files that can be read back a piece at a time."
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

lfpack is a lossy codec for the local field potential (LFP) of Neuropixels recordings. Each recording is cleaned, decimated to 250 Hz and denoised, then stored in an HDF5 file of about 1.5% of the decimated data: roughly 20 MB per hour of a 384-channel Neuropixels 1.0 probe. Any part of a recording can be read back without decompressing the rest, through a drop-in replacement for the `spikeglx.Reader` used across IBL code, and the viewephys viewer opens lfpack files directly.

The IBL used it to release the LFP of the Brain-wide Map: 699 recordings in three tiers of quality, of 7.7, 14.9 and 31.9 GB.
