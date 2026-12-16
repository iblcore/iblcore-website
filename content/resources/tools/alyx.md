---
title: Alyx
description: "A database for managing experimental neuroscience data."
weight: 15
tool_category: [data-management]
tool_status: stable
works_with: PostgreSQL and Django, on your own server or in the cloud
docs: https://cortex-lab.github.io/alyx/
code: https://github.com/cortex-lab/alyx
tutorial: https://cortex-lab.github.io/alyx/00_gettingstarted.html
citations: [alyx-code]
---


## A web-based database for neuroscience labs {label="What it is"}

Alyx is a web application built with Django and PostgreSQL, originally designed as an electronic lab notebook for a single lab and now maintained by the IBL Core team. It stores the metadata of an experiment, such as the subjects, procedures, recording sessions and probe locations, along with a record of where each data file is kept. You can enter and browse information through web forms, or access it from code through a REST API or with [ONE](/resources/tools/one). Labs can host it on their own server or in the cloud.

## Manage experiments from subject to dataset {label="What you can do"}

- **Manage an animal colony.** Keep records of subjects, breeding pairs, litters, genotypes and housing.
- **Log procedures and welfare.** Record surgeries, weights, water administration and other actions for each subject.
- **Keep track of experiments.** Store the details of each session, including who ran it, the project and the probe insertions or imaging fields of view.
- **Keep track of data files.** Register datasets and record where each copy is stored, while the files stay on your own servers.
- **Search and access records from code.** Query the database through the REST API, or use ONE to find sessions and load their data.
