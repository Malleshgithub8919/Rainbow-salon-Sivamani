import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import ServiceCard from './ServiceCard'

export default function ServiceCarousel({ audience, items }) {
  const cloneCount = Math.min(4, items.length)
  const [position, setPosition] = useState(cloneCount)
  const [step, setStep] = useState(0)
  const [animate, setAnimate] = useState(true)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [manualPaused, setManualPaused] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const viewportRef = useRef(null)
  const trackRef = useRef(null)
  const pointerStartX = useRef(null)
  const manualPauseTimeout = useRef(null)

  const pauseForInteraction = () => {
    setManualPaused(true)
    window.clearTimeout(manualPauseTimeout.current)
    manualPauseTimeout.current = window.setTimeout(() => setManualPaused(false), 4000)
  }

  const updatePosition = direction => setPosition(current => {
    const next = current + direction
    if (reducedMotion && next >= cloneCount + items.length) return cloneCount
    if (reducedMotion && next < cloneCount) return cloneCount + items.length - 1
    return next
  })

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = () => setReducedMotion(preference.matches)
    preference.addEventListener('change', updatePreference)
    return () => preference.removeEventListener('change', updatePreference)
  }, [])

  useEffect(() => {
    const measureCard = () => {
      const card = trackRef.current?.querySelector('.home-premium-service-card')
      if (!card || !trackRef.current) return
      const styles = window.getComputedStyle(trackRef.current)
      const gap = Number.parseFloat(styles.columnGap || styles.gap) || 0
      setStep(card.getBoundingClientRect().width + gap)
    }

    measureCard()
    const observer = new ResizeObserver(measureCard)
    if (viewportRef.current) observer.observe(viewportRef.current)
    return () => observer.disconnect()
  }, [items.length])

  useEffect(() => () => window.clearTimeout(manualPauseTimeout.current), [])

  useEffect(() => {
    if (!animate) {
      const frameId = window.requestAnimationFrame(() => setAnimate(true))
      return () => window.cancelAnimationFrame(frameId)
    }
    return undefined
  }, [animate])

  useEffect(() => {
    if (hovered || focused || manualPaused || reducedMotion) return undefined
    const intervalId = window.setInterval(() => setPosition(current => current + 1), 1500)
    return () => window.clearInterval(intervalId)
  }, [hovered, focused, manualPaused, reducedMotion])

  const move = direction => {
    pauseForInteraction()
    updatePosition(direction)
  }

  const handleTransitionEnd = event => {
    if (event.target !== trackRef.current || event.propertyName !== 'transform') return
    if (position >= cloneCount + items.length) {
      setAnimate(false)
      setPosition(cloneCount)
    } else if (position < cloneCount) {
      setAnimate(false)
      setPosition(cloneCount + items.length - 1)
    }
  }

  const handlePointerDown = event => {
    if (event.target.closest('a, button')) return
    if (event.pointerType === 'mouse' && event.button !== 0) return
    pointerStartX.current = event.clientX
    setDragging(true)
    pauseForInteraction()
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handlePointerUp = event => {
    if (pointerStartX.current === null) return
    const distance = event.clientX - pointerStartX.current
    pointerStartX.current = null
    setDragging(false)
    if (Math.abs(distance) > 42) updatePosition(distance < 0 ? 1 : -1)
  }

  const handleKeyDown = event => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      move(1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      move(-1)
    }
  }

  const leadingClones = items.slice(-cloneCount).map((item, index) => ({
    item,
    key: `leading-${item.service.id}-${index}`,
    isClone: true,
  }))
  const slides = [
    ...leadingClones,
    ...items.map(item => ({ item, key: item.service.id, isClone: false })),
    ...items.slice(0, cloneCount).map((item, index) => ({
      item,
      key: `trailing-${item.service.id}-${index}`,
      isClone: true,
    })),
  ]

  return <div
    className="home-premium-service-carousel"
    role="region"
    aria-roledescription="carousel"
    aria-label={`${audience === 'women' ? "Women's" : "Gents"} service cards`}
    onMouseEnter={() => setHovered(true)}
    onMouseLeave={() => setHovered(false)}
    onFocus={() => setFocused(true)}
    onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false)
    }}
  >
    <div className="home-premium-carousel-toolbar">
      <Link className="home-premium-view-all" to={`/services?gender=${audience === 'gents' ? 'men' : audience}`}>
        View All Services <ArrowRight size={16} aria-hidden="true" />
      </Link>
      <div className="home-premium-carousel-controls" role="group" aria-label="Carousel controls">
        <button type="button" aria-label="Previous services" onClick={() => move(-1)}>
          <ChevronLeft size={19} aria-hidden="true" />
        </button>
        <button type="button" aria-label="Next services" onClick={() => move(1)}>
          <ChevronRight size={19} aria-hidden="true" />
        </button>
      </div>
    </div>
    <div
      className={`home-premium-service-viewport${dragging ? ' is-dragging' : ''}`}
      ref={viewportRef}
      tabIndex={0}
      aria-label="Use the arrow keys to browse services"
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => {
        pointerStartX.current = null
        setDragging(false)
      }}
    >
      <div
        className={`home-premium-service-track${animate ? ' is-animated' : ''}`}
        ref={trackRef}
        style={{ transform: `translate3d(-${position * step}px, 0, 0)` }}
        onTransitionEnd={handleTransitionEnd}
      >
        {slides.map(({ item, key, isClone }) => <ServiceCard
          key={key}
          audience={audience}
          item={item}
          isClone={isClone}
        />)}
      </div>
    </div>
  </div>
}
