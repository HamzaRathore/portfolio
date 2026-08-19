import { useEffect, useState } from 'react'

function getInitialReducedMotion() {
  if (typeof window === 'undefined') {
    return false
  }

  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function getInitialLowPower() {
  if (typeof window === 'undefined') {
    return false
  }

  const nav = window.navigator
  const lowCpu = typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 6
  const lowMemory = typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 4
  const compactViewport = window.innerWidth <= 1100

  return lowCpu || lowMemory || compactViewport
}

function useAdaptiveQuality() {
  const [reduceMotion, setReduceMotion] = useState(getInitialReducedMotion)
  const [isLowPower, setIsLowPower] = useState(getInitialLowPower)

  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined
    }

    const media = window.matchMedia('(prefers-reduced-motion: reduce)')

    const updateFlags = () => {
      setReduceMotion(media.matches)
      setIsLowPower(getInitialLowPower())
    }

    updateFlags()
    window.addEventListener('resize', updateFlags, { passive: true })
    media.addEventListener('change', updateFlags)

    return () => {
      window.removeEventListener('resize', updateFlags)
      media.removeEventListener('change', updateFlags)
    }
  }, [])

  return { reduceMotion, isLowPower }
}

export default useAdaptiveQuality