---
title: bpod-core
description: "A Python library for running behavioral experiments on Bpod devices."
weight: 14
tool_category: [hardware]
tool_status: in-development
works_with: Bpod Finite State Machines, by Sanworks
docs: https://int-brain-lab.github.io/bpod-core/
code: https://github.com/int-brain-lab/bpod-core
tutorial: https://int-brain-lab.github.io/bpod-core/state_machines/examples/two_choice/
citations: [bpod-core-code]
---


## Precise control of behavioral tasks {label="What it is"}

bpod-core is an open-source Python package developed and maintained by the IBL Core team. It works with Bpod, an open-source device from Sanworks that controls the sensors, valves and lights used in behavioral experiments. You describe each trial as a series of states, such as waiting for a response or delivering a reward, and the events that move the animal from one to the next. The trial then runs on the Bpod itself rather than on your computer, which keeps its timing precise. You can use bpod-core in your own scripts or build it into a larger experiment system.

## Design, run and record experiments {label="What you can do"}

- **Design trials in Python.** Define the states, timers and transitions of a task in a few lines of code.
- **Catch mistakes before you start.** Check that a task is valid and will run on your device before using it in an experiment.
- **See a task as a diagram.** Draw the structure of a trial as a flowchart to check or share it.
- **Run trials with precise timing.** Run a task on the Bpod and respond to the animal's actions within milliseconds.
- **Get data ready to analyze.** Load every recorded event, with its timestamp, as a table.
