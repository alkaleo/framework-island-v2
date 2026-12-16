import Image from "next/image"
import { cn } from "@/lib/utils"

const engravings = {
  factory: "03", knowledge: "08", govtech: "01", insurance: "investors",
  care: "04", makers: "03", studio: "founders", agency: "operators",
  focus: "01", team: "04", company: "founders", walkthrough: "02",
  interview: "operators", study: "08", metrics: "investors", process: "02",
}

export type VisualKey = keyof typeof engravings

export function engraving(visual: VisualKey) {
  return "/images/illustrations/" + engravings[visual] + ".webp"
}

export function VisualPlaceholder({ visual, tall = false }: { visual: VisualKey; tall?: boolean }) {
  return (
    <div aria-hidden className={cn("relative w-full overflow-hidden rounded-sm bg-text-primary/3",
      tall ? "h-240 md:h-400" : "h-160 md:h-220")}>
      <Image src={engraving(visual)} alt="" fill
        sizes={tall ? "400px" : "220px"} className="object-contain p-24 mix-blend-multiply md:p-32" />
    </div>
  )
}
