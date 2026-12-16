---
title: iblsorter
description: "A Python tool for spike sorting Neuropixels recordings."
weight: 2
tool_category: [electrophysiology, analysis]
tool_status: stable
works_with: Neuropixels recordings
code: https://github.com/int-brain-lab/ibl-sorter
papers:
- 10.6084/m9.figshare.19705522
---


## The IBL spike sorting pipeline {label="What it is"}

iblsorter is an open-source Python package developed and maintained by the IBL Core team. It takes a raw Neuropixels recording and identifies the spikes fired by individual neurons, a process known as spike sorting. It combines the IBL's own preprocessing with a clustering method based on Kilosort 2.5, originally written in MATLAB by Marius Pachitariu. You run it from the command line or from Python, on a computer with an NVIDIA graphics card.

## Go from raw recordings to sorted units {label="What you can do"}

- **Sort a recording with one command.** Run the whole pipeline on a raw data file, from cleaning the signal to saving the sorted units.
- **Clean the data before sorting.** Remove noise shared across channels and detect bad channels automatically.
- **Correct for probe movement.** Estimate how the brain moved relative to the probe during the recording and account for it when sorting.
- **Adjust the settings for your data.** Change the default parameters by placing a settings file next to the recording.
- **Use the results in other IBL tools.** Save the output in the standard IBL format, ready to load with [ONE](/resources/tools/one) or open in the [alignment GUI](/resources/tools/ibl-alignment-gui).
