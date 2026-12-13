import {
  Blocks, BrainCircuit, Building2, ChartNoAxesCombined, CirclePlay, Compass,
  DraftingCompass, HeartHandshake, Landmark, Layers, MessagesSquare, Microscope,
  MonitorCog, ShieldCheck, Users, Workflow,
} from "lucide-react"
import { cn } from "@/lib/utils"

const symbols = {
  factory: Blocks, knowledge: BrainCircuit, govtech: Landmark, insurance: ShieldCheck,
  care: HeartHandshake, makers: DraftingCompass, studio: Layers, agency: MonitorCog,
  focus: Compass, team: Users, company: Building2, walkthrough: CirclePlay,
  interview: MessagesSquare, study: Microscope, metrics: ChartNoAxesCombined, process: Workflow,
}

export type VisualKey = keyof typeof symbols

// Swap the decorative preview for the finished engraving here, keeping the slot dimensions.
export function VisualPlaceholder({ visual, tall = false, warm = false }: {
  visual: VisualKey
  tall?: boolean
  warm?: boolean
}) {
  const SymbolIcon = symbols[visual]
  return (
    <div aria-hidden="true" data-visual={visual} className={cn(
      "relative grid w-full place-items-center overflow-hidden rounded-sm md:rounded-md",
      tall ? "min-h-240 md:min-h-400" : "h-180 md:h-240",
      warm ? "bg-brand-secondary/10 text-brand-secondary" : "bg-brand-primary/10 text-brand-primary"
    )}>
      <div className={cn("absolute flex items-center justify-center rounded-full border border-current/20",
        tall ? "size-200 md:size-320" : "size-140 md:size-180")}>
        <div className="absolute inset-12 rounded-full border border-dashed border-current/30" />
        <div className="absolute -left-4 size-8 rounded-full bg-current" />
        <div className="absolute -right-4 size-8 rounded-full bg-current" />
        <SymbolIcon className={cn("stroke-1", tall ? "size-72 md:size-120" : "size-56 md:size-72")} />
      </div>
    </div>
  )
}
