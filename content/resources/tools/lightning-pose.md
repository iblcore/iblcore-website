---
title: Lightning Pose
description: "A deep learning tool for tracking animal movement in video."
weight: 4
tool_category: [video, analysis]
tool_status: community
docs: https://lightning-pose.readthedocs.io/en/latest/
code: https://github.com/paninski-lab/lightning-pose
papers:
- 10.1038/s41592-024-02319-1
- 10.64898/2026.04.20.719731
---


## Pose estimation with a browser-based app {label="What it is"}

Lightning Pose is an open-source Python package and browser-based app, developed and maintained by the Paninski Lab at Columbia University. It trains neural networks to track points on an animal's body, such as the paws or nose, from a set of video frames you have labeled. It can also learn from unlabeled video by penalizing physically implausible predictions, which is known as semi-supervised learning. You can work through the app or from the command line, with recordings from one or several cameras.

## Label, train and track animal behavior {label="What you can do"}

- **Label videos.** Mark body parts on video frames in the browser, using camera calibration to speed up labeling across several views.
- **Train a pose estimation model.** Train a network on your labeled frames and manage your models in the app.
- **Improve tracking with unlabeled video.** Use semi-supervised training to discourage predictions that are physically implausible.
- **Track through brief occlusions.** Use models that look at the surrounding frames when a body part is hidden or ambiguous.
- **Combine several camera views.** Train on multiple views together, then inspect and compare the predictions across cameras.
