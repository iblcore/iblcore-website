---
title: Brain-wide Map
description: Recordings across 241 brain areas show that decisions are distributed throughout the mouse brain.
weight: 1
status: completed
project_type: platform
leads: [IBL]
modality: [neuropixels, behavior, video]
# How to cite: its papers, by DOI (data/papers.json), then any other
# citations, by id in data/citations.yaml
papers:
  - 10.1038/s41586-025-09235-0
  - 10.1038/s41586-025-09226-1
# Related: pages worth reading next (site paths), at most 4
tools: [/resources/tools/iblsorter, /resources/tools/brainsaw]
related: [/research/projects/ibl-brainwidebench, /research/projects/reproducible-ephys]
---

## How does the whole brain take part in one decision? {label="What we asked"}

Decisions draw on sensory input, prior expectations and motor planning, which are handled by regions spread across the brain. Most studies record from one or a few of these regions, in different tasks, so their results are hard to combine. The project asked how regions across the whole brain work together to turn these signals into a decision.

## One task, recorded across the whole brain {label="What we did"}

The IBL coordinated a large-scale, standardized effort across 12 laboratories, recording from 139 mice performing the IBL task. Neuropixels probes were targeted on a grid of insertions, spaced 500 µm apart, across one hemisphere, and every site was recorded in at least two labs. In all, 699 insertions captured neural activity across 241 brain areas spanning the forebrain, midbrain, hindbrain and cerebellum.

## Decisions are distributed across the brain {label="What we found"}

- **Activity throughout the brain.** Representations of stimuli, movement and reward were broad and overlapping across the whole brain.
- **Expectations in specific regions.** Prior expectations were encoded more selectively, in specific regions.
- **Open to everyone.** The data are openly available, with standardized preprocessing pipelines and metadata, so that researchers can explore how computations are distributed across the brain.
