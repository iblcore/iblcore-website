---
title: Aging
description: Neuropixels recordings and behavior from mice aged 3 to 20 months performing the standardized IBL decision-making task, to measure how the brain and behavior change with age.
weight: 4
image:
  src: img/datasets/aging.png
stats:
  - { value: "503", label: Probe insertions }
  - { value: "149", label: Subjects }
  - { value: "16", label: Brain regions }
  - { value: "3–20", label: Months of age }
project: /research/projects/aging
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
tools: [/resources/tools/iblsorter]
related: [/resources/datasets/brainwide-map]
citation_note: "The analysis code and intermediate results are archived separately on Zenodo. If you use the Brain-wide Map component, follow the citation guidance on the [Brain-wide Map](/resources/datasets/brainwide-map) page as well."
---

## How variability changes with age {label="Why it was collected"}

The [Aging project](/research/projects/aging) asked how aging changes the variability of behavior, and of single neurons across the brain. This dataset combines new recordings from 19 older mice with Brain-wide Map sessions from mice in the same age range: 149 mice aged 3 to 20 months, 367 sessions and 503 probe insertions across 16 brain regions.

## Mice from 3 to 20 months on one task {label="How it was recorded"}

Spiking activity was recorded with Neuropixels probes in C57BL/6 mice, up to two probes per session, using the same standardized protocols for behavior and recording as the Brain-wide Map. Age was taken on the day of recording; it varied mostly because mice started training at different ages. The 16 regions were chosen to include frontal cortex, where aging effects appear early, and the repeated site used to test reproducibility across labs.
