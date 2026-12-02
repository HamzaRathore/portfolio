import { useEffect, useRef } from 'react'

function HeroConstellation() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d', { alpha: true })
    const hero = canvas?.closest('.hero')

    if (!canvas || !context || !hero) return undefined

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointer = { x: null, y: null }
    const network = { width: 0, height: 0, points: [], frame: 0, offsetX: 0, offsetY: 0 }
    let reducedMotion = motionPreference.matches

    const resize = () => {
      const bounds = hero.getBoundingClientRect()
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5)
      network.width = bounds.width
      network.height = bounds.height
      canvas.width = Math.round(bounds.width * pixelRatio)
      canvas.height = Math.round(bounds.height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)

      const count = window.innerWidth < 700 ? 34 : 64
      network.points = Array.from({ length: count }, () => ({
        x: network.width * (0.34 + Math.random() * 0.68),
        y: network.height * (Math.random() * 0.96 + 0.02),
        vx: (Math.random() - 0.5) * 0.34,
        vy: (Math.random() - 0.5) * 0.28,
        radius: 1 + Math.random() * 1.1,
        signal: Math.random() > 0.82,
      }))

      context.clearRect(0, 0, network.width, network.height)
    }

    const draw = () => {
      const { width, height, points } = network
      const elapsed = performance.now() / 1000
      context.clearRect(0, 0, width, height)

      const targetOffsetX = pointer.x === null ? 0 : ((pointer.x / width) - 0.5) * -20
      const targetOffsetY = pointer.y === null ? 0 : ((pointer.y / height) - 0.5) * -16
      network.offsetX += (targetOffsetX - network.offsetX) * 0.025
      network.offsetY += (targetOffsetY - network.offsetY) * 0.025

      if (!reducedMotion) {
        for (const point of points) {
          point.x += point.vx
          point.y += point.vy
          if (point.x < width * 0.31 || point.x > width * 1.02) point.vx *= -1
          if (point.y < 0 || point.y > height) point.vy *= -1
        }
      }

      for (let index = 0; index < points.length; index += 1) {
        const point = points[index]
        const x = point.x + network.offsetX
        const y = point.y + network.offsetY

        for (let nextIndex = index + 1; nextIndex < points.length; nextIndex += 1) {
          const next = points[nextIndex]
          const nextX = next.x + network.offsetX
          const nextY = next.y + network.offsetY
          const distance = Math.hypot(nextX - x, nextY - y)
          const reach = point.signal || next.signal ? 154 : 122

          if (distance < reach) {
            const opacity = (1 - distance / reach) * (point.signal || next.signal ? 0.34 : 0.2)
            context.beginPath()
            context.moveTo(x, y)
            context.lineTo(nextX, nextY)
            context.strokeStyle = `rgba(83, 117, 69, ${opacity})`
            context.lineWidth = point.signal || next.signal ? 1.1 : 0.8
            context.stroke()

            if ((point.signal || next.signal) && (index + nextIndex) % 3 === 0) {
              const progress = (elapsed * 0.3 + ((index + nextIndex) % 7) / 7) % 1
              context.beginPath()
              context.arc(x + (nextX - x) * progress, y + (nextY - y) * progress, 1.9, 0, Math.PI * 2)
              context.fillStyle = 'rgba(78, 119, 61, 0.92)'
              context.fill()
            }
          }
        }

        context.beginPath()
        context.arc(x, y, point.signal ? point.radius + 0.5 : point.radius, 0, Math.PI * 2)
        context.fillStyle = point.signal ? 'rgba(84, 126, 64, 0.94)' : 'rgba(98, 137, 76, 0.58)'
        if (point.signal) {
          context.shadowBlur = 10
          context.shadowColor = 'rgba(127, 165, 97, 0.58)'
        }
        context.fill()
        context.shadowBlur = 0
      }

      if (!reducedMotion) network.frame = window.requestAnimationFrame(draw)
    }

    const handlePointerMove = (event) => {
      const bounds = hero.getBoundingClientRect()
      pointer.x = event.clientX - bounds.left
      pointer.y = event.clientY - bounds.top
    }
    const handlePointerLeave = () => {
      pointer.x = null
      pointer.y = null
    }
    const handleMotionChange = (event) => {
      reducedMotion = event.matches
      window.cancelAnimationFrame(network.frame)
      draw()
    }

    resize()
    draw()
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(hero)
    hero.addEventListener('pointermove', handlePointerMove, { passive: true })
    hero.addEventListener('pointerleave', handlePointerLeave, { passive: true })
    motionPreference.addEventListener('change', handleMotionChange)

    return () => {
      window.cancelAnimationFrame(network.frame)
      resizeObserver.disconnect()
      hero.removeEventListener('pointermove', handlePointerMove)
      hero.removeEventListener('pointerleave', handlePointerLeave)
      motionPreference.removeEventListener('change', handleMotionChange)
    }
  }, [])

  return <canvas className="hero-network-canvas" ref={canvasRef} aria-hidden="true" />
}

export default HeroConstellation
