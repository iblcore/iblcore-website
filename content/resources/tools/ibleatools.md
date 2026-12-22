---
title: ibleatools
description: "A Python package that computes electrophysiology features from Neuropixels recordings and predicts which brain region each channel recorded from."
weight: 19
tool_category: [electrophysiology, analysis]
tool_status: in-development
project: /research/projects/ephys-atlas
works_with: SpikeGLX, NWB (including DANDI) and SpikeInterface recordings
docs: https://int-brain-lab.github.io/ibleatools/
code: https://github.com/int-brain-lab/ibleatools
tutorial: https://int-brain-lab.github.io/ibleatools/tutorials/first-predictions.html
---

## Brain regions from electrophysiology {label="What it is"}

ibleatools is a Python package from the IBL's Electrophysiological Reference Atlas (ElectRA) project. It computes electrophysiology features from Neuropixels recordings and uses models trained on IBL data to predict which brain region each channel recorded from. The [IBL Alignment GUI](/resources/tools/ibl-alignment-gui) uses it to predict the location of recording electrodes when aligning electrophysiology to histology.

## Features and brain regions for your own recordings {label="What you can do"}

- **Compute features from your own recordings.** Get electrophysiology features from SpikeGLX, NWB (including DANDI) or SpikeInterface recordings.
- **Predict brain regions.** Run a published model to predict the brain region of each channel, from its own features or from a whole probe's.
- **Predict what a position should look like.** Use a spatial encoder to predict the features, unit types and cell-type mix expected at a given position in the brain.
- **Plot features along the probe.** See how each feature changes with depth.
