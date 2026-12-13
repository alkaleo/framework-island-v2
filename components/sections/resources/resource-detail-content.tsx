import Image from "next/image"

import { cn } from "@/lib/utils"

type ResourceDetailContentProps = {
  slug?: string
  className?: string
}

const proseP = "text-body-md font-light text-text-secondary"
const proseList = "flex flex-col gap-8 pl-20 list-disc"
const proseLi = "text-body-md font-light text-text-secondary"

function TheFrameworkIslandExperimentContent() {
  return (
    <>
      <div className="flex flex-col gap-24">
        <p className={proseP}>
          How do you build a factory that repeatedly creates $10M-$100M
          companies?
        </p>
        <p className={proseP}>
          At Tesla&apos;s 2016 shareholder meeting, Elon Musk talked about
          &ldquo;building the machine that makes the machine.&rdquo;
        </p>
        <p className={proseP}>
          His point was that there may be far more room for innovation in the
          factory than in the product coming out of it.
        </p>
        <p className={proseP}>I&apos;ve always been struck by this idea…</p>
        <p className={proseP}>
          The machine that builds the machine is vastly more valuable than the
          machine itself.
        </p>
        <p className={proseP}>So I&apos;ve been obsessing over this question:</p>
        <p className="text-body-lg text-text-primary">
          → Can we build a machine that builds knowledge-management software
          companies with a $10M-100M valuation, within 1-3 years, on repeat,
          with high certainty?
        </p>
        <p className={proseP}>
          That&apos;s the long-term experiment behind Framework Island.
        </p>
      </div>

      <div className="flex flex-col gap-16">
        <p className={proseP}>
          Because I don&apos;t think the model looks exactly like an agency, a
          venture studio, or a fund. It borrows from all three:
        </p>
        <ul className={proseList}>
          <li className={proseLi}>
            An agency generates cash and gives you operating infrastructure,
            but usually creates no long-term equity value
          </li>
          <li className={proseLi}>
            A venture studio creates equity, but you can spend years building
            without knowing whether that equity will ever become meaningful
          </li>
          <li className={proseLi}>
            A fund gives you portfolio exposure, but far less control over
            what actually gets built
          </li>
        </ul>
      </div>

      <div className="flex flex-col gap-16">
        <p className={proseP}>
          Our bet is that the weaknesses of each model can partially cancel
          each other out:
        </p>
        <ul className={proseList}>
          <li className={proseLi}>
            Services create cash flow &amp; reusable capabilities
          </li>
          <li className={proseLi}>
            Venture building converts those capabilities into equity
          </li>
          <li className={proseLi}>
            A portfolio means no single company has to carry the entire
            outcome
          </li>
        </ul>
      </div>

      <div className="flex flex-col gap-24">
        <p className={proseP}>
          And increasingly, AI makes it possible for a relatively small
          shared team to support several companies with the same underlying
          infrastructure.
        </p>
        <p className={proseP}>
          So Framework Island partners with people who have spent decades
          becoming industry experts. We help turn their knowledge into a
          durable software company.
        </p>
        <p className={proseP}>
          Depending on the venture, Framework Island owns 5%-49%
        </p>
        <p className={proseP}>
          We help build the product, tech, business-development
          infrastructure, and GTM engine. We fund or subsidize much of that
          work.
        </p>
        <p className={proseP}>
          But the goal isn&apos;t for the venture to depend on us forever.
        </p>
        <p className={proseP}>
          Our first milestone is to help each company reach roughly $1M ARR
          with strong retention and continued growth.
        </p>
      </div>

      <div className="flex flex-col gap-16">
        <p className={proseP}>Then:</p>
        <ul className={proseList}>
          <li className={proseLi}>Build the full-time team</li>
          <li className={proseLi}>
            Transfer more and more decision-making to that team
          </li>
          <li className={proseLi}>
            Eventually, make FWI unnecessary to day-to-day operations
          </li>
        </ul>
      </div>

      <div className="flex flex-col gap-24">
        <p className={proseP}>
          I think of us as the booster rocket. Our job is to help a venture
          escape gravity. Then detach.
        </p>
        <p className={proseP}>
          But the part I find most exciting isn&apos;t the portfolio
          economics. It&apos;s the people.
        </p>
        <p className={proseP}>
          Many of our venture partners are what I think of as &ldquo;infinite
          players.&rdquo;
        </p>
        <p className={proseP}>
          They&apos;ve spent 10, 20, or 30 years inside an industry. They
          understand problems outsiders don&apos;t even know exist.
          They&apos;ll keep working on those problems whether or not a
          startup gets funded.
        </p>
        <p className={proseP}>
          What happens when you give those people the infrastructure to
          become software company owners? And then do it repeatedly?
        </p>
        <p className={proseP}>One company is interesting.</p>
        <p className={proseP}>
          A factory that can reliably create them is much more interesting.
        </p>
        <p className={proseP}>
          If we can make this factory work, I suspect Framework Island 10
          years from now looks very different from Framework Island today.
        </p>
      </div>
    </>
  )
}

