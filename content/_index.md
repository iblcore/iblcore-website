---
title: "Home"
description: "International Brain Laboratory Core: open data, tools and expertise for brain-wide neuroscience."

# Wording is from the home page mockup and still to be agreed.
hero:
  label: "International Brain Laboratory"
  title: "Advancing neuroscience through open, collaborative research"
  description: "The **International Brain Laboratory Core** (IBL Core) is a non-profit research organisation that makes brain-wide neuroscience accessible to the global scientific community. We provide standardized datasets, reproducible tools, and collaborative infrastructure, removing barriers to understanding how neural circuits encode behavior."
  buttons:
    - text: "Browse resources"
      url: "/resources/"
    - text: "Collaborate with us"
      url: "/partners/"
  image:
    src: "images/brainwide-map-insertions.jpg"
    alt: "Neuropixels probe insertions from the Brain-wide Map, drawn as orange lines through a translucent mouse brain"

what_we_do:
  label: "What we do"
  title: "Data, tools and expertise"
  description: "Everything IBL built is open, and our team can help you use it."
  link: { text: "Collaborate with us", url: "/partners/" }
  cards:
    - title: "Open datasets"
      description: "Standardised datasets, led by the Brain-wide Map, free to download and reuse."
      url: "/resources/datasets/"
      icon: "database"
    - title: "Open software"
      description: "The open-source tools behind IBL's data, from spike sorting and pose estimation to data access."
      url: "/resources/tools/"
      icon: "code"
    - title: "Working with labs"
      description: "Our engineers and scientists help your lab with anything from rig setup to analysis at scale."
      url: "/partners/"
      icon: "people"
    - title: "Events and courses"
      description: "Courses, workshops and hackathons that teach IBL's data and methods to students and researchers."
      url: "/news/events/"
      icon: "graduation-cap"

research:
  label: "Research"
  title: "What we study"
  description: "The scientific questions behind our work, from IBL's priorities for 2026 to 2029."
  link: { text: "Explore our research", url: "/research/" }
  # The three themes, by id in data/priorities.yaml (their short text)
  items: [brain-in-context, internal-models, real-world-relevance]

story:
  label: "About"
  title: "Our story"
  description: "From a new model for neuroscience to a team that supports labs worldwide."
  link: { text: "More about IBL Core", url: "/about/" }
  # The milestones: data/milestones.yaml

# The newest news items and papers together (data/news.yaml,
# data/papers.json)
news:
  label: "Latest"
  title: "News and publications"
  description: "Announcements, papers, courses and hackathons."
  link: { text: "View all news and events", url: "/news/" }
  count: 2

funders:
  label: "Our funders"
  title: "Supported by"
  description: "IBL Core is funded by these foundations and agencies."
  link: { text: "About our funding", url: "/about/funding/" }
---
