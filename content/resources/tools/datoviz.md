---
title: Datoviz
description: A fast GPU engine for interactive visualization of large scientific datasets.
weight: 6
tool_category: [visualisation]
tool_status: in-development
docs: https://datoviz.org/
code: https://github.com/datoviz/datoviz
papers: []
---

## Fast visualization of large data {label="What it does"}

Datoviz is an open-source engine for interactive 2D and 3D visualization of large, frequently updated scientific data. It renders on the GPU with Vulkan, and can be used directly from C or from Python with NumPy. It is developed by Cyrille Rossant at the IBL Core, and runs on Linux, macOS and Windows.

Datoviz gives direct control over what is drawn (points, images, meshes, volumes and text) rather than a high-level plotting interface, for applications that need more performance than an ordinary plotting library.
