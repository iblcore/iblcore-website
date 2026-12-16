---
title: Breathing from video
description: Decoding breathing from orofacial video, to add a new physiological signal to the IBL's brain-wide dataset.
card_title: Gonzalez-Cavelli collaboration   # the title on its card in Partner projects
weight: 3
status: ongoing
project_type: partner
cohort: cohort-1
modality: [behavior, video]
labs:
  # The name of Joaquin Gonzalez's group is not in the old data: to confirm.
  - name: Gonzalez group
    institution: NYU Grossman School of Medicine
    locations:
      - { city: New York, country: United States, region: north-america, latitude: 40.7128, longitude: -74.006 }
    people:
      - { person: joaquin-gonzalez, lead: true }
  - name: Sleep Neurobiology Research Group
    institution: Universidad de la República, Uruguay
    locations:
      - { city: Montevideo, country: Uruguay, region: south-america, latitude: -34.9011, longitude: -56.1645 }
    summary: The group studies sleep and consciousness, including how brain state and nasal respiration shape sensory processing, memory-related networks and brain-wide activity.
    links:
      - { label: Faculty of Medicine website, url: "https://www.fmed.edu.uy/" }
      - { label: Open neuroscience in Uruguay, url: "https://www.thetransmitter.org/open-neuroscience/the-promise-of-open-neuroscience-for-latin-america/" }
    people:
      - { person: matias-cavelli, lead: true }
      - { person: diego-serantes }
      - { person: juan-castro }
      - { person: andrew-liao }
      - { person: anttonela-garcia }
      - { person: tiziana-romani }
      - { person: diego-gallo }
---

## Can breathing be read from video of the face? {label="What the lab is asking"}

This project aims to investigate the role of breathing rhythms in behavior and brain activity by integrating respiration measurements into the standardized decision-making task of the International Brain Laboratory (IBL). Breathing is increasingly recognized as an important physiological signal that can coordinate neural activity across brain regions and influence sensory processing, cognition and decision-making. The project will develop computational methods to decode respiration directly from orofacial video recordings collected during behavior. By combining ground-truth breathing measurements with high-resolution behavioral video, the team will train and validate models capable of reconstructing breathing signals from video features. If successful, this approach would enable respiration to be inferred from existing video recordings, potentially adding a new physiological dimension to the IBL brain-wide dataset.

## A rig, video pipelines and data standards {label="What the IBL Core is doing"}

The IBL Core will support the project by providing consultation on the design of an IBL-compatible behavioral rig incorporating respiration measurements, guidance on video analysis and pose-tracking pipelines, and advice on data organization compatible with IBL data standards. The collaboration will also support the development of scalable pipelines for video processing and data synchronization. In later stages, the breathing-decoding model may be deployed on IBL datasets to explore how respiration relates to behavior and brain-wide neural activity, while the Cavelli laboratory will develop and validate the decoding algorithms and generate the experimental datasets.
