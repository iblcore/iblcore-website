---
title: Reproducible Ephys
description: Neuropixels recordings from the same brain location, repeated across laboratories while mice perform the standardized IBL decision-making task.
weight: 2
image:
  src: img/datasets/reproducible-ephys.png
stats:
  - { value: "88", label: Sessions }
  - { value: "12", label: Laboratories }
  - { value: "5", label: Brain regions }
  - { value: "138,545", label: Units }
project: /research/projects/reproducible-ephys
modality:
- neuropixels
- behavior
- video
task: ibl
access:
  explorer: https://viz.internationalbrainlab.org
  one: https://docs.internationalbrainlab.org/notebooks_external/2024_data_release_repro_ephys.html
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
- 10.7554/eLife.100840
tools: [/resources/tools/iblsorter]
related: [/resources/datasets/brainwide-map]
---

## The same recording, repeated across labs {label="Why it was collected"}

The [Reproducible Ephys project](/research/projects/reproducible-ephys) asked whether labs following the same methods record the same results: each inserted Neuropixels probes along one path through visual cortex, hippocampus and thalamus, while mice performed the IBL task. This dataset is its full release: 88 sessions from 12 laboratories, ready for testing new measures of reproducibility.

## The same brain location in every lab {label="How it was recorded"}

Every probe was aimed at the same coordinates, the "repeated site" of the Brain-wide Map grid: 2.0 mm behind and 2.24 mm to the side of bregma, 4.0 mm deep, at a 15° angle. Its path passes through the anterior and anteromedial visual areas (VISa/am), the hippocampus (CA1 and dentate gyrus) and the thalamus (LP and PO), regions involved in visual decisions. Every probe track was traced in 3D from whole-brain histology and aligned to the Allen atlas through one shared pipeline, so the position of each recording could be compared across labs.
