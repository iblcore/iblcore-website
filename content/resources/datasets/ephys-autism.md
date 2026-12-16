---
title: Autism
description: Neuropixels recordings and complete training histories from three genetic mouse models of autism and wild-type controls, all performing the standardized IBL decision-making task.
weight: 6
image:
  src: img/datasets/ephys-autism.png
stats:
  - { value: "364", label: Probe insertions }
  - { value: "62", label: Subjects }
  - { value: "4", label: Genotypes }
  - { value: "129,313", label: Units }
project: /research/projects/autism
modality:
- neuropixels
- behavior
- video
task: ibl
access:
  one: https://docs.internationalbrainlab.org/notebooks_external/2025_data_release_autism_noel.html
contents:
- spike-sorted-activity
- raw-electrophysiology
- channel-locations
- trial-events
- wheel
- training-history
- raw-video
- pose-estimation-deeplabcut
- precomputed-measures
papers:
- 10.1038/s41593-025-01965-8
citations:
- ephys-autism-data-release
citation_note: "Cite the data release itself as well when you reach the data through ONE."
# Related: pages worth reading next (site paths), at most 4
tools: [/resources/tools/iblsorter]
related: [/resources/datasets/brainwide-map]
---

## Shared changes across autism models {label="Why it was collected"}

The [Autism project](/research/projects/autism) asked whether mice carrying different autism-linked mutations share a common difference in how they update their expectations, and in the brain activity behind it. This dataset is its full release: 364 Neuropixels insertions in 62 mice, from wild-type controls and three autism models, with every mouse's complete training history.

## Three autism models and wild-type controls {label="How it was recorded"}

Spiking activity was recorded with Neuropixels probes in wild-type mice and three autism models: Fmr1 (B6.129P2-Fmr1tm1Cgr/J; JAX 003025), Cntnap2 (B6.129(Cg)-Cntnap2tm2Pele/J; JAX 028635) and Shank3B (B6.129-Shank3tm2Gfng/J; JAX 017688). Before recording, every mouse completed 15 sessions of the full task, with no performance requirement, unlike the broader IBL dataset. Each mouse was recorded on up to four consecutive days, usually with two probes at once, for at most eight insertions through four craniotomies.
