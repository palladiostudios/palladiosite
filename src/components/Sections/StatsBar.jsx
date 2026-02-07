import { useEffect, useRef, useState } from 'react'

const stats = [
  { target: 150, suffix: '+', label: 'Projects Completed' },
  { target: 25, suffix: '+', label: 'Years Excellence' },
  { target: 95, suffix: '%', label: 'Client Satisfaction' },
  { target: 20, suffix: '+', label: 'Design Awards' },
]

function useCountUp(target, suffix, isVisible) {
  const [display, setDisplay] = useState(0)
  const animated = useRef(false)

  useEffect(() => {
    if (!isVisible || animated.current) return
    animated.current = true
    const duration = 2000
    const startTime = Date.now()

    const tick = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      const easeOutQuart = 1 - (1 - progress) ** 4
      const current = Math.floor(target * easeOutQuart)
      setDisplay(current)
      if (progress < 1) {
        requestAnimationFrame(tick)
      } else {
        setDisplay(target)
      }
    }
    requestAnimationFrame(tick)
  }, [target, suffix, isVisible])

  return `${display}${suffix}`
}

function StatItem({ target, suffix, label }) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.5 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const displayValue = useCountUp(target, suffix, isVisible)

  return (
    <div className="stat-item" ref={ref}>
      <div className="stat-number">{displayValue}</div>
      <div className="stat-label">{label}</div>
    </div>
  )
}

export default function StatsBar() {
  return (
    <section className="stats-bar">
      <div className="stats-container">
        {stats.map((stat) => (
          <StatItem
            key={stat.label}
            target={stat.target}
            suffix={stat.suffix}
            label={stat.label}
          />
        ))}
      </div>
    </section>
  )
}
