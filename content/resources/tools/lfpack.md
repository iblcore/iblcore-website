---
title: lfpack
description: "A Python tool for compressing and sharing Neuropixels LFP recordings."
weight: 8
tool_category: [compression, electrophysiology]
tool_status: stable
works_with: Neuropixels LFP recordings
docs: https://int-brain-lab.github.io/lfpack/
code: https://github.com/int-brain-lab/lfpack
tutorial: https://int-brain-lab.github.io/lfpack/tutorials/first-compression.html
related: [/resources/datasets/brainwide-map]
---


## Compact storage for local field potentials {label="What it is"}

lfpack is an open-source Python package developed and maintained by the IBL Core team. It cleans and denoises the local field potential (LFP) from a Neuropixels recording, reduces its sampling rate to 250 Hz, and stores the result in a single, much smaller HDF5 file. The compression is lossy, meaning it keeps a close approximation of the signal rather than an exact copy. You can then load any part of the recording directly from the compressed file in Python.

## Compress, read and explore LFP data {label="What you can do"}

- **Shrink LFP recordings.** Store an hour of data from a 384-channel Neuropixels 1.0 probe in around 20 MB.
- **Clean the data as you compress it.** Remove noise from the LFP with the IBL's recommended processing settings, which are applied by default.
- **Load any part of a recording.** Read just the section you need as a NumPy array, in the same way as a SpikeGLX file.
- **View recordings in viewephys.** Open compressed files directly in the viewer, with traces colored by brain region.
- **Explore the Brain-wide Map LFP dataset.** Access 699 IBL recordings in compressed form, either online or as a download.
