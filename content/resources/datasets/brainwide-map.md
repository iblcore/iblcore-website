---
title: Brain-wide Map
description: A brain-wide map of neural activity recorded while mice make decisions, collected by 12 laboratories running one standardized task.
weight: 1
image:
  src: img/datasets/brainwide-map.png
stats:
  - { value: "699", label: Probe insertions }
  - { value: "241", label: Brain regions }
  - { value: "139", label: Subjects }
  - { value: "12", label: Laboratories }
project: /research/projects/brainwide-map
release_date: 2025-09-03   # PLACEHOLDER: made up, to replace
modality:
- neuropixels
- behavior
- video
task: ibl
access:
  explorer: https://viz.internationalbrainlab.org
  one: https://docs.internationalbrainlab.org/notebooks_external/data_release_brainwidemap.html
  dandi: https://dandiarchive.org/dandiset/000409
  ibl-ai-agent: https://github.com/int-brain-lab/ibl-ai-agent/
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
- 10.1038/s41586-025-09235-0
citations:
- brainwide-map-registry
citation_note: "The dataset is also listed in the AWS Open Data Registry as *IBL Neuropixels Brainwide Map on AWS*, managed by the International Brain Laboratory under CC BY 4.0; cite the registry entry as well if you reach the data that way."
# Related: pages worth reading next (site paths), at most 4
tools: [/resources/tools/spike-sorting]
---

## Decision-making across the whole brain {label="The project"}

The Brain-wide Map project aimed to study decision-making across the entire mouse brain. To achieve this, 12 laboratories followed shared protocols to record neural activity from 139 mice performing a single, standardized task. The resulting dataset covers 241 regions across 699 Neuropixels insertions and is openly available with standardized processing, ready for exploring how neural activity relates to perception, expectation, and action.

![A translucent three-dimensional mouse brain, its regions shaded by color, crossed by the tracks of hundreds of probe insertions.](images/brainwide-map-insertions.mp4 "Probe insertions from across the lab network, shown in a common anatomical reference frame.")

## Probes on a grid across the brain {label="The experiment"}

Spiking activity was recorded with Neuropixels probes inserted at a grid of target locations, with each target sampled by multiple laboratories. Three cameras filmed the mouse throughout each session, two capturing the face and one the body.
