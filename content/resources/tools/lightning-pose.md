---
title: Lightning Pose
description: Pose estimation for animal video from one or several cameras, using semi-supervised learning.
weight: 4
tool_category: [video, analysis]
tool_status: stable
docs: https://lightning-pose.readthedocs.io/en/latest/
code: https://github.com/paninski-lab/lightning-pose
papers:
- 10.1038/s41592-024-02319-1
- 10.64898/2026.04.20.719731
---

## Tracking body parts in video {label="What it does"}

Lightning Pose is an open-source package for markerless pose estimation: it tracks the positions of an animal's body parts in video, from one camera or several. It uses semi-supervised learning, training on unlabeled video as well as labeled frames, and combines several models to improve accuracy. An app supports the whole workflow, from labeling frames to managing and evaluating models.

The IBL uses Lightning Pose to track the paws, nose, tongue and pupil in the videos of several of its released datasets, including the Brain-wide Map.
