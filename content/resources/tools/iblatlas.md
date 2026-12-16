---
title: iblatlas
description: "A Python toolbox for working with mouse brain atlases."
weight: 11
tool_category: [analysis, visualisation]
tool_status: stable
works_with: The Allen Mouse Brain Common Coordinate Framework
docs: https://int-brain-lab.github.io/iblatlas/
code: https://github.com/int-brain-lab/iblatlas
tutorial: https://int-brain-lab.github.io/iblatlas/tutorials/from-coordinates-to-a-brain-figure.html
---


## Brain anatomy for electrophysiology experiments {label="What it is"}

iblatlas is an open-source Python package developed and maintained by the IBL Core team. It provides the mouse brain as a 3D volume, along with the hierarchy of brain regions, so you can relate positions in the brain to anatomy. It is mainly based on the Allen Common Coordinate Framework (CCF), and other atlases can also be used. You use it from your own Python scripts and notebooks, with ready-made functions for plotting results on brain slices and flatmaps.

## Locate, map and plot data in the brain {label="What you can do"}

- **Find the brain region at any location.** Look up the region for a set of 3D coordinates, such as the channels of a probe.
- **Convert between coordinate systems.** Move between Allen CCF coordinates and positions relative to bregma.
- **Group regions at different levels of detail.** Switch between the full Allen regions and coarser groupings, such as the IBL's Beryl and Cosmos mappings.
- **Plot data on the brain.** Show values by region, or individual points, on brain slices, and display region values on flatmaps such as the Swanson map.
- **Compare with other brain-wide datasets.** Load gene expression, cell type, lipid and connectivity data to set alongside your own results.
