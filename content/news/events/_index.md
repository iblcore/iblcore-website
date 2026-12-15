---
title: Events
description: Courses, hackathons, workshops and meetings we run or co-organize.
layout: catalogue
data: events        # items from data/events.yaml, newest first, not pages
cards: event
wide: true
filter:
  noun: event
  groups:
    - { key: when, label: When, values: [Upcoming, Past] }   # set by assets/js/when.js: not over yet, then over (either may be renamed)
    - { key: event-format, label: Format }
    - { key: event-type, label: Type }
cta: run-an-event
---
