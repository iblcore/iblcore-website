---
title: Datoviz
description: A fast GPU engine for interactive visualization of large scientific datasets.
weight: 5
tool_category: [visualisation]
tool_status: in-development
docs: https://datoviz.org/
code: https://github.com/datoviz/datoviz
papers: []
---

## Fast visualization of large data {label="What it does"}

Datoviz is an open-source engine for interactive 2D and 3D visualization of large, frequently updated scientific data, developed by Cyrille Rossant at the IBL Core:

- **Fast.** It renders on the GPU with Vulkan, for applications that need more performance than an ordinary plotting library.
- **Direct control.** You choose what is drawn (points, images, meshes, volumes and text), rather than using a high-level plotting interface.
- **From C or Python.** It can be used directly from C, or from Python with NumPy.
- **Cross-platform.** It runs on Linux, macOS and Windows.
