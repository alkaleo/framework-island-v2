export type Destination = {
  label: string
  href: string
  description: string
}

export const solutions = {
  label: "Solutions", href: "/solutions",
  description: "Choose where to start. Build software around a process your team repeats, or make its working knowledge easier to find.",
}

export const products = [
  { label: "Software Factory", href: "/solutions/software-factory", description: "Turn a process spread across forms, inboxes and spreadsheets into one application your team can use every day." },
  { label: "Company Brain", href: "/solutions/company-brain", description: "Find the answer to a work question, see the document it came from and know who can resolve a gap." },
] as const

export const areas = [
  {
    visual: "govtech",
    label: "GovTech", href: "/company/focus-areas/govtech",
    description: "Help public service teams follow a request from the first submission to a decision residents can understand.",
    examples: [
      ["Application intake", "Show applicants which documents are missing before a reviewer opens the file."],
      ["Case routing", "Assign requests to the right department and keep the original submission attached."],
      ["Decision history", "Keep a record of the reviewer, the policy they consulted and the explanation sent to the resident."],
    ],
  },
  {
    visual: "insurance",
    label: "Insurance", href: "/company/focus-areas/insurance",
    description: "Give brokers and claims teams a clearer view of submissions, supporting documents and open questions.",
    examples: [
      ["Submission review", "Compare an incoming submission with the information the underwriter needs."],
      ["Claim timelines", "Keep correspondence and evidence in date order so each handler can pick up where the last one stopped."],
      ["Renewal preparation", "Highlight changes since the last renewal and send uncertain details to the broker for review."],
    ],
  },
  {
    visual: "care",
    label: "Elder Care", href: "/company/focus-areas/elder-care",
    description: "Make the daily coordination between care teams, administrators and families easier to follow.",
    examples: [
      ["Shift handoffs", "Carry unfinished administrative tasks into the next shift with a named owner."],
      ["Visit planning", "Give coordinators one view of appointments, transport and staffing changes."],
      ["Family updates", "Let authorized staff review routine updates before sharing them with approved contacts."],
    ],
  },
  {
    visual: "makers",
    label: "Maker Spaces", href: "/company/focus-areas/maker-spaces",
    description: "Connect membership, training and equipment bookings so makers can plan their time in the workshop.",
    examples: [
      ["Member onboarding", "Give new members a clear path from orientation to their first project."],
      ["Equipment booking", "Show available times alongside training requirements and maintenance windows."],
      ["Shared inventory", "Track consumables by station and alert the workshop lead before supplies run out."],
    ],
  },
] as const

export const company = [
  { label: "Studio", href: "/company/studio", description: "Meet the ventures we build together and explore the technology and operating practices they share." },
  { label: "Agency", href: "/company/agency", description: "Work with our team to identify a bottleneck, build a working solution and introduce it into your daily operations." },
  { label: "Focus Areas", href: "/company/focus-areas", description: "Explore how the same design and engineering tools can serve four very different working environments." },
  { label: "Team", href: "/company/team", description: "Meet the people who build our products and work alongside founders and operators." },
  { label: "About Us", href: "/company/about-us", description: "Learn how Framework Island brings venture building and client work together under one roof." },
] as const

export const resources = [
  { label: "Videos", href: "/resources/videos", description: "Product walkthroughs and conversations with the people building our ventures." },
  { label: "Case Studies", href: "/resources/case-studies", description: "See how teams approached a specific business problem and what they built with Groundwork." },
  { label: "Research", href: "/resources/research", description: "Explore the questions behind our studio model and the evidence we look for when testing an idea." },
  { label: "Checklists", href: "/resources/checklists", description: "Use the AI readiness self-audit to identify a workflow, its owner and the information a pilot will need." },
  { label: "Blogs", href: "/resources/blog", description: "Read the team’s notes on building companies and designing AI tools for everyday work." },
  { label: "Newsletters", href: "/resources/newsletters", description: "Catch up on FilterFM, our newsletter on AI, technology and the choices facing founders." },
] as const

export const groups = [
  { label: solutions.label, href: solutions.href, items: [{ ...solutions, label: "Overview" }, ...products] },
  { label: "Company", href: "/company", items: company },
  { label: "Resources", href: "/resources", items: resources },
]

export const sections = [solutions, ...products, ...company, ...areas, ...resources]
export const home = { label: "Home", href: "/" }
export const contact = { label: "Contact us", href: "/contact" }
