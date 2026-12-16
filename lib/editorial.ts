export type Collection = {
  title: string
  items: { title: string; body: string }[]
}

export const factory = {
  "intro": {
    "title": "What teams bring us",
    "items": [
      {
        "title": "A product to build",
        "body": "You have the idea and the customers. You need an engineering team that can start this month."
      },
      {
        "title": "A backlog your team cannot get through",
        "body": "Your engineers are busy. Our engineers and agents pick up tasks in the same system, under the same review rules."
      },
      {
        "title": "AI coding tools with no shared process",
        "body": "Each engineer has an AI assistant, and each assistant works alone. You want one process that all of them follow."
      }
    ]
  },
  "steps": {
    "title": "How Software Factory works",
    "items": [
      {
        "title": "Requirements in plain language",
        "body": "Anyone on your team writes what they need. Requests from client calls and emails arrive from company brain with the source attached."
      },
      {
        "title": "A technical plan that engineers approve",
        "body": "Each requirement becomes a design: what will be built, how, and what it touches. An engineer from your team or ours signs off before work starts."
      },
      {
        "title": "Tasks for people and their agents",
        "body": "The plan is split into tasks. Each task opens in the engineer's own tool, such as Claude Code or Codex, with its requirement, design, and related decisions attached."
      },
      {
        "title": "Review and release with a person in charge",
        "body": "Agents write and test. A person approves each merge and each release. Every change links back to its task and requirement."
      },
      {
        "title": "Feedback becomes the next requirement",
        "body": "Bug reports and user requests come back into the same system and are sorted into new work."
      }
    ]
  },
  "together": {
    "title": "How we work together",
    "items": [
      {
        "title": "Start with one project",
        "body": "Pick one product, feature, or backlog. We set up your company brain and Software Factory around it."
      },
      {
        "title": "Build side by side",
        "body": "Your team sees every requirement, task, and change as it happens. Your engineers and ours take tasks from the same list."
      },
      {
        "title": "Take over as much as you want",
        "body": "Keep us on, hand more to your own team, or run it yourselves. The code, the context, and the record of decisions stay with you."
      }
    ]
  },
  "difference": {
    "title": "How we're different",
    "items": [
      {
        "title": "Both teams work in one system",
        "body": "You are not waiting for a weekly status call to learn where the project stands. You see the same board our engineers see."
      },
      {
        "title": "Requirements start from what was said and decided",
        "body": "Software Factory runs on company brain, so a task can be traced to the meeting or message where the need came up."
      },
      {
        "title": "Each team uses the AI tools it prefers",
        "body": "Your team and ours can use different assistants and different models. The process and the context are shared."
      },
      {
        "title": "Access is controlled per person and per agent",
        "body": "Our engineers and agents see the project you bring us and nothing else in your company brain."
      },
      {
        "title": "You keep everything",
        "body": "Your code, your requirements, and your decision history are yours when the engagement ends."
      }
    ]
  },
  "faq": [
    {
      "question": "How is this different from a coding assistant?",
      "answer": "A coding assistant helps one person write code. Software Factory connects requests, plans, reviews, and releases across both teams."
    },
    {
      "question": "Can we use Software Factory without your engineers?",
      "answer": "You can take over delivery with your team. We start by setting up a shared project together."
    },
    {
      "question": "Who owns the code and the context?",
      "answer": "You keep the code, requirements, and decision history when the engagement ends."
    },
    {
      "question": "How long does a first project take?",
      "answer": "The timeline depends on the first feature, the systems it touches, and who needs to review it. Bring a specific example to the discovery call."
    },
    {
      "question": "How is it priced?",
      "answer": "Tell us which work your team will own and where you need engineers. We can then discuss scope and cost."
    },
    {
      "question": "Where is it hosted?",
      "answer": "Bring your infrastructure and data residency requirements to the discovery call so we can confirm hosting options for your project."
    }
  ],
  "title": "Your team and ours,",
  "accent": "building software on one platform",
  "description": "Software Factory is one place to plan, build, and ship software with AI. Your people work with their AI tools. Our engineers work with ours. Everyone works from the same requirements, tasks, and decisions, and it all runs on your company brain."
}

