import type { Collection } from "./editorial"

export type Draft = {
  title: string
  description?: string
  heading?: string
  section?: Collection
  cta?: {title:string; body:string; href:string; label:string}
}

export const drafts: Record<string, Draft> = {
  "/solutions": {
    "title": "Two ways to build with AI.",
    "description": "Explore how we approach software delivery and how we give AI useful company context.",
    "heading": "Explore our solutions",
    "cta": {
      "title": "Not sure where to start?",
      "body": "Tell us about the work you’re trying to improve.",
      "href": "/contact",
      "label": "Contact us"
    }
  },
  "/contact": {
    "title": "Tell us what you’re working on.",
    "description": "Whether you’re building a company or improving how an existing team works, start with the problem."
  },
  "/company": {
    "title": "A studio built to build companies.",
    "description": "Get to know the studio and agency, the areas we focus on, and the people behind the work.",
    "heading": "Explore Framework Island",
    "cta": {
      "title": "Have a problem worth solving?",
      "body": "Tell us about the industry you know and what you’d change.",
      "href": "/contact",
      "label": "Contact us"
    }
  },
  "/company/studio": {
    "title": "Build a software company with us.",
    "description": "You bring a problem you know firsthand and a market you understand. We bring the engineers, reusable software, and launch support.",
    "section": {
      "title": "How a studio partnership takes shape",
      "items": [
        {
          "title": "Bring the industry insight",
          "body": "Show us who has the problem and where current tools fall short."
        },
        {
          "title": "Define a first product",
          "body": "Narrow the idea to the smallest useful workflow."
        },
        {
          "title": "Build and learn together",
          "body": "Put the product in front of potential customers and use their feedback."
        }
      ]
    },
    "cta": {
      "title": "Bring us a problem you know well.",
      "body": "The first conversation starts with the problem, not a pitch deck.",
      "href": "/contact",
      "label": "Contact us"
    }
  },
  "/company/agency": {
    "title": "Product engineering for existing businesses.",
    "section": {
      "title": "Where we can start",
      "items": [
        {
          "title": "New product",
          "body": "Turn a product idea into a first release people can use."
        },
        {
          "title": "Existing product",
          "body": "Focus on a part of the product that needs to work better."
        },
        {
          "title": "Internal workflow",
          "body": "Build around work your team repeats or handles manually today."
        }
      ]
    },
    "cta": {
      "title": "Tell us about your project.",
      "body": "What are you trying to build, and who needs it?",
      "href": "/contact",
      "label": "Contact us"
    }
  },
  "/company/focus-areas": {
    "title": "Where we focus our work.",
    "heading": "Focus areas",
    "cta": {
      "title": "Know one of these areas firsthand?",
      "body": "Tell us about the problem and how people handle it today.",
      "href": "/contact",
      "label": "Contact us"
    }
  },
  "/company/team": {
    "title": "The people behind the work.",
    "cta": {
      "title": "Get to know the studio.",
      "body": "Learn what Framework Island does and how the partnership works.",
      "href": "/company/about-us",
      "label": "About us"
    }
  },
  "/company/about-us": {
    "title": "One foundation, multiple companies.",
    "description": "Framework Island is a venture studio that builds software companies with industry experts.",
    "section": {
      "title": "What each partner brings",
      "items": [
        {
          "title": "You know the market.",
          "body": "You bring a problem you know firsthand and a market you understand."
        },
        {
          "title": "We build with you.",
          "body": "We bring the engineers, reusable software, and launch support to build a business around it."
        }
      ]
    },
    "cta": {
      "title": "Meet the people behind the work.",
      "body": "See the team behind Framework Island.",
      "href": "/company/team",
      "label": "Team"
    }
  },
  "/resources": {
    "title": "Learn how teams become AI native.",
    "description": "Guides for teams building AI into how they work. Browse the library by format or start with a featured field guide.",
    "heading": "Browse the library"
  },
  "/resources/videos": {
    "title": "Watch walkthroughs and demos."
  },
  "/resources/case-studies": {
    "title": "The work behind the outcomes.",
    "description": "Explore the problems that motivated Framework Island projects and the software built around them."
  },
  "/resources/research": {
    "title": "Research and field notes."
  },
  "/resources/checklists": {
    "title": "Practical steps for your team."
  },
  "/resources/blog": {
    "title": "Notes on what we’re building."
  },
  "/resources/newsletters": {
    "title": "News and notes from Framework Island."
  }
}
