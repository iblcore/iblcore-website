---
title: "Home"
description: "International Brain Laboratory Core: open data, tools and expertise for brain-wide neuroscience."

hero:
  label: "International Brain Laboratory"
  title: "Advancing neuroscience through open, collaborative research"
  description: "The **International Brain Laboratory Core** (IBL Core) is a nonprofit research organization that makes brain-wide neuroscience accessible to the global scientific community. We provide standardized datasets, reproducible tools and collaborative infrastructure, removing barriers to understanding how neural circuits encode behavior."
  buttons:
    - text: "Browse resources"
      url: "/resources/"
    - text: "Collaborate with us"
      url: "/partners/"
  image:
    src: "images/brainwide-map-hero.mp4"
    alt: "A translucent mouse brain turning slowly, with neurons recorded in the Brain-wide Map lighting up across its regions"

what_we_do:
  label: "What we do"
  title: "Data, tools and expertise"
  description: "Everything the IBL has built is openly available, and our team can help you use it."
  link: { text: "Explore our resources", url: "/resources/" }
  cards:
    - title: "Open datasets"
      description: "Standardized datasets, free to download and reuse."
      url: "/resources/datasets/"
      icon: "database"
    - title: "Open tools"
      description: "Open-source tools developed and adopted by the IBL."
      url: "/resources/tools/"
      icon: "code"
    - title: "Working with labs"
      description: "Our engineers and scientists support labs, from rig setup to analysis."
      url: "/partners/"
      icon: "people"
    - title: "Events and courses"
      description: "Courses, workshops and hackathons that teach the IBL's data and methods."
      url: "/news/events/"
      icon: "graduation-cap"

research:
  label: "What we study"
  title: "Research projects"
  description: "The scientific questions that motivate our work."
  link: { text: "Explore our research", url: "/research/" }
  # The three themes, by id in data/priorities.yaml (their short text)
  items: [brain-in-context, internal-models, real-world-relevance]

story:
  label: "Who we are"
  title: "Our story"
  description: "From a new model for neuroscience to a team that supports labs worldwide."
  link: { text: "More about the IBL Core", url: "/about/" }
  # The milestones: data/milestones.yaml

# The newest news items and papers together (data/news.yaml,
# data/papers.json); count is how many of each, so 1 shows one news
# item and one paper
news:
  label: "What's new"
  title: "Latest news and events"
  description: "Our latest announcements and papers."
  link: { text: "View all news and events", url: "/news/" }
  count: 1

funders:
  label: "Who funds us"
  title: "Supported by"
  description: "The IBL Core is funded by these organizations."
  link: { text: "About our funding", url: "/about/funding/" }
---
