---
title: iblsorter
description: The IBL's spike sorting pipeline for Neuropixels recordings.
weight: 2
tool_category: [electrophysiology, analysis]
tool_status: stable
works_with: Neuropixels recordings
code: https://github.com/int-brain-lab/ibl-sorter
papers:
- 10.6084/m9.figshare.19705522
---

## A robust spike sorting pipeline {label="What it does"}

iblsorter is the spike sorting pipeline the IBL developed for its brain-wide electrophysiology, tailored to over a thousand Neuropixels recordings collected across many labs. It implements the pipeline described in the IBL's spike sorting white paper:

- **Consistent across labs.** It was built when growing volumes and diversity of data revealed inconsistencies in spike sorting with earlier approaches.
- **Built on Kilosort.** Its clustering is based on Kilosort 2.5, by Marius Pachitariu.
- **Quality control at each stage.** A modular, reproducible workflow, with tools to visualize, score and troubleshoot sorting performance systematically.
- **One command.** It runs on a raw recording with a single command; the default parameters can be changed in a settings file.
- **On the GPU.** It needs an NVIDIA GPU with at least 8 GB of memory.
- **Test data.** Example recordings, the smallest a 100-second excerpt, to check an installation and try out parameters.
