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

Lightning Pose is an open-source package for markerless pose estimation: it tracks the positions of an animal's body parts in video.

- **One camera or several.**
- **Semi-supervised learning.** It trains on unlabeled video as well as labeled frames.
- **Several models combined** to improve accuracy.
- **An app for the whole workflow,** from labeling frames to managing and evaluating models.
- **Used in IBL datasets.** The IBL uses it to track the paws, nose, tongue and pupil in the videos of several released datasets, including the Brain-wide Map.
