"use client"

import { useEffect, useRef } from "react"

import { cn } from "@/lib/utils"

const TEAL = "0, 104, 117"
const ORANGE = "233, 89, 0"
const NODE_COUNT = 24
const CONNECTION_DISTANCE = 130

type Node = {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  hub: boolean
}

type HeroSkyNetworkProps = {
  heroRef: React.RefObject<HTMLDivElement | null>
  className?: string
}

export function HeroSkyNetwork({ heroRef, className }: HeroSkyNetworkProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const pointerRef = useRef({ x: 0, y: 0, active: false })
  const nodesRef = useRef<Node[]>([])
  const rafRef = useRef(0)
  const pulseRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    const hero = heroRef.current
    if (!canvas || !container || !hero) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let width = 0
    let height = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const initNodes = () => {
      nodesRef.current = Array.from({ length: NODE_COUNT }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height * 0.9,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.08,
        radius: index < 2 ? 3.5 : 1.5 + Math.random() * 1.2,
        hub: index < 2,
      }))
    }

    const resize = () => {
      const rect = container.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (nodesRef.current.length === 0) initNodes()
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(container)
    resize()

    const handlePointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top

      if (x < 0 || y < 0 || x > width || y > height) {
        pointerRef.current.active = false
        return
      }

      pointerRef.current = { x, y, active: true }
    }

    const handlePointerLeave = () => {
      pointerRef.current.active = false
    }

    hero.addEventListener("pointermove", handlePointerMove, { passive: true })
    hero.addEventListener("pointerleave", handlePointerLeave)

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      const nodes = nodesRef.current
      const pointer = pointerRef.current
      pulseRef.current += 0.02

      for (const node of nodes) {
        if (pointer.active) {
          const dx = pointer.x - node.x
          const dy = pointer.y - node.y
          const distance = Math.hypot(dx, dy)
          if (distance > 0 && distance < 160) {
            const pull = ((160 - distance) / 160) * 0.015
            node.vx += (dx / distance) * pull
            node.vy += (dy / distance) * pull * 0.6
          }
        }

        node.x += node.vx
        node.y += node.vy
        node.vx *= 0.985
        node.vy *= 0.985

        node.x = Math.max(6, Math.min(width - 6, node.x))
        node.y = Math.max(6, Math.min(height - 6, node.y))
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x
          const dy = nodes[i].y - nodes[j].y
          const distance = Math.hypot(dx, dy)
          if (distance >= CONNECTION_DISTANCE) continue

          const alpha = (1 - distance / CONNECTION_DISTANCE) * 0.32
          ctx.beginPath()
          ctx.strokeStyle = `rgba(${TEAL}, ${alpha})`
          ctx.lineWidth = 1
          ctx.moveTo(nodes[i].x, nodes[i].y)
          ctx.lineTo(nodes[j].x, nodes[j].y)
          ctx.stroke()

          const pulse = (Math.sin(pulseRef.current + i + j) + 1) / 2
          const dotX = nodes[i].x + dx * pulse
          const dotY = nodes[i].y + dy * pulse
          ctx.beginPath()
          ctx.arc(dotX, dotY, 1.5, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(${ORANGE}, ${alpha * 1.4})`
          ctx.fill()
        }
      }

      for (const node of nodes) {
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2)
        ctx.fillStyle = node.hub
          ? `rgba(${ORANGE}, 0.75)`
          : `rgba(${TEAL}, 0.45)`
        ctx.fill()

        if (node.hub) {
          ctx.beginPath()
          ctx.arc(node.x, node.y, node.radius + 4 + Math.sin(pulseRef.current * 2) * 2, 0, Math.PI * 2)
          ctx.strokeStyle = `rgba(${ORANGE}, 0.2)`
          ctx.lineWidth = 1
          ctx.stroke()
        }
      }

      rafRef.current = requestAnimationFrame(draw)
    }

    rafRef.current = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(rafRef.current)
      resizeObserver.disconnect()
      hero.removeEventListener("pointermove", handlePointerMove)
      hero.removeEventListener("pointerleave", handlePointerLeave)
    }
  }, [heroRef])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-x-0 top-0 z-[1] h-[56%] md:h-[60%]",
        className
      )}
      style={{
        maskImage: "linear-gradient(to bottom, black 45%, transparent 92%)",
        WebkitMaskImage: "linear-gradient(to bottom, black 45%, transparent 92%)",
      }}
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  )
}
