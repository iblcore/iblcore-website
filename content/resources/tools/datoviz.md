---
title: Datoviz
description: "A GPU-powered engine for visualizing large scientific datasets."
weight: 5
tool_category: [visualisation]
tool_status: in-development
docs: https://datoviz.org/
code: https://github.com/datoviz/datoviz
papers: []
---


## Fast, interactive graphics for scientific data {label="What it is"}

Datoviz is an open-source visualization library written in C with Python bindings, developed by Cyrille Rossant, a member of the IBL Core staff. It uses the graphics card, through the Vulkan graphics API, to display large 2D and 3D datasets that you can explore interactively. In Python you pass it NumPy arrays and build up a scene from elements such as points, images and meshes. It runs on Linux, macOS and Windows.

## Visualize and explore large datasets {label="What you can do"}

- **Display large datasets.** Draw dense data such as point clouds, images and paths while keeping the view interactive.
- **Explore data in 3D.** View meshes, spheres and volumes, such as the Allen mouse brain, and rotate or fly through the scene.
- **Build multi-panel figures.** Combine linked 2D and 3D panels with axes, color bars and legends.
- **Create interactive applications.** Select items with the mouse, animate and update data live, or embed a view in a Qt application.
- **Export images and videos.** Save screenshots and videos, including without opening a window.
