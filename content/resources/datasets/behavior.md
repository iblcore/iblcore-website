---
title: Behavior
description: The full training history of 170 mice learning one standardized decision-making task, recorded across 9 laboratories.
weight: 3
image:
  src: img/datasets/behavior.jpg
stats:
  - { value: "170", label: Subjects }
  - { value: "6,488", label: Sessions }
  - { value: "9", label: Laboratories }
  - { value: "4.2M", label: Trials }
project: /research/projects/behavior
release_date: 2021-05-20   # PLACEHOLDER: made up, to replace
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
citation_note: "The data is also listed in the AWS Open Data Registry as *IBL Behavioral Data on AWS*, managed by the International Brain Laboratory under CC BY 4.0; cite the registry entry as well if you reach the data that way."
---

## One task, run the same way in nine labs {label="The project"}

Can a behavioral experiment give the same results in different laboratories? To find out, IBL standardized every part of a decision-making task for head-fixed mice, including the training protocol, hardware, software and procedures, and ran it in 9 labs. Every session was recorded from each mouse's first day of training, so the dataset captures not only expert performance but how each mouse learned.

## Every session, from the first day of training {label="The experiment"}

Behavior was recorded through the mouse's wheel movements, choices, response times and rewards. Each mouse was followed through every stage of training, from early sessions with high-contrast stimuli, through the full range of contrasts, to the biased blocks.
