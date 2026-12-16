---
title: mtscomp
description: Lossless compression for multichannel time series, such as Neuropixels recordings.
weight: 6
tool_category: [compression, electrophysiology]
tool_status: stable
works_with: Neuropixels recordings
code: https://github.com/int-brain-lab/mtscomp
papers: []
---

## Lossless compression for Neuropixels recordings {label="What it does"}

mtscomp is a lossless compression library for time-dependent, high-frequency, high-dimensional signals, developed within the IBL for all its large-scale Neuropixels recordings:

- **Built for Neuropixels.** Recordings typically sampled at 30 kHz, at 10-bit depth, across several hundred channels.
- **Fast.** Compression is faster than real time and uses several CPU cores.
- **Read without decompressing.** Decompression works on the fly, with random read access, so you can read part of a recording without decompressing all of it.
