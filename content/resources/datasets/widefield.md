---
title: Widefield
description: Calcium imaging across the dorsal cortex while mice perform the standardized IBL decision-making task, with 32 regions captured at once in every session.
weight: 5
image:
  src: img/datasets/widefield.png
stats:
  - { value: "50", label: Sessions }
  - { value: "6", label: Subjects }
  - { value: "32", label: Cortical regions }
  - { value: "41,376", label: Trials }
modality:
- widefield
- behavior
- video
task: ibl
access:
  one: https://docs.internationalbrainlab.org/notebooks_external/loading_widefield_data.html
contents:
- spatial-and-temporal-components
- frame-times-and-light-source
- cortical-landmarks
- trial-events
- wheel
- raw-video
- pose-estimation-deeplabcut
- precomputed-measures
papers:
- 10.1038/s41586-025-09226-1
related: [/resources/datasets/brainwide-map]
---

## Prior expectations across the cortex {label="Why it was collected"}

The widefield recordings come from a researcher-led project, which imaged calcium activity across the dorsal cortex of mice performing the IBL task, capturing 32 regions at once in every session. The data were later analyzed alongside the Brain-wide Map Neuropixels recordings in "Brain-wide representations of prior information in mouse decision-making" (*Nature*, 2025), which found that the mouse's expectation of where the stimulus will appear is represented in at least 20% to 30% of brain regions, from early sensory areas to motor and high-level cortical areas.

## The whole dorsal cortex at once {label="How it was recorded"}

Widefield calcium imaging recorded activity across the dorsal cortex in mice expressing GCaMP6s in excitatory forebrain neurons (Camk2a-tTA x tetO-GCaMP6s; JAX 007004 and 024742).
