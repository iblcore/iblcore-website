---
title: A foundation model of primate movement
description: A foundation model of macaque behavior that captures the biomechanics and neural control of complex movement.
card_title: Tolias-Cotton collaboration   # the title on its card in Partner projects
weight: 7
status: ongoing
project_type: partner
cohort: cohort-1
modality: [behavior, video]
labs:
  - name: Tolias Lab
    institution: Stanford University
    locations:
      - { city: Stanford, country: United States, region: north-america, latitude: 37.4275, longitude: -122.1697 }
    summary: The Tolias Lab links systems neuroscience with machine learning and NeuroAI.
    links:
      - { label: Lab website, url: "https://toliaslab.org/" }
    people:
      - { person: andreas-tolias, lead: true }
  - name: Cotton Lab
    institution: Shirley Ryan AbilityLab and Northwestern University
    locations:
      - { city: Chicago, country: United States, region: north-america, latitude: 41.8781, longitude: -87.6298 }
    summary: The Cotton Lab develops scalable sensing, computer-vision and biomechanical tools for measuring movement and rehabilitation.
    links:
      - { label: Shirley Ryan AbilityLab profile, url: "https://www.sralab.org/researchers/r-james-cotton-md-phd" }
    people:
      - { person: james-cotton, lead: true }
---

## Can a model capture how a primate moves? {label="What the lab is asking"}

This project aims to develop a foundation model of primate behavior that captures the biomechanics and neural control of complex movements. Using multiview video recordings of macaques performing dexterous tasks, the project will build models that reconstruct detailed limb kinematics and infer underlying biomechanical states such as joint angles and muscle dynamics. By combining multiview pose estimation with biomechanical modeling and simulation, the project seeks to generate anatomically meaningful representations of movement that go beyond conventional keypoint tracking. These models will support the study of naturalistic motor behavior and provide a framework for linking detailed movement dynamics with neural activity.

## Pose estimation and benchmarks {label="What the IBL Core is doing"}

The collaboration with the IBL Core will focus on developing robust multiview pose estimation pipelines, integrating biomechanical constraints into model training and establishing evaluation benchmarks for behavioral foundation models. The project will also explore how different behavioral representations, such as kinematic trajectories or muscle-driven simulations, relate to neural activity. The resulting tools, models and analysis pipelines will be released as open-source resources to support the broader neuroscience community and advance the study of complex motor behavior in primates.