function PlaceholderContent() {
  return (
    <>
      <div className="flex flex-col gap-24">
        <p className={proseP}>
          Sponsored articles are one of the shiny new objects in the content
          marketing world. This channel has opened the doors for brands to join
          everyday conversations with people on the platforms they trust most
          for news, education, and entertainment.
        </p>
        <p className={proseP}>
          Sitting at the intersection of editorial thought leadership and native
          advertising, sponsored articles have only recently risen to prominence
          as a tactic worthy of a share of marketing budgets. The novelty of the
          practice means many transactional aspects are still undefined.
        </p>
        <p className={proseP}>
          Yet the most common question should be the simplest to answer: how much
          do they cost?
        </p>
      </div>

      <h2 className="text-h3 text-text-primary">
        A sponsored article pricing analysis
      </h2>

      <div className="flex flex-col gap-24">
        <p className={proseP}>
          I set out to find the answer and published the results in the Media
          Buyer&apos;s Guide to Sponsored Content. Within the guide is a research
          study conducted from March to June of 2014 that collected sponsored
          article prices from 550 blogs and publications and unveiled correlations
          with a variety of predictor variables, including Domain Authority (DA),
          Page Authority (PA), PageRank (PR), AlexaRank (AR), and Twitter,
          Facebook, and Pinterest followings.
        </p>
        <p className={proseP}>
          The goal was to establish fair market value standards for sponsored
          articles, and consequentially, allow marketers to budget more
          effectively. In the study, publications were classified as websites
          that already utilize traditional display advertising and have editorial
          content that is regularly created by more than five writers,
          contributors, or columnists. Everything else was classified as a blog.
        </p>
        <p className={proseP}>
          All told, data from 474 blogs and 76 publications were used in the
          study. A quick look at the data showed that 97% of the price points
          below $1,500 were blogs, while 82% of the price points above $1,500 were
          publications.
        </p>
      </div>

      <div className="relative h-160 w-full overflow-hidden rounded-sm border border-border bg-surface-secondary md:h-200">
        <div className="absolute inset-16">
          <Image
            src="/images/image-placeholder.png"
            alt=""
            fill
            className="object-contain"
            sizes="(min-width: 768px) 720px, 100vw"
          />
        </div>
      </div>
    </>
  )
}

export function ResourceDetailContent({
  slug,
  className,
}: ResourceDetailContentProps) {
  return (
    <div
      className={cn(
        "flex w-full max-w-720 flex-col gap-32 md:gap-40",
        className
      )}
    >
      {slug === "the-framework-island-experiment" ? (
        <TheFrameworkIslandExperimentContent />
      ) : (
        <PlaceholderContent />
      )}
    </div>
  )
}
