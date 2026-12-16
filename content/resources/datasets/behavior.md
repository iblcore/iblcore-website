---
title: Behavior
description: The full training history of 170 mice learning the standardized IBL decision-making task, recorded across nine laboratories.
weight: 3
image:
  src: img/datasets/behavior.jpg
stats:
  - { value: "170", label: Subjects }
  - { value: "6,488", label: Sessions }
  - { value: "9", label: Laboratories }
  - { value: "4.2M", label: Trials }
project: /research/projects/behavior
modality:
- behavior
task: ibl
access:
  one: https://docs.internationalbrainlab.org/notebooks_external/2021_data_release_behavior.html
  dandi: https://dandiarchive.org/dandiset/000045
contents:
- contrast-and-side
- block-prior
- stimulus-and-go-cue-times
- choice
- response-time
- feedback
- trial-intervals
- lab-subject-and-date
- task-protocol
papers:
- 10.7554/eLife.63711
citations:
- behavior-registry
citation_note: "If you reach the data through the AWS Open Data Registry, cite the registry entry as well, with the date you accessed it in place of [date]."
related: [/resources/datasets/brainwide-map]
---

## One task, run the same way in nine labs {label="Why it was collected"}

The [Behavior project](/research/projects/behavior) asked whether a decision-making task, standardized down to the hardware, gives the same results in every lab. This dataset is its full release: 6,488 sessions from 170 mice in nine laboratories. Every session was recorded from each mouse's first day of training, so it captures not only expert performance but how each mouse learned.

## Every session, from the first day of training {label="How it was recorded"}

Behavior was recorded through the mouse's wheel movements, choices, response times and rewards. Each mouse was followed through every stage of training: from early sessions with high-contrast stimuli, through the full range of contrasts, to the full task, where the stimulus appears more often on one side in blocks that switch without warning.
