---
title: Reproducible Ephys
description: Neuropixels recordings from the same brain location, repeated across laboratories while mice make decisions, to test how well electrophysiology results reproduce between labs.
weight: 2
image:
  src: img/datasets/reproducible-ephys.png
stats:
  - { value: "88", label: Sessions }
  - { value: "12", label: Laboratories }
  - { value: "3", label: Brain regions }
  - { value: "138,545", label: Units }
project: /research/projects/reproducible-ephys
release_date: 2024-05-12   # PLACEHOLDER: made up, to replace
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

---

## Can twelve labs record the same result? {label="The project"}

If two labs record from the same brain region in the same task, how similar will their results be? To find out, 12 laboratories used identical rigs and protocols to record from mice performing the standardized IBL task, each inserting Neuropixels probes along the same path through cortex, hippocampus and thalamus. With the same experiment repeated across labs, differences between them could be measured directly.

## One probe path, repeated in every lab {label="The experiment"}

Spiking activity was recorded with Neuropixels probes inserted along a single repeated trajectory, with each laboratory targeting the same brain regions. Three cameras filmed the mouse throughout each session, two capturing the face and one the body.
