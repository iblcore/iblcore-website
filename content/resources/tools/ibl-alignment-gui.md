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

The IBL alignment GUI uses anatomical landmarks and electrophysiological features to improve the localization of electrodes in the brain. It aligns the electrophysiology recorded along a Neuropixels probe with the brain regions along its histology track, to locate each recording channel in the brain.

The traced probe track gives the path of the probe through the brain, but not exactly where along that path each channel sits. Features in the electrophysiology, such as a band of high LFP power or a gap in firing where the probe crosses white matter, mark the boundaries between brain regions. You match these features to the same boundaries along the track, and the GUI shifts and stretches the channel positions to fit, giving the 3D position and brain region of every channel.
