---
title: ibl-neuropixel
description: "A Python toolbox for reading and processing raw Neuropixels recordings."
weight: 9
tool_category: [electrophysiology, analysis]
tool_status: stable
works_with: Neuropixels 1.0 and 2.0 recordings, SpikeGLX files
code: https://github.com/int-brain-lab/ibl-neuropixel
papers:
- 10.6084/m9.figshare.19705522
---


## A signal processing library for Neuropixels data {label="What it is"}

ibl-neuropixel is a Python package developed and maintained by the IBL Core team. It provides tools for handling raw data from Neuropixels 1.0 and 2.0 probes, from reading SpikeGLX files to the signal processing steps that come before spike sorting. You use it from your own Python scripts and pipelines, working either on short snippets loaded as NumPy arrays or on whole recording files.

## Read, clean and characterize recordings {label="What you can do"}

- **Read and compress SpikeGLX files.** Load any section of a recording with its metadata and probe geometry, and compress the raw files losslessly.
- **Remove noise from raw data.** Destripe the AP and LFP bands to remove artifacts shared across channels before spike sorting.
- **Detect bad channels and saturation.** Find faulty channels and saturated periods, and interpolate the bad channels from their neighbors.
- **Process the LFP.** Resample and denoise the LFP band, and estimate the current source density along the probe.
- **Extract and measure spike waveforms.** Pull out the waveforms of sorted units and compute features such as spike width, amplitude and spatial spread.
