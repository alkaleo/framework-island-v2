"use client"

import { useRef, useState } from "react"

import { cn } from "@/lib/utils"

type MagneticButtonWrapProps = {
  children: React.ReactNode
  className?: string
}

export function MagneticButtonWrap({ children, className }: MagneticButtonWrapProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const node = ref.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    const x = event.clientX - rect.left - rect.width / 2
    const y = event.clientY - rect.top - rect.height / 2
    setOffset({ x: x * 0.18, y: y * 0.18 })
  }

  const handlePointerLeave = () => setOffset({ x: 0, y: 0 })

  return (
    <div
      ref={ref}
      className={cn("transition-transform duration-200 ease-out", className)}
      style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {children}
    </div>
  )
}
