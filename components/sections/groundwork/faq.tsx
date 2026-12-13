import { FaqAccordion, type FaqItem } from "@/components/ui/faq-accordion"

export type { FaqItem }

export const groundworkFaqItems: FaqItem[] = [
  {
    question: "What is Groundwork?",
    answer:
      "Groundwork is Framework Island's division that builds AI-native infrastructure for founder-led companies, combining proven systems we've already built with custom software for what's missing.",
  },
  {
    question:
      "What's the difference between Second Brain and Company Brain?",
    answer:
      "Second Brain is a personal AI system for an individual's work. Company Brain does the same at an organizational level — capturing your team's conversations, systems, and knowledge into one shared foundation.",
  },
  {
    question: "What's included in a Semi-Custom build?",
    answer:
      "Repeatable AI architectures customized to your workflow: AI-assisted onboarding, conversation intelligence, document intelligence, proactive alerts, revenue follow-up, CRM integration, and more.",
  },
  {
    question: "When do we need Fully Custom instead of Semi-Custom?",
    answer:
      "When your problem doesn't fit an existing architecture — we design and build a bespoke platform around your specific business.",
  },
  {
    question: "How fast can Groundwork implement a system?",
    answer:
      "Because we start with 250+ prebuilt components and 30+ internal frameworks instead of a blank screen, many implementations move from kickoff to deployment in weeks rather than quarters.",
  },
  {
    question: "Who is Groundwork a good fit for?",
    answer:
      "Founder-led companies that are growing quickly, operationally complex, and systems-oriented — looking for leverage, not another disconnected tool.",
  },
  {
    question: "How do I get started?",
    answer:
      "Book a discovery call. We'll start with an audit of your current tools, workflows, and knowledge, then recommend the tier that fits.",
    answerLink: {
      text: "Book a discovery call",
      href: "https://meetings.hubspot.com/jagannathan",
    },
  },
]

type FaqProps = {
  className?: string
}

export function Faq({ className }: FaqProps) {
  return (
    <FaqAccordion
      eyebrow="FAQ"
      heading="Common questions"
      items={groundworkFaqItems}
      className={className}
    />
  )
}
