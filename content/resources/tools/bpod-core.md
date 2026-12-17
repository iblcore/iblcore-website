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

## A modern Python interface for Bpod {label="What it is"}

bpod-core is a modern Python interface for Bpod Finite State Machines. Bpod is an open-source device from Sanworks that runs the trials of a behavioral experiment: it reads sensors, such as the ports an animal pokes its nose into, and controls valves, lights and other devices in real time. It runs each trial on its own processor rather than on a computer, so its timing stays precise to the millisecond whatever else the computer is doing.

A Bpod runs each trial as a finite state machine. Think of it as a flowchart: a set of named states, such as waiting for a response or delivering a reward, linked by the events that move the trial from one state to the next, such as a nose poke or the end of a timer. In each state the Bpod sets its outputs, opening a valve or turning on a light, and waits for an event that leads on. Written this way, the logic of a task is explicit and easy to check, and the Bpod reacts to the animal within milliseconds, as closed-loop experiments need.

Bpod's original software runs in MATLAB. bpod-core lets you write these state machines in Python, check them, run them on a Bpod and get back every event with its absolute timestamp, as a table ready to analyze. It has no graphical interface: you use it in your own scripts or build it into a larger experiment system. It is developed and maintained by the IBL Core and works with Bpod State Machines r2 and newer.

## Design, run and record experiments {label="What you can do"}

- **Design trials in Python.** Define a task's states, timers and transitions in a few lines of code, and change them from one trial to the next.
- **Catch mistakes before you start.** Check that a task is valid and will run on your Bpod before you use it in an experiment.
- **Save and share tasks.** Save a task as a file to reuse it, or draw it as a diagram to check or share it.
- **Run trials back to back.** Send the next trial while the current one runs, so a session continues without gaps and keeps recording throughout.
- **Record analog signals.** Use the four FlexIO channels of a Bpod 2+ as analog or digital inputs and outputs.
- **Follow a session live.** Use the built-in inter-process communication (IPC) framework to watch the events of a running session from another program, such as an online analysis, on the same computer or over the network.
- **Get data ready to analyze.** Load every event recorded in a session, with its absolute timestamp, as one table.
