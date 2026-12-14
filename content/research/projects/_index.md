---
title: Projects
description: IBL's own projects and the partner projects we support, each tagged by type and status.
# A catalogue (layouts/catalogue.html) of research cards. Every project in
# this folder uses layouts/project.html. The partner projects are listed
# from their own folder (include), not copied.
layout: catalogue
cards: research
stacked: true
include: [/partners/projects]
filter:
  noun: project
  groups:
    - { key: project-type, label: Project type }
    - { key: status, label: Status }
    - { key: modality, label: Modality }
cascade:
  - target: { kind: page }
    layout: project
    page_kind: project        # what these pages are (helpers/page-kind)
    cta: build-on-this-work   # the band on every project page
cta: build-on-this-work   # the band, from data/ctas.yaml
---
