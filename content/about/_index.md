---
title: About IBL Core
description: "Who we are, where we came from and where we are going: meet the team, read our history and priorities, and see how the Core is run, funded and staffed."
layout: landing   # layouts/about/landing.html. Wording from the mockup (AboutLandingSections).
team:
  label: Team
  title: Our team
  description: Research software engineers, data scientists and scientific staff, guided by a board of principal investigators.
  link: { text: Meet the full team, url: /about/team/ }
  count: 6   # how many staff faces, in data/people.yaml order (those with a photo); then every PI
# The milestones: data/milestones.yaml (also on the home page)
history:
  label: History
  title: From IBL to IBL Core
  description: A decade of building neuroscience as one large, open collaboration.
  link: { text: Read our history, url: /about/history/ }
priorities:
  label: Strategic priorities
  title: Our direction for 2026 to 2029
  description: The scientific themes, methods and values that guide our work.
  link: { text: Read the priorities, url: /about/strategic-priorities/ }
  # The three themes, by id in data/priorities.yaml (their short text)
  items: [brain-in-context, internal-models, real-world-relevance]
# Side by side, each a header with its link
pages:
  - label: Governance
    title: How we are run
    description: An independent Scientific Advisory Board advises the Core, and our policies are public.
    link: { text: Governance and policies, url: /about/governance/ }
  - label: Funding
    title: Who supports us
    description: Simons Foundation International funds IBL Core through 2030.
    link: { text: Funding and support, url: /about/funding/ }
  - label: Careers
    title: Join the team
    description: We hire people who want to build open tools for neuroscience.
    link: { text: See open roles, url: /about/careers/ }
cta: questions   # the band, from data/ctas.yaml
---
