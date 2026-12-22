---
title: IBL Alignment GUI
description: "An interactive tool for aligning neural probe recordings to histology."
weight: 3
tool_category: [electrophysiology, histology, visualisation]
tool_status: stable
project: /research/projects/ephys-atlas
docs: https://int-brain-lab.github.io/ibl-alignment-gui/
code: https://github.com/int-brain-lab/ibl-alignment-gui/tree/main
papers:
- 10.1523/eneuro.0241-21.2021
---



## A tool for aligning electrophysiology recordings to brain histology {label="What it is"}

The IBL Alignment GUI is a PyQt-based desktop GUI developed and maintained by the IBL Core. It displays the electrophysiology features recorded along a neural probe next to the brain regions its traced histology track passes through. You match landmarks between the two by placing reference lines, and the GUI shifts and scales the track to fit, giving a brain location for each channel.

## Explore, align and locate recordings {label="What you can do"}

- **Align a probe to histology.** Match electrophysiology landmarks to brain region boundaries to find where each channel was recorded.
- **Explore a recording along the probe.** View spiking activity, RMS, power spectra and individual clusters by depth, and filter to show only good units.
- **Use data from your own pipeline.** Convert SpikeGLX and Kilosort output, or load a SpikeInterface SortingAnalyzer directly.
- **Work with multi-shank probes.** Load and align several shanks in one session, whether they were sorted together or separately.
- **Predict brain regions from electrophysiology.** Run channel prediction models to help guide your alignment.
