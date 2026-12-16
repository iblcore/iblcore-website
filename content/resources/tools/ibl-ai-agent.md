---
title: IBL AI Agent
description: "Instructions that let a coding agent such as Claude Code or OpenAI Codex analyze IBL data with you, from a question in plain language to a written report."
weight: 7
tool_category: [analysis]
tool_status: in-development
works_with: Coding agents such as Claude Code and OpenAI Codex
docs: https://github.com/int-brain-lab/ibl-ai-agent/blob/main/docs/workflow.md
code: https://github.com/int-brain-lab/ibl-ai-agent
related: [/resources/datasets/brainwide-map]
---

## Ask a scientific question of IBL data {label="What it does"}

IBL AI Agent gives a coding agent the instructions it needs to work on IBL data. Clone the repository, start your agent inside it and ask a scientific question:

- **Analysis.** The agent writes the analysis code, makes plots, writes a report and, if you choose, publishes it on the web.
- **Data.** It works mainly from a compressed copy of the Brain-wide Map, with the spike times of all high-quality neurons and the behavior, in under 10 GB, so large analyses run quickly.
- **Exploration, then confirmation.** The data are split into an exploration set, which you can analyze as often as you like to refine your question, and a confirmation set, held out for one final test of the hypothesis you lock in.
- **A scientist in the loop.** It is not built to run unattended, and you remain responsible for the results: check the assumptions, plots, statistics and code before relying on them.

The tool is a work in progress: feedback, issues and pull requests are welcome.
