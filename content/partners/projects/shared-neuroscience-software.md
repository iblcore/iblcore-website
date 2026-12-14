---
title: Shared neuroscience software
description: General-purpose systems neuroscience software for the community, built with the Neuroinformatics Unit at UCL and the Allen Institute.
weight: 5
status: ongoing
project_type: partner
cohort: cohort-1
started: 2026-03-01
modality: [behavior, video]
labs:
  - name: Neuroinformatics Unit
    institution: Sainsbury Wellcome Centre and Gatsby Unit, UCL
    locations:
      - { city: London, country: United Kingdom, region: europe, latitude: 51.5074, longitude: -0.1278 }
    summary: The unit develops open-source software and shared infrastructure for reproducible neuroscience, spanning microscopy, behavioural analysis, electrophysiology, data standards and sharing.
    links:
      - { label: Website, url: "https://neuroinformatics.dev" }
      - { label: Adam Tyson profile, url: "https://www.sainsburywellcome.org/people/adam-tyson-0" }
    people:
      - { person: adam-tyson, lead: true, lead_role: project-lead }
      - { person: changhuan-lo }
      - { person: igor-tatarnikov }
      - { person: harry-carey }
      - { person: niko-sirmpilatze }
      - { person: joseph-ziminski }
      - { person: laura-porta }
      - { person: alessandro-felder }
      - { person: sofia-minano }
---

## How can labs stop rebuilding the same software? {label="The question"}

This project, led jointly by the Neuroinformatics Unit (NIU) at UCL, the Allen Institute, and the International Brain Laboratory (IBL), aims to build sustainable, general-purpose software infrastructure for systems neuroscience. The collaboration focuses on developing tools that allow researchers to more easily compare analysis pipelines and build flexible workflows for large-scale behavioural and imaging datasets.

## Two shared frameworks {label="What the Core is doing"}

Two priority developments will be pursued. The first is PoseInterface, a general-purpose framework for running and comparing video analysis pipelines, including pose estimation tools such as LightningPose. The second is the development of a modular multiphoton imaging framework, conceptually analogous to SpikeInterface, which will provide standardized infrastructure for constructing and benchmarking imaging processing pipelines.

These tools will be developed collaboratively and tested on real experimental datasets, with the goal of integrating them into existing neuroscience workflows where appropriate. By building reusable, open-source infrastructure and promoting community contributions, the project aims to reduce duplication across neuroscience software ecosystems and support the development of flexible, interoperable, and maintainable data-processing tools for the broader neuroscience community.
