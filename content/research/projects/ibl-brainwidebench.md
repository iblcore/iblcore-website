---
title: IBL BrainWideBench
description: A standardized benchmark for models pretrained on brain-wide recordings.
weight: 2
status: completed
project_type: personal
leads: [alexandre-andre, shivashriganesh-mahato]
modality: [neuropixels, behavior]
# The logo, on a white band so the card's frame does not crop it
image: { src: img/projects/ibl-brainwidebench.png }
# From the old site's benchmark page (its Links list)
outputs:
  links:
    - { label: Website, text: Project page, url: "https://brainbench-org.github.io/ibl-bwb-project" }
    - { label: Website, text: Leaderboard, url: "https://bwb.iblcore.org" }
related: [/research/projects/brainwide-map]
# How to cite: its papers, by DOI (data/papers.json), then any other
# citations, by id in data/citations.yaml
papers:
  - 10.48550/arxiv.2609.22064
---

## One protocol for comparing models of brain-wide activity {label="What it is"}

![Animated overview of IBL BrainWideBench: the dataset, the three task suites, and how to submit.](images/ibl-brainwidebench.mp4 "A 34-second overview of the dataset, the task suites and the submission route.")

IBL BrainWideBench is an evaluation suite for models trained on brain-wide
spiking activity. The data comes from the [Brain-wide Map](/research/projects/brainwide-map), Neuropixels
recordings from 139 mice performing a sensory-guided decision-making task, with
behavior measured at the same time.

Comparing such models has been difficult, because evaluation protocols are
fragmented and most cover only a single task domain. The suite fixes the
protocol so that different approaches can be measured on the same terms,
including on recording sessions held out of the pretraining split.

## Three task suites {label="What models are scored on"}

Models are scored on any or all of three task suites:

- **Behavior.** Predict trial-level behavioral outcomes from neural population activity.
- **Dynamics.** Reconstruct firing rate trajectories and spike predictions across brain regions.
- **Anatomy.** Classify recorded neurons to their brain region from activity alone.

## From setup to the leaderboard {label="How to use it"}

Anyone can take part. Run your model on the held-out sessions, upload the
predictions to the [leaderboard](https://bwb.iblcore.org), and see how it
compares. The [documentation](https://brainbench-org.github.io/ibl-bwb) covers each stage in full.

1. **Set up.** Clone the [repository](https://github.com/brainbench-org/ibl-bwb), create
   the environment, and download the recordings. The data is public and needs
   no credentials.
2. **Pretrain, or start from a checkpoint.** Train one shared model for all three suites, or download a released
   [checkpoint](https://huggingface.co/collections/nerdslab/ibl-bwb) and go
   straight to evaluation.
3. **Evaluate and save predictions.** Run the suite you are targeting and save the predictions it produces.
4. **Scale up and submit.** Repeat across seeds and evaluation recordings, then upload the prediction
   files to the [leaderboard](https://bwb.iblcore.org). Scoring runs on the
   benchmark's server, so you never handle the evaluation labels.
