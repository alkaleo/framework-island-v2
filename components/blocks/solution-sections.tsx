import Image from "next/image"
import { brain, factory, type Collection } from "@/lib/editorial"
import type { Product } from "@/lib/solution-examples"
import { cn } from "@/lib/utils"
import { section, surface, title } from "./site-frame"
import { SolutionProcess } from "./solution-process"

const plates = {
  newProduct: "illustrations/04.webp",
  backlog: "illustrations/02.webp",
  tools: "illustrations/06.webp",
  records: "illustrations/08.webp",
  partnership: "illustrations/studio-pipeline.png",
  permissions: "illustrations/founders.webp",
  platform: "hero/hero-platform.webp",
}

function Plate({ name, className }: { name: keyof typeof plates; className: string }) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <Image src={"/images/" + plates[name]} alt="" fill sizes="(max-width: 768px) 60vw, 400px"
        className="object-contain mix-blend-multiply" />
    </div>
  )
}

function Entry({ item }: { item: Collection["items"][number] }) {
  return (
    <>
      <h3 className="text-h4 text-balance">{item.title}</h3>
      <p className="mt-12 text-body-md text-pretty text-text-secondary">{item.body}</p>
    </>
  )
}

function FactoryIntro() {
  const images = ["newProduct", "backlog", "tools"] as const
  return (
    <section className={section}>
      <h2 className={title}>{factory.intro.title}</h2>
      <ul className="grid gap-32 md:grid-cols-3">
        {factory.intro.items.map((item, index) => (
          <li key={item.title}>
            <div className="mb-20 rounded-sm bg-text-primary/3 p-20 md:mb-24 lg:p-32">
              <Plate name={images[index]} className="h-120 lg:h-160" />
            </div>
            <Entry item={item} />
          </li>
        ))}
      </ul>
    </section>
  )
}

function IllustratedList({ data, plate }: { data: Collection; plate: keyof typeof plates }) {
  return (
    <section className={cn(section, "grid gap-32 lg:grid-cols-12")}>
      <div className="self-start lg:sticky lg:top-48 lg:col-span-5">
        <h2 className="text-h2 text-balance">{data.title}</h2>
        <Plate name={plate} className="mt-32 h-180 md:h-260 lg:mt-48 lg:h-320" />
      </div>
      <ol className="lg:col-span-6 lg:col-start-7">
        {data.items.map((item, index) => (
          <li key={item.title} className="flex gap-16 border-t border-border py-24 last:pb-0 md:gap-24">
            <span className="pt-4 text-body-sm tabular-nums text-brand-primary">{String(index + 1).padStart(2, "0")}</span>
            <div><Entry item={item} /></div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Differences({ product }: { product: Product }) {
  const software = product === "factory"
  const { title: heading, items } = software ? factory.difference : brain.difference
  const [first, ...others] = items
  return (
    <section className={cn(section, software ? cn(surface, "bg-brand-primary/5") : undefined)}>
      <h2 className={title}>{heading}</h2>
      <div className="grid gap-32 lg:grid-cols-12">
        <article className={cn("flex flex-col justify-center rounded-sm p-24 lg:col-span-5 lg:p-40",
          software ? "bg-surface-primary" : "bg-brand-primary/5")}>
          <Plate name={software ? "platform" : "permissions"} className="mb-32 h-180 lg:h-220" />
          <Entry item={first} />
        </article>
        <ul className="grid gap-28 md:grid-cols-2 lg:col-span-7">
          {others.map(item => (
            <li key={item.title} className="border-t border-border pt-20"><Entry item={item} /></li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function SolutionSections({ product }: { product: Product }) {
  const software = product === "factory"
  return (
    <>
      {software ? <FactoryIntro /> : <IllustratedList data={brain.intro} plate="records" />}
      <SolutionProcess product={product} steps={software ? factory.steps : brain.steps}
        className={cn(section, surface, "bg-text-primary text-surface-primary")} />
      {software && <IllustratedList data={factory.together} plate="partnership" />}
      <Differences product={product} />
    </>
  )
}
