---
title: mtscomp
description: "Lossless compression for multichannel time series, such as Neuropixels recordings, in pure Python."
weight: 7
tool_category: [compression, electrophysiology]
works_with: Neuropixels recordings
docs: ""
code: https://github.com/int-brain-lab/mtscomp
papers: []
---

## Smaller recordings, byte for byte the same {label="What it does"}

mtscomp implements a simple lossless compression scheme adapted to time-dependent, high-frequency, high-dimensional signals. It is developed within the International Brain Laboratory as the compression library for all large-scale electrophysiological recordings based on Neuropixels, typically recorded at 30 kHz and 10-bit depth across several hundred channels.

Compression is faster than real time and uses several CPU cores, and decompression works on the fly, with random read access, so you can read part of a recording without decompressing all of it.
