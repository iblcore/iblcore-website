---
title: Ephys Autism
description: Neuropixels recordings and complete training histories from 3 genetic mouse models of autism and wild-type controls, all performing one standardized decision-making task.
weight: 6
image:
  src: img/datasets/ephys-autism.png
stats:
  - { value: "364", label: Probe insertions }
  - { value: "62", label: Subjects }
  - { value: "4", label: Genotypes }
  - { value: "129,313", label: Units }
project: /research/projects/autism
release_date: 2025-12-01   # PLACEHOLDER: made up, to replace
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
tools: [/resources/tools/spike-sorting]
---

## Shared changes across autism models {label="The project"}

Many different genes are linked to autism. Do they lead to shared changes in how the brain processes information, or does each work differently? To study this, the Angelaki lab trained 3 genetic mouse models of autism and wild-type controls on the standardized IBL task, recording their behavior throughout learning and their neural activity with Neuropixels.

## Three autism models and wild-type controls {label="The experiment"}

Spiking activity was recorded with Neuropixels probes in wild-type mice and 3 autism models: Fmr1 (B6.129P2-Fmr1tm1Cgr/J; JAX 003025), Cntnap2 (B6.129(Cg)-Cntnap2tm2Pele/J; JAX 028635) and Shank3B (B6.129-Shank3tm2Gfng/J; JAX 017688). Three cameras filmed the mouse throughout each session, two capturing the face and one the body.
