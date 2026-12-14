---
title: Aging
description: Neuropixels recordings and behavior from mice aged 3 to 20 months, recorded while they make decisions, to measure how the brain and behavior change with age.
weight: 4
image:
  src: img/datasets/aging.png
stats:
  - { value: "503", label: Probe insertions }
  - { value: "149", label: Subjects }
  - { value: "16", label: Brain regions }
  - { value: "3-20", label: Months of age }
project: /research/projects/aging
release_date: 2026-06-30   # PLACEHOLDER: made up, to replace
modality:
- neuropixels
- behavior
- video
task: ibl
access:
  one: https://docs.internationalbrainlab.org/notebooks_external/2025_data_release_aging_zang.html
contents:
- spike-sorted-activity
- raw-electrophysiology
- channel-locations
- trial-events
- wheel
- raw-video
- pose-estimation
- precomputed-measures
papers:
- 10.1038/s41467-026-74227-1
citations:
- aging-code
citation_note: "The analysis code and intermediate results are archived separately on Zenodo. If you use the Brain-wide Map component, follow the citation guidance on the [Brain-wide Map](/resources/datasets/brainwide-map/) page as well."
---

## How variability changes with age {label="The project"}

This study asked how behavioral and neural variability change as a mouse ages. Mice from 3 to 20 months old were recorded on one standardized task. Lifespan recordings from the Churchland lab are combined with Brain-wide Map sessions in the same age range, giving 149 mice, 367 sessions and 503 probe insertions across 16 regions spanning cortex, hippocampus, thalamus, midbrain, basal ganglia and olfactory areas.

## Mice from 3 to 20 months on one task {label="The experiment"}

Spiking activity was recorded with Neuropixels probes in C57BL/6 mice, using the same electrophysiology protocol across all sessions. Three cameras filmed the mouse throughout each session, two capturing the face and one the body.
