---
title: Affiliates
description: The IBL Core Affiliate Programme enables us to engage a broader community of scientists while maintaining a sustainable level of support.
# A catalogue (layouts/catalogue.html) of project cards; each affiliate
# uses layouts/project.html. An affiliate that should be a card
# only, with no page of its own, sets build: { render: never }.
layout: catalogue
cards: project
filter:
  noun: affiliate
  groups:
    - { key: region, label: Region }
cascade:
  - target: { kind: page }
    layout: project
    page_kind: project        # what these pages are (helpers/page-kind)
    cta: become-an-affiliate  # the band on every affiliate page
    lab_label: affiliate lab  # above each lab: "The affiliate lab"
cta: become-an-affiliate   # the band, from data/ctas.yaml
---
