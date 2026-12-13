import { cn } from "@/lib/utils"

type ThreeDoorsIllustrationProps = {
  className?: string
}

export function ThreeDoorsIllustration({ className }: ThreeDoorsIllustrationProps) {
  return (
    <svg
      viewBox="0 0 420 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("text-text-primary/80", className)}
    >
      <path
        d="M24 220H396"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M72 220V132C72 92 96 72 128 72C160 72 184 92 184 132V220"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M184 220V112C184 72 208 52 240 52C272 52 296 72 296 112V220"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M296 220V132C296 92 320 72 352 72C384 72 408 92 408 132V220"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M128 220V168C128 154 136 146 148 146C160 146 168 154 168 168V220"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="3 4"
      />
      <path
        d="M240 220V156C240 142 248 134 260 134C272 134 280 142 280 156V220"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="3 4"
      />
      <path
        d="M352 220V168C352 154 360 146 372 146C384 146 392 154 392 168V220"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="3 4"
      />
      <path
        d="M210 220L240 188L270 220"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="128" cy="98" r="3" fill="currentColor" />
      <circle cx="240" cy="78" r="3" fill="currentColor" />
      <circle cx="352" cy="98" r="3" fill="currentColor" />
      <text
        x="128"
        y="244"
        textAnchor="middle"
        fill="currentColor"
        className="text-[11px] uppercase tracking-[0.14em]"
      >
        Build
      </text>
      <text
        x="240"
        y="244"
        textAnchor="middle"
        fill="currentColor"
        className="text-[11px] uppercase tracking-[0.14em]"
      >
        Partner
      </text>
      <text
        x="352"
        y="244"
        textAnchor="middle"
        fill="currentColor"
        className="text-[11px] uppercase tracking-[0.14em]"
      >
        Invest
      </text>
    </svg>
  )
}
