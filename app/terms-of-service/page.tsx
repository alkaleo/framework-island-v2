import type { Metadata } from "next"
import { Footer } from "@/components/blocks/footer"
import { FooterBottom } from "@/components/blocks/footer-bottom"
import { InnerPageHero } from "@/components/blocks/inner-page-hero"
import { Navigation } from "@/components/blocks/navigation"
import { LegalContent } from "@/components/sections/legal/legal-content"

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service and Privacy Policy for Framework Island — venture studio building AI-powered companies.",
}

const termsIntro = [
  "Welcome to Framework Island (\"Framework Island,\" \"we,\" \"our,\" or \"us\"). By accessing or using our website, services, products, software, or communications (collectively, the \"Services\"), you agree to these Terms of Service (\"Terms\").",
  "If you do not agree to these Terms, please do not use our Services.",
]

const termsSections = [
  {
    title: "1. Acceptance of Terms",
    paragraphs: [
      "By accessing or using frameworkisland.com or any of our Services, you acknowledge that you have read, understood, and agree to be bound by these Terms. These Terms constitute a legally binding agreement between you and Framework Island LLC, a Washington limited liability company.",
      "If you are using our Services on behalf of an organization, you represent and warrant that you have the authority to bind that organization to these Terms.",
    ],
  },
  {
    title: "2. Use of the Website",
    paragraphs: [
      "Framework Island is a venture studio that builds AI-powered companies. Our website provides information about our services, portfolio, and team. You agree to use our website and Services only for lawful purposes and in accordance with these Terms.",
      "You agree not to:",
    ],
    bullets: [
      "Use the Services in any way that violates applicable laws or regulations",
      "Attempt to gain unauthorized access to any portion of the Services or related systems",
      "Interfere with or disrupt the integrity or performance of the Services",
      "Use automated tools to scrape, crawl, or extract data from our website without permission",
      "Impersonate any person or entity or misrepresent your affiliation",
    ],
  },
  {
    title: "3. Services",
    paragraphs: ["Framework Island may provide:"],
    bullets: [
      "Product development and engineering services",
      "AI implementation and operational systems",
      "Revenue and business operations support",
      "Consulting and strategic advisory services",
      "Venture studio and startup incubation services",
      "Access to proprietary software, platforms, or tooling",
    ],
    afterBullets: [
      "Specific project scopes, deliverables, equity arrangements, and fee structures are governed by separate written agreements.",
    ],
  },
  {
    title: "4. Intellectual Property",
    paragraphs: [
      "All content on this website — including text, graphics, logos, design, software, and documentation — is the property of Framework Island LLC or its licensors and is protected by intellectual property laws.",
      "Unless otherwise agreed in writing:",
    ],
    bullets: [
      "Framework Island retains ownership of its proprietary systems, frameworks, software, tooling, methodologies, and pre-existing intellectual property",
      "Clients and portfolio companies retain ownership of their respective trademarks, content, and business assets",
      "Any jointly developed intellectual property shall be governed by the applicable project agreement",
    ],
    afterBullets: [
      "You may not reproduce, distribute, reverse engineer, or exploit any portion of the Services without prior written consent.",
    ],
  },
  {
    title: "5. Limitation of Liability",
    paragraphs: [
      "To the fullest extent permitted by law, Framework Island shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of or inability to use the Services.",
      "This includes but is not limited to:",
    ],
    bullets: [
      "Business interruption or lost profits",
      "Data loss or corruption",
      "Investment or revenue outcomes",
      "Third-party actions or integrations",
      "Service interruptions or downtime",
    ],
    afterBullets: [
      "Our Services are provided on an \"as is\" and \"as available\" basis without warranties of any kind, either express or implied. Our total liability under these Terms shall not exceed the amount paid to Framework Island for Services within the preceding 12 months.",
    ],
  },
  {
    title: "6. Privacy & Data Collection",
    paragraphs: [
      "This section describes how we collect, use, and protect your information when you use our Services. By using our website, you consent to the data practices described below.",
    ],
    groups: [
      {
        title: "Information We Collect",
        paragraphs: ["We collect information in two ways:"],
        bullets: [
          "Information you provide directly — such as your name, email address, company name, and project details when you submit forms or contact us",
          "Information collected automatically — such as your IP address, browser type, device information, pages visited, referral URLs, and interaction data",
        ],
      },
      {
        title: "How We Use Your Information",
        paragraphs: ["We use collected information to:"],
        bullets: [
          "Respond to inquiries and communicate with you",
          "Improve our website and Services",
          "Analyze usage patterns and website performance",
          "Send relevant updates and communications (with your consent)",
          "Comply with legal obligations",
        ],
      },
      {
        title: "Data Sharing",
        paragraphs: [
          "We do not sell your personal information. We may share information with service providers that support our operations, when required by law, or in connection with a business transaction such as a merger or acquisition.",
        ],
      },
      {
        title: "Data Retention & Security",
        paragraphs: [
          "We retain information only as long as reasonably necessary for operational and legal purposes. We implement reasonable administrative and technical safeguards to protect your information, though no method of transmission or storage is completely secure.",
        ],
      },
      {
        title: "Your Rights",
        paragraphs: [
          "Depending on your jurisdiction, you may have the right to access, correct, or delete your personal information. To exercise these rights, contact us at the email listed below.",
        ],
      },
    ],
  },
  {
    title: "7. Cookies & Tracking Technologies",
    paragraphs: [
      "We use cookies and similar tracking technologies to understand how visitors interact with our website and to improve the user experience.",
      "Specifically, we use:",
    ],
    bullets: [
      "PostHog — for product analytics including page views, visitor behavior, session recordings, and feature usage. PostHog may set cookies to identify unique visitors and sessions.",
      "HubSpot — for form submissions, contact management, and email communications. HubSpot may set cookies to track interactions with our forms and marketing content.",
      "Meta Pixel — for advertising measurement and campaign optimization. Meta may set cookies to understand visits and conversions from ads.",
      "LinkedIn Insight Tag — for advertising measurement, conversion tracking, and retargeting. LinkedIn may set cookies to understand visits and conversions from ads.",
      "ChatGPT Ads Pixel — for advertising measurement and campaign optimization. OpenAI may set cookies to understand visits and conversions from ads.",
    ],
    afterBullets: [
      "You may disable cookies through your browser settings, though some portions of the website may not function as intended. Most browsers allow you to block or delete cookies in their settings or preferences.",
    ],
  },
  {
    title: "8. Third-Party Services",
    paragraphs: [
      "Our website and Services integrate with third-party platforms that process data according to their own privacy policies:",
    ],
    bullets: [
      "PostHog (posthog.com) — analytics and product insights",
      "HubSpot (hubspot.com) — CRM, forms, and email communications",
      "Meta (facebook.com) — advertising measurement via Meta Pixel",
      "LinkedIn (linkedin.com) — advertising measurement via LinkedIn Insight Tag",
      "OpenAI (openai.com) — advertising measurement via ChatGPT Ads Pixel",
      "Vercel — website hosting and deployment",
      "Cloudflare — DNS, security, and performance",
    ],
    afterBullets: [
      "We encourage you to review the privacy policies of these services. Framework Island is not responsible for the privacy practices or content of third-party services.",
    ],
  },
  {
    title: "9. Indemnification",
    paragraphs: [
      "You agree to indemnify and hold harmless Framework Island and its affiliates, employees, contractors, and partners from any claims, liabilities, damages, or expenses arising from:",
    ],
    bullets: [
      "Your use of the Services",
      "Your violation of these Terms",
      "Your violation of applicable laws or third-party rights",
    ],
  },
  {
    title: "10. Governing Law",
    paragraphs: [
      "These Terms shall be governed by and construed in accordance with the laws of the State of Washington, United States, without regard to conflict of law principles. Any disputes arising under these Terms shall be subject to the exclusive jurisdiction of the courts located in the State of Washington.",
    ],
  },
  {
    title: "11. Changes to These Terms",
    paragraphs: [
      "Framework Island may update these Terms from time to time. When we make changes, we will update the \"Effective Date\" at the top of this page. Continued use of the Services after updates constitutes acceptance of the revised Terms.",
      "We encourage you to review these Terms periodically.",
    ],
  },
  {
    title: "12. Contact",
    paragraphs: [
      "If you have questions about these Terms or our data practices, please contact:",
      "Framework Island LLC",
    ],
    links: [
      {
        label: "adi@frameworkisland.com",
        href: "mailto:adi@frameworkisland.com",
      },
    ],
  },
] as const

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-surface-primary text-text-primary">
      <div className="mx-auto max-w-1600 overflow-x-hidden px-0 lg:px-40">
        <Navigation />

        <InnerPageHero
          variant="legal"
          title="terms of service"
          description="Effective Date: June 1st, 2026"
        />

        <LegalContent intro={termsIntro} sections={termsSections} />

        <Footer />

        <FooterBottom />
      </div>
    </main>
  )
}
