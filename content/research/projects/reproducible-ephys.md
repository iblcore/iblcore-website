---
title: Reproducible Ephys
description: Standardized recordings reproduce across labs, once probe placement and quality control are accounted for.
weight: 3
status: completed
project_type: platform
leads: [IBL]
modality: [neuropixels, behavior, video]
# How to cite: its papers, by DOI (data/papers.json), then any other
# citations, by id in data/citations.yaml
papers:
  - 10.7554/eLife.100840
# Related: pages worth reading next (site paths), at most 4
tools: [/resources/tools/iblsorter]
---

## Can 10 labs record the same result? {label="What we asked"}

Reproducibility is a cornerstone of science, but it is hard to test in systems neuroscience: recordings are complex to repeat, and negative results are hard to publish. Large institutes had shown that standardized recordings reproduce within one organization, yet most neuroscience data are collected in small, independent labs. The project asked whether separate labs following the same methods would get the same results, setting an upper bound on how well findings in the wider literature can be expected to reproduce.

## One probe path, repeated in every lab {label="What we did"}

In 10 IBL labs, researchers recorded from mice performing the standardized IBL decision-making task, with every step shared: surgery, training, recording, histology and data processing. Each lab inserted Neuropixels probes at the same coordinates, passing through visual cortex, the hippocampus (CA1 and dentate gyrus) and the thalamus (LP and PO), for 121 recordings in all. Every probe track was traced in 3D from whole-brain histology and aligned to the Allen atlas through one central pipeline, so that each neuron could be placed in its brain region.

## Standardization helps, but targeting and statistics matter {label="What we found"}

- **Probe placement varied most.** Even at the same coordinates, where probes entered the brain differed by up to about 400 µm, enough to sample different neurons.
- **Basic features reproduced.** After strict quality control, which kept 82 of the 121 recordings, neuron yield, firing rates and LFP power were consistent across labs.
- **Task responses varied more.** How many neurons responded to the task, and how, differed between labs in some regions (the PO thalamus and visual cortex), and common single-neuron tests had limited statistical power. A neural network model of the activity found that lab identity explained little of the variance.
- **Standards anyone can use.** The team proposed RIGOR (Recording Inclusion Guidelines for Optimizing Reproducibility), quality-control criteria for other labs' recordings, and released all its data and code.

Together, the results suggest that systems neuroscience data are vulnerable to a lack of reproducibility, but that standardization across labs, including the proposed quality-control metrics, can reduce the problem.
