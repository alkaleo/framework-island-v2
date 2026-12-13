import { FaqAccordion, type FaqItem } from "@/components/ui/faq-accordion"

export type { FaqItem }

export const homeFaqItems: FaqItem[] = [
  {
    question: "What is Framework Island?",
    answer:
      "Framework Island is a modern venture studio that creates and scales AI-powered companies on a shared foundation of technology, frameworks, and culture. We partner with people who have spent decades becoming experts in their industry and help turn that expertise into a durable software company.",
  },
  {
    question:
      "How is Framework Island different from a venture studio, accelerator, or VC fund?",
    answer:
      "Framework Island isn't exactly a traditional agency, a traditional venture studio, or a traditional fund — it borrows from all three. A traditional agency generates cash and operating infrastructure but usually creates no long-term equity value. A traditional venture studio creates equity but can take years before that equity becomes meaningful. A traditional fund gives portfolio exposure but far less control over what gets built. Framework Island combines services-driven cash flow and reusable infrastructure with venture building that converts those capabilities into equity.",
  },
  {
    question: "What equity does Framework Island take in a venture?",
    answer:
      "Depending on the venture, Framework Island takes 5%-49% equity, in exchange for funding or subsidizing the product, technology, and business-development infrastructure needed to get the company off the ground.",
  },
  {
    question: "Who does Framework Island work with?",
    answer:
      "Framework Island partners with founder-led companies that are growing quickly, operationally complex, and systems-oriented — looking for leverage rather than another disconnected tool.",
  },
  {
    question: "How fast can Framework Island help a company launch or scale?",
    answer:
      "Framework Island's Groundwork platform has 250+ prebuilt components and 30+ internal frameworks, so many implementations can move from kickoff to deployment in weeks rather than quarters, reducing the operational risk of building critical systems from scratch.",
  },
  {
    question: "What happens once a venture is established?",
    answer:
      "Our first milestone for each venture is reaching roughly $1M ARR with strong retention and continued growth. From there, the company builds its own full-time team and Framework Island transfers more decision-making to that team over time, eventually becoming unnecessary to day-to-day operations.",
  },
  {
    question: "What does a venture get in return for equity?",
    answer:
      "In exchange for the 5%-49% equity Framework Island takes, we fund or subsidize the product, technology, and business-development infrastructure it takes to get the company off the ground — plus access to 250+ prebuilt components, 30+ internal frameworks, and the AI-native systems we've already built.",
  },
  {
    question: "What types of companies do we build?",
    answer:
      "We build AI-native software companies with founder-led, operationally complex businesses — people who've spent years becoming genuine experts in their industry and are ready to turn that expertise into a durable software company.",
  },
  {
    question: "What kinds of problems do our ventures solve?",
    answer:
      "The operational problems that come from growing fast: knowledge trapped in people instead of systems, manual coordination that doesn't scale, and software built only for humans instead of for humans and AI working together.",
  },
  {
    question: "What is our mission statement?",
    answer:
      "Framework Island's mission is to build and scale companies on a shared platform of technology, operating systems, and AI infrastructure.",
  },
  {
    question: "Why is our business model special?",
    answer:
      "It borrows the strengths of three different models and leaves their weaknesses behind: services fund the work, venture-building turns it into equity, and a portfolio of ventures means no single company has to carry the whole outcome. That combination lets us build AI-native capabilities once and reuse them across every company we touch — something a pure agency, studio, or fund can't do on its own.",
  },
]

type FaqProps = {
  className?: string
}

export function Faq({ className }: FaqProps) {
  return <FaqAccordion items={homeFaqItems} className={className} />
}
