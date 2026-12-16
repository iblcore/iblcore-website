---
title: iblatlas
description: "A Python library for the Allen mouse brain atlas: find the brain region of any coordinate, and show results per region on slices and flat maps."
weight: 11
tool_category: [analysis, visualisation]
tool_status: stable
works_with: The Allen Mouse Brain Common Coordinate Framework
docs: https://int-brain-lab.github.io/iblatlas/
code: https://github.com/int-brain-lab/iblatlas
tutorial: https://int-brain-lab.github.io/iblatlas/tutorials/from-coordinates-to-a-brain-figure.html
---

## Every point and result placed in the brain {label="What it does"}

iblatlas is the IBL's Python package for working with the Allen mouse brain atlas:

- **Points to regions.** Gives the brain region of any coordinate, such as a cell, a probe channel or an injection site, and converts coordinates from the Allen atlas or from registration tools.
- **Region names and groups.** Converts between acronyms, Allen ids and names, navigates the hierarchy of brain regions, and groups regions into coarser sets such as Beryl and Cosmos.
- **Brain figures.** Draws values per region, per cell or per voxel on slices, the cortical flat map or the Swanson flat map, with different values in each hemisphere if needed.
- **What is known about a region.** Gene expression, cell types, lipids and connectivity are registered to the same space, so results per region can be compared with them directly.
- **Probe insertions.** Describes a probe's path, lists the regions it crosses and shows the slice along it.
- **A desktop viewer.** The IBL Atlas GUI scrolls through slices, searches the region tree and shows which region is under the cursor.

It needs only standard scientific Python libraries. The atlas and the data it brings together come from other groups: its documentation lists what to cite for each.
