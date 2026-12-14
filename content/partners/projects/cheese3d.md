---
title: Cheese3D facial tracking
description: Linking 3D facial movement with brain-wide neural activity, by bringing the Cheese3D tracking system into the IBL ecosystem.
weight: 4
status: ongoing
project_type: partner
cohort: cohort-1
started: 2026-03-01
modality: [neuropixels, video]
labs:
  - name: Hou Lab
    institution: Cold Spring Harbor Laboratory
    locations:
      - { city: Cold Spring Harbor, country: United States, region: north-america, latitude: 40.8715, longitude: -73.4568 }
    summary: The Hou Lab studies how the brain controls movement and behaviour, with a particular interest in facial movement and emotional expression. It combines quantitative behaviour, electrophysiology and computer vision to connect face-wide kinematics with neural activity.
    links:
      - { label: Lab website, url: "https://www.houlab.org/" }
      - { label: CSHL profile, url: "https://www.cshl.edu/research/faculty-staff/helen-hou/" }
    people:
      - { person: helen-hou, lead: true }
      - { person: linghua-zhang }
      - { person: diana-naglic }
      - { person: kyle-daruwalla }
---

## What does the face reveal about activity in the brain? {label="The question"}

This project aims to link detailed facial biomechanics with brain-wide neural activity by integrating the Cheese3D multiview facial tracking system with the International Brain Laboratory (IBL) ecosystem. Cheese3D is a high-speed, multi-camera system that reconstructs three-dimensional facial kinematics of head-fixed mice with micron-scale precision across multiple anatomical landmarks, including the eyes, ears, whisker pad, and jaw. By capturing coordinated motion across the face, the system provides a rich behavioral readout that can reflect internal states and neural activity. The project will combine these multiview facial recordings with electrophysiology to investigate how facial muscle dynamics relate to neural population activity across distributed motor and limbic circuits.

## Machine learning and IBL infrastructure for Cheese3D {label="What the Core is doing"}

The collaboration with the IBL Core will focus on integrating Cheese3D with modern machine-learning approaches and IBL data infrastructure. This includes training multiview pose estimation models using LightningPose, applying self-supervised video representation learning through the BEAST framework, and linking facial movement embeddings with Neuropixels recordings. Together, these efforts aim to create a scalable pipeline for multiview facial tracking and neural decoding, enabling researchers to infer internal state and neural activity from facial movement patterns. The resulting datasets, models, and analysis tools will be released as open-source resources to support broader use within the neuroscience community.
