---
title: mtscomp
description: "A Python tool for lossless compression of electrophysiology recordings."
weight: 6
tool_category: [compression, electrophysiology]
tool_status: stable
works_with: Neuropixels recordings
code: https://github.com/int-brain-lab/mtscomp
papers: []
---


## Lossless compression for multichannel recordings {label="What it is"}

mtscomp is an open-source Python package developed and maintained by the IBL Core team. It compresses raw recordings with many channels and high sampling rates, such as those from Neuropixels probes, so that the original data can be recovered exactly. It splits a recording into short chunks of time and compresses each one separately, so you can read any part of the file without decompressing the rest. You can use it from the command line or from your own Python code.

## Compress, check and read recordings {label="What you can do"}

- **Shrink raw data files.** Reduce Neuropixels recordings to around a third of their original size.
- **Keep an exact copy of the data.** Each compressed file is checked against the original by default, to confirm that every byte matches.
- **Read data without decompressing the whole file.** Slice a compressed file like a NumPy array, and only the parts you need are loaded.
- **Compress faster than you record.** Use multiple CPU cores to compress a recording in less time than it took to acquire.
- **Restore the original file.** Convert a compressed recording back to a raw binary file for tools that need one.
