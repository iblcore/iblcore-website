---
title: IBL AI Agent
description: "Helps you use a coding agent such as Claude Code or OpenAI Codex to analyze IBL data, from a question in plain language to a written report."
weight: 7
tool_category: [analysis]
tool_status: in-development
works_with: Coding agents such as Claude Code and OpenAI Codex
docs: https://github.com/int-brain-lab/ibl-ai-agent/blob/main/docs/workflow.md
code: https://github.com/int-brain-lab/ibl-ai-agent
related: [/resources/datasets/brainwide-map]
---

## Ask a scientific question of IBL data {label="What it does"}

IBL AI Agent gives a coding agent the instructions it needs to analyze IBL data: clone the repository, start your agent inside it and ask a scientific question about IBL data. The agent writes the analysis code, makes plots, writes a report and, if you choose, publishes it on the web. It works mainly from a compressed copy of the Brain-wide Map, with the spike times of all high-quality neurons and the behavior, in under 10 GB, so large analyses run quickly.

It is built for a scientist in the loop, not for running unattended. The data are split into an exploration set, which you can analyze as often as you like to refine your question, and a confirmation set, held out for one final test of the hypothesis you lock in. You remain responsible for the results: check the assumptions, plots, statistics and code before relying on them. The tool is a work in progress, and feedback, issues and pull requests are welcome.
