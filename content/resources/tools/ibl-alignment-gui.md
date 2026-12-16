---
title: IBL alignment GUI
description: A graphical tool for aligning Neuropixels probe tracks with electrophysiology and histology.
weight: 3
tool_category: [electrophysiology, visualisation]
tool_status: stable
docs: https://int-brain-lab.github.io/ibl-alignment-gui/
code: https://github.com/int-brain-lab/ibl-alignment-gui/tree/main
papers:
- 10.1523/eneuro.0241-21.2021
---

## Recording sites placed in the brain {label="What it does"}

The IBL alignment GUI locates each channel of a Neuropixels probe in the brain, from anatomical landmarks and electrophysiological features:

- **The probe track.** The traced histology track gives the probe's path through the brain, but not exactly where along it each channel sits.
- **Landmarks in the recording.** Features such as a band of high LFP power, or a gap in firing where the probe crosses white matter, mark the boundaries between brain regions.
- **Alignment.** You match these features to the same boundaries along the track, and the GUI shifts and stretches the channel positions to fit.
- **The result.** The 3D position and brain region of every channel.
