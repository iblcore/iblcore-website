---
title: Widefield
description: Calcium imaging across the dorsal cortex, recorded while mice make decisions, with 32 regions captured at once in every session.
weight: 5
image:
  src: img/datasets/widefield.png
stats:
  - { value: "50", label: Sessions }
  - { value: "6", label: Subjects }
  - { value: "32", label: Cortical regions }
  - { value: "41,376", label: Trials }
release_date: 2025-03-15   # PLACEHOLDER: made up, to replace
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

---

## Prior expectations across the cortex {label="The project"}

This project aimed to study how prior expectations are represented across the brain during decision-making. To achieve this, the Zador lab used widefield calcium imaging to record activity from mice performing the standardized IBL task, capturing 32 regions of the dorsal cortex at once in every session, alongside recordings from deeper brain areas made by other IBL labs.

## The whole dorsal cortex at once {label="The experiment"}

Widefield calcium imaging recorded activity across the dorsal cortex in mice expressing GCaMP6s in excitatory forebrain neurons (Camk2a-tTA x tetO-GCaMP6s; JAX 007004 and 024742). Three cameras filmed the mouse throughout each session, two capturing the face and one the body.
