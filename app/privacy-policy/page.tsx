import type { Metadata } from "next"
import { Footer } from "@/components/blocks/footer"
import { FooterBottom } from "@/components/blocks/footer-bottom"
import { InnerPageHero } from "@/components/blocks/inner-page-hero"
import { Navigation } from "@/components/blocks/navigation"
import { LegalContent } from "@/components/sections/legal/legal-content"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Framework Island — how we collect, use, and protect your information when you use our services.",
}

const privacyIntro = [
  "Framework Island, LLC (\"Framework Island,\" \"we,\" \"our,\" or \"us\") respects your privacy and is committed to protecting the information you provide to us. This Privacy Policy explains how we collect, use, disclose, and protect information when you visit our website, communicate with us, or use our products and services.",
  "By using our website or services, you agree to the practices described in this Privacy Policy.",
]

const privacySections = [
  {
    title: "1. Information We Collect",
    paragraphs: [
      "We may collect information you provide directly to us, information collected automatically when you use our website, and information provided through communications with us.",
    ],
    groups: [
      {
        title: "Information You Provide",
        paragraphs: [
          "Depending on how you interact with Framework Island, we may collect:",
        ],
        bullets: [
          "Name",
          "Email address",
          "Phone number",
          "Company name and job title",
          "Information submitted through forms",
          "Information you provide when scheduling a meeting",
          "Communications and correspondence you send to us",
          "Information you provide when requesting information about our companies, products, services, or investments",
          "Any other information you voluntarily provide",
        ],
      },
      {
        title: "Automatically Collected Information",
        paragraphs: [
          "When you visit our website, we may automatically collect certain technical information, including:",
        ],
        bullets: [
          "IP address",
          "Browser type and version",
          "Device type",
          "Operating system",
          "Pages visited",
          "Referring website",
          "Date and time of visits",
          "General usage and interaction information",
        ],
        afterBullets: [
          "We may use cookies, analytics tools, and similar technologies to understand how visitors use our website and improve our services.",
        ],
      },
    ],
  },
  {
    title: "2. How We Use Information",
    paragraphs: ["We may use the information we collect to:"],
    bullets: [
      "Provide, operate, and improve our website and services",
      "Respond to inquiries and requests",
      "Communicate with you about Framework Island, our companies, products, services, and events",
      "Schedule and manage meetings",
      "Send requested information and resources",
      "Provide customer or prospect support",
      "Develop and improve our products and AI systems",
      "Analyze website usage and business performance",
      "Maintain security and prevent fraud or abuse",
      "Comply with legal and regulatory obligations",
      "Carry out other purposes disclosed at the time information is collected",
    ],
    afterBullets: [
      "We may also use information to develop, test, and improve internal systems and AI-powered tools, subject to applicable law and our contractual obligations.",
    ],
  },
  {
    title: "3. Two-Way Text Messaging & SMS Consent",
    paragraphs: [
      "Framework Island may offer two-way text messaging as a way to communicate with individuals who choose to engage with us by text message.",
    ],
    groups: [
      {
        title: "How You Opt In",
        paragraphs: [
          "Our SMS program uses a user-initiated opt-in process.",
          "To begin, you send a text message to a Framework Island-designated phone number. We may then respond with a message asking you to confirm that you would like to receive text messages from Framework Island.",
          "You become opted in to receive ongoing text messages when you reply with an affirmative response, such as \"YES,\" or otherwise follow the instructions provided in the opt-in message.",
          "Your affirmative response constitutes your consent to receive text messages from Framework Island at the phone number from which you initiated the conversation.",
        ],
      },
      {
        title: "What You May Receive",
        paragraphs: [
          "Depending on your interaction with us, text messages may include:",
        ],
        bullets: [
          "Responses to your questions or requests",
          "Meeting confirmations and reminders",
          "Follow-up communications",
          "Information about Framework Island, our companies, products, and services",
          "Other messages related to the purpose for which you initiated the conversation",
        ],
        afterBullets: [
          "Because this is a two-way messaging program, you may also reply to our messages. Your messages and our responses may be retained as part of our communication history.",
          "Message and data rates may apply. Message frequency varies. Consent is not a condition of purchasing any product or service.",
        ],
      },
      {
        title: "Opting Out",
        paragraphs: [
          "You can withdraw your consent and stop receiving text messages at any time by replying STOP.",
          "After receiving an opt-out request, we will stop sending recurring text messages to that number, except for messages necessary to process or confirm your opt-out request or as otherwise permitted by applicable law.",
          "You may also reply HELP for assistance.",
          "If you later wish to receive text messages again, you may initiate a new conversation and complete the opt-in process again.",
        ],
      },
      {
        title: "SMS Information and Third Parties",
        paragraphs: [
          "We may share your phone number and SMS-related information with third-party service providers that help us operate our messaging program, such as SMS providers, telecommunications providers, CRM platforms, and technology vendors.",
          "These providers process information on our behalf and are not authorized to use your phone number or message content for their own independent marketing purposes.",
          "Framework Island does not sell or rent your phone number or SMS opt-in information to third parties for their own marketing purposes.",
        ],
      },
    ],
  },
  {
    title: "4. How We Share Information",
    paragraphs: ["We may share information with:"],
    groups: [
      {
        title: "Service Providers",
        paragraphs: [
          "We may use third-party companies to help operate our business, website, communications, CRM, analytics, scheduling, hosting, AI, and other technology infrastructure.",
          "These companies may process information on our behalf and are generally contractually restricted from using your information for purposes unrelated to providing services to us.",
        ],
      },
      {
        title: "Business Transfers",
        paragraphs: [
          "If Framework Island is involved in a merger, acquisition, financing, restructuring, sale of assets, or similar transaction, information may be transferred as part of that transaction.",
        ],
      },
      {
        title: "Legal Requirements",
        paragraphs: ["We may disclose information if reasonably necessary to:"],
        bullets: [
          "Comply with applicable law",
          "Respond to lawful requests from governmental authorities",
          "Protect our rights or property",
          "Investigate fraud or abuse",
          "Protect the safety of our users, employees, or others",
        ],
        afterBullets: [
          "We do not sell personal information for monetary consideration.",
        ],
      },
    ],
  },
  {
    title: "5. Cookies and Analytics",
    paragraphs: [
      "We may use cookies, pixels, analytics tools, and similar technologies to understand how visitors interact with our website and improve our digital experiences.",
      "These technologies may collect information such as pages visited, approximate location, device information, referral sources, and interactions with our website.",
      "You may be able to control cookies through your browser settings. Disabling certain cookies may affect website functionality.",
    ],
  },
  {
    title: "6. Third-Party Websites and Services",
    paragraphs: [
      "Our website may contain links to third-party websites, applications, or services.",
      "We are not responsible for the privacy practices, security, or content of those third parties. We encourage you to review their privacy policies before providing them with personal information.",
    ],
  },
  {
    title: "7. Data Security",
    paragraphs: [
      "We take reasonable administrative, technical, and organizational measures designed to protect personal information against unauthorized access, disclosure, alteration, or destruction.",
      "However, no method of transmitting or storing information is completely secure. We cannot guarantee the absolute security of your information.",
    ],
  },
  {
    title: "8. Data Retention",
    paragraphs: [
      "We retain personal information for as long as reasonably necessary to fulfill the purposes described in this Privacy Policy, provide our services, maintain appropriate business and financial records, resolve disputes, enforce agreements, and comply with applicable legal obligations.",
      "The specific retention period may vary depending on the type of information and the purpose for which it was collected.",
    ],
  },
  {
    title: "9. Your Privacy Rights",
    paragraphs: [
      "Depending on where you live, you may have certain rights regarding your personal information, including the right to:",
    ],
    bullets: [
      "Request access to personal information we hold about you",
      "Request correction of inaccurate information",
      "Request deletion of certain personal information",
      "Request information about how your personal information is used or shared",
      "Opt out of certain marketing communications",
      "Exercise applicable rights relating to automated decision-making or targeted advertising",
    ],
    afterBullets: ["To make a privacy request, contact us at:"],
    links: [
      {
        label: "hannah@frameworkisland.com",
        href: "mailto:hannah@frameworkisland.com",
      },
    ],
    afterLinks: [
      "We may need to verify your identity before completing certain requests.",
    ],
  },
  {
    title: "10. Children's Privacy",
    paragraphs: [
      "Our website and services are not directed toward children under the age of 13, and we do not knowingly collect personal information from children under 13.",
      "If you believe a child has provided us with personal information, please contact us so that we can take appropriate action.",
    ],
  },
  {
    title: "11. Changes to This Privacy Policy",
    paragraphs: [
      "We may update this Privacy Policy from time to time to reflect changes to our practices, technology, legal requirements, or services.",
      "When we make changes, we will update the \"Last Updated\" date at the top of this page. Your continued use of our website or services after an updated Privacy Policy is posted constitutes acceptance of the updated policy to the extent permitted by law.",
    ],
  },
  {
    title: "12. Contact Us",
    paragraphs: [
      "If you have questions about this Privacy Policy or our privacy practices, please contact us:",
      "Framework Island, LLC",
    ],
    links: [
      {
        label: "hannah@frameworkisland.com",
        href: "mailto:hannah@frameworkisland.com",
      },
    ],
  },
] as const

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-surface-primary text-text-primary">
      <div className="mx-auto max-w-1600 overflow-x-hidden px-0 lg:px-40">
        <Navigation />

        <InnerPageHero
          variant="legal"
          title="privacy policy"
          description="Last Updated: September 14, 2026"
        />

        <LegalContent intro={privacyIntro} sections={privacySections} />

        <Footer />

        <FooterBottom />
      </div>
    </main>
  )
}