export const brain = {
  "intro": {
    "title": "More than a data dump",
    "items": [
      {
        "title": "Company Brain is not a place to dump all your company data and let the AI figure it out.",
        "body": "A meeting, task, or email comes in as evidence. It becomes company knowledge after it is tied to a client, a project, and the people involved, and someone on your team confirms it."
      },
      {
        "title": "Company Brain is not a search box over your files.",
        "body": "It keeps decisions, commitments, facts, and positions as separate records. It knows which decision replaced an older one and where two sources disagree."
      },
      {
        "title": "Company Brain is not one shared pool that everyone can see.",
        "body": "Each person and each agent gets only what they are permitted to see. Personal notes stay private unless the owner shares them."
      },
      {
        "title": "Company Brain is not another chat app.",
        "body": "Your team keeps working in Claude, Codex, and the other tools they already have. Company Brain supplies the context."
      },
      {
        "title": "Company Brain is not tied to one AI model.",
        "body": "When you switch models, your context comes with you."
      }
    ]
  },
  "steps": {
    "title": "How Company Brain works",
    "items": [
      {
        "title": "Connect the tools where work happens",
        "body": "Meetings, tasks, and email. Connections are read-only. Company Brain never sends, edits, or deletes anything in your tools."
      },
      {
        "title": "Confirm what it found",
        "body": "For each new meeting, company brain suggests the client, project, and people it belongs to. You review and confirm in one click."
      },
      {
        "title": "It keeps the record current",
        "body": "Decisions, commitments, and facts are linked to the exact meeting moment, task, or message they came from. When something changes, the old version is kept and the current one is marked."
      },
      {
        "title": "Ask from the AI you already use",
        "body": "Your people and agents can ask what changed, what was decided, who owes what, and where sources conflict. Each answer shows where it came from."
      }
    ]
  },
  "difference": {
    "title": "How we're different",
    "items": [
      {
        "title": "Permissions apply before the AI reads anything",
        "body": "Information a person cannot see is removed before an answer is built, so it cannot shape the answer."
      },
      {
        "title": "Every answer shows its source",
        "body": "One click on \"Why?\" takes you from the answer to the meeting, task, or message behind it."
      },
      {
        "title": "Your vocabulary, your structure",
        "body": "Define your own record types, terms, and relationships. This layer is private to your company, and it is the part competitors cannot copy."
      },
      {
        "title": "Clients and teams stay separate",
        "body": "Each client gets its own portal and its own isolated storage. One client never sees another's work."
      },
      {
        "title": "Two brains can share an answer without sharing their records",
        "body": "A partner's company brain can send yours an approved answer. It arrives labeled with where it came from, and neither side opens its records to the other."
      }
    ]
  },
  "title": "Your company's context.",
  "accent": "Yours to keep.",
  "description": "Company Brain connects to the frontier AI your team already uses. It gives your people and your AI agents the same context for their work, and it protects your true moat."
}

export const homeContent = {
  "title": "We build technology companies",
  "accent": "with industry experts.",
  "description": "You bring the problem and decades of operating knowledge. We bring the engineers, tech infrastructure, and support to build a business around it.",
  "faq": [
    {
      "question": "What is Framework Island?",
      "answer": "Framework Island builds technology companies with industry experts and develops software for existing businesses."
    },
    {
      "question": "What is the studio model?",
      "answer": "You bring a problem you know firsthand. We work with you to test demand, build a first product, and launch the company."
    },
    {
      "question": "What is the agency model?",
      "answer": "Our engineers join your team to develop a product or improve a workflow in your existing business."
    },
    {
      "question": "Do we build any type of technology?",
      "answer": "We focus on software and AI for specific business problems. Our focus areas include GovTech, insurance, elder care, and maker spaces."
    },
    {
      "question": "Who do we work with?",
      "answer": "We work with industry experts who want to start a company and teams that need help delivering software."
    },
    {
      "question": "How fast can Framework Island launch a company?",
      "answer": "The first milestone is testing a useful workflow with potential customers. Their feedback and the scope of the product shape the launch date."
    },
    {
      "question": "Does Framework Island work with existing companies?",
      "answer": "Yes. Our agency can start with one product, feature, or backlog alongside your engineers."
    }
  ]
}

export const guides = [
  { title: "Company Brain 101", body: "How to organize company knowledge so AI has useful context.", href: "/solutions/company-brain#process", art: "brain" },
  { title: "Harness engineering 101", body: "How to guide, review, and test AI work in a shared workflow.", href: "/solutions/software-factory#process", art: "factory" },
  { title: "AI readiness checklist", body: "Identify a workflow, its owner, and the information a pilot will need.", href: "/resources/checklists", art: "orbit" },
] as const

export const partners = [
  { name: "Skywolf", industry: "Legislative tracking", body: "Policy teams follow bills, committees, and votes in one place.", image: "/images/ventures/skywolf/skywolf-1.webp", href: "https://skywolf.ai/" },
  { name: "TradeJoy", industry: "Trade associations", body: "An operating system for the teams running trade associations.", image: "/images/ventures/tradejoy/tradejoy-1.webp", href: "https://tradejoy.ai/" },
]
