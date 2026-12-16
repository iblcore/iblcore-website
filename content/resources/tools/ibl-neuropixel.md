---
title: ibl-neuropixel
description: "A Python library for reading, cleaning and preparing raw Neuropixels 1.0 and 2.0 recordings for spike sorting and analysis."
weight: 9
tool_category: [electrophysiology, analysis]
tool_status: stable
works_with: Neuropixels 1.0 and 2.0 recordings, SpikeGLX files
code: https://github.com/int-brain-lab/ibl-neuropixel
papers:
- 10.6084/m9.figshare.19705522
---

## Raw Neuropixels data, ready to analyze {label="What it does"}

ibl-neuropixel holds the tools the IBL uses to handle raw Neuropixels recordings, from the files SpikeGLX writes to clean signals ready for spike sorting:

- **Reading recordings.** Loads any stretch of a SpikeGLX recording as an array, from compressed or uncompressed files, with the probe's channel map and the position of every channel.
- **Compression.** Compresses binary files losslessly with [mtscomp](/resources/tools/mtscomp), and reads them back directly.
- **Preprocessing.** Cleans and filters the raw signal: high-pass and band-pass filters, common average referencing and destriping, which removes the noise shared across channels.
- **Bad channels.** Detects dead and noisy channels and those outside the brain, and replaces them with values interpolated from their neighbors.
- **Saturation.** Finds the moments when the amplifiers saturated, so they can be muted.
- **Neuropixels 2.0.** Extracts the LFP from Neuropixels 2.0 recordings, which record a single wide band, and splits four-shank recordings into one file per shank.
- **LFP.** Resamples and denoises the LFP, and computes the current source density.
- **Synchronization.** Extracts the sync pulses that align a recording with the behavior and other devices.
- **Waveforms.** Extracts spike waveforms from the raw data and measures their shape.
- **Quality control.** Computes per-channel features of the raw data, such as noise levels before and after cleaning.

The methods it implements are described in the IBL's white paper on its spike sorting pipeline.
