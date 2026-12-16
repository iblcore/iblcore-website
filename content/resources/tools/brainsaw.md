---
title: BrainSaw
description: "An open-source microscope for imaging whole brains in 3D."
weight: 12
tool_category: [imaging, histology, hardware]
tool_status: community
works_with: Two-photon microscopes, fixed tissue such as mouse brains
docs: https://brainsaw.org/
tutorial: https://brainsaw.org/get-started/
citations: [brainsaw-paper]
related: [/resources/datasets/brainwide-map]
---


## Automated whole-brain imaging {label="What it is"}

BrainSaw is an open-source microscope system developed at the Sainsbury Wellcome Centre in London. It combines a two-photon microscope with a vibratome, a machine that cuts thin slices of tissue. The system images the surface of the brain, slices away the imaged layer, and repeats until the whole brain has been captured in 3D, a method called serial two-photon tomography. It is controlled by two MATLAB packages: BakingTray, which runs the imaging, and StitchIt, which assembles the images. The IBL uses it to image all of its brains, including for the Brain-wide Map project.

## Image brains and see where probes went {label="What you can do"}

- **Find probe tracks.** Image the dye left behind by a probe and trace its path through the brain.
- **Count labeled cells.** Capture whole brains in enough detail to count fluorescent neurons in each region.
- **Map connections between regions.** Image fluorescently labeled neurons to see where they project across the brain.
- **Image several brains overnight.** Scan up to six mouse brains in one automated run, with minimal sample preparation.
- **Build your own system.** Use the free designs, instructions and software to build a BrainSaw or convert an existing two-photon microscope.
