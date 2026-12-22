---
title: Electrophysiological Reference Atlas (ElectRA)
description: A brain-wide reference of electrophysiological signatures.
weight: 7
status: ongoing
project_type: platform
leads: [IBL]
modality: [neuropixels]
image: { src: img/projects/ephys-atlas.png }
# How to cite: its papers, by DOI (data/papers.json)
papers:
  - 10.64898/2026.12.12.773144
---

## Can a recording tell you where in the brain it was made? {label="What we asked"}

![Coronal, sagittal and horizontal views of the mouse brain in three rows: brain regions in color, a colored map of electrical features over the region outlines, and a gray-scale map](img/projects/ephys-atlas.png)

The Electrophysiological Reference Atlas (ElectRA) maps the electrical signatures of the mouse brain: measurements of recorded signals and of individual neurons that vary from one brain region to the next. It is built from the IBL's large, standardized Neuropixels datasets, together with anatomical reference data and predictive models. By characterizing spike shapes, spike trains and local field potentials, and how they relate across brain areas, it aims to match neural signals to their anatomical location and to genetically defined cell types. The atlas supports analyses both after and during recordings: for example, helping guide a probe to its target, and adapting algorithms such as spike sorting to the signals of each region.

## An atlas in your browser {label="How to explore it"}

The [ElectRA web viewer](/resources/tools/electra) lets you explore the atlas without writing code. Compare electrical features across brain regions and view them alongside predicted maps and anatomical references, such as brain-region maps, gene expression and cell-type densities, which show how the electrical differences relate to the organization of the mouse brain.

## Data, models and tools for your own recordings {label="How to use it"}

- **Access the data.** Download measurements from recording sites along the probe (channels) and from individual spike-sorted neurons, or load model-predicted maps that cover the whole brain.
- **Analyze your own recordings.** Use [ibleatools](/resources/tools/ibleatools) to extract electrophysiological features from Neuropixels recordings and apply the published models: predict which brain regions your probe passes through, or the electrical properties expected at a location.
- **Align your probe.** The [IBL Alignment GUI](/resources/tools/ibl-alignment-gui) places recording sites in the brain atlas by comparing electrical features with anatomical evidence, and the atlas's predictions help you check the region boundaries along your probe.
