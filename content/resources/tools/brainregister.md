---
title: brainregister
description: "A Python tool for aligning mouse brain images to a reference atlas."
weight: 13
tool_category: [histology, analysis]
tool_status: stable
works_with: 3D mouse brain images, such as autofluorescence from whole-brain imaging
code: https://github.com/int-brain-lab/brainregister
---


## Image registration for histology data {label="What it is"}

brainregister is an open-source Python package developed by the IBL Core team. It takes a 3D image of a mouse brain and reshapes it to match a standard atlas, a process known as registration. Once an image is aligned, locations in the sample can be matched to known brain regions. The Allen mouse brain atlas (CCFv3) is built in, and the alignment itself is carried out by elastix, an established image registration tool. You run it from the command line, using a settings file that describes your images.

## Map brain images to an atlas {label="What you can do"}

- **Align images to the Allen atlas.** Register a whole mouse brain image to the Allen CCFv3 using settings designed for autofluorescence data.
- **Bring the atlas to the sample.** Align in the opposite direction to label brain regions on the original images.
- **Align several channels together.** Apply the same alignment to other images of the same brain, such as fluorescent labels or probe tracks.
- **Work with part of a brain.** Register a section of the brain, such as a single hemisphere, by choosing the matching part of the atlas.
- **Use a different atlas.** Set up your own template and region labels as the target in place of the Allen atlas.
