---
title: Partner projects
description: Partner projects reflect collaborations developed through the IBL Core model, extending our tools and expertise to external groups.
# A catalogue (layouts/catalogue.html) of project cards; every project in
# the folder uses layouts/project.html.
layout: catalogue
cards: project
filter:
  noun: project
  groups:
    - { key: region, label: Region }
cascade:
  - target: { kind: page }
    layout: project
    page_kind: project        # what these pages are (helpers/page-kind)
    cta: become-a-partner     # the band on every project page
    lab_label: partner lab    # above each lab: "The partner lab"
cta: become-a-partner   # the band, from data/ctas.yaml
---
