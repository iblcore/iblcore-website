---
title: Brain-wide Map
description: A brain-wide map of neural activity, recorded by 12 laboratories while mice perform the standardized IBL decision-making task.
weight: 1
image:
  src: img/datasets/brainwide-map.png
stats:
  - { value: "699", label: Probe insertions }
  - { value: "241", label: Brain regions }
  - { value: "139", label: Subjects }
  - { value: "12", label: Laboratories }
project: /research/projects/brainwide-map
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
citation_note: "If you reach the data through the AWS Open Data Registry, cite the registry entry as well, with the date you accessed it in place of [date]."
# Related: pages worth reading next (site paths), at most 4
tools: [/resources/tools/iblsorter]
related: [/research/projects/ibl-brainwidebench, /resources/datasets/reproducible-ephys]
---

## Decision-making across the whole brain {label="Why it was collected"}

![A translucent three-dimensional mouse brain, its regions shaded by color, crossed by the tracks of hundreds of probe insertions.](images/brainwide-map-insertions.mp4 "Probe insertions from across the lab network, shown in a common anatomical reference frame.")

The [Brain-wide Map project](/research/projects/brainwide-map) studied decision-making across the entire mouse brain: 12 laboratories followed shared protocols to record from 139 mice performing one standardized task. This dataset is its full release: 699 Neuropixels insertions covering 241 brain regions. It comes with standardized processing, ready for exploring how neural activity relates to perception, expectation and action.

## A grid of probes across one hemisphere {label="How it was recorded"}

Spiking activity was recorded with Neuropixels probes targeted on a grid of insertions, spaced 500 µm apart, across a single hemisphere (the left). The grid was designed to cover the hemisphere evenly while favoring areas that share anatomical connections, which is why the cerebellum and medulla were sampled in the right hemisphere instead. Every site was recorded in at least two laboratories. A repeated site, targeted in many mice, tested how reproducible recordings are across mice and labs, and bilateral sites captured interactions between the two hemispheres.
