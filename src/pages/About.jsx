import { useEffect, useRef, useState } from 'react'
import SectionHeading from '../components/common/SectionHeading'
import { Heart, ShieldCheck, Users } from 'lucide-react'
import stylingStations from '../assets/about-banner/about-styling-stations.webp'
import facialTreatmentMachine from '../assets/about-banner/about-facial-treatment-machine.webp'
import salonReception from '../assets/gallery/salon-reception.webp'
import hairStylingPhoto from '../assets/about-values/about-hair-styling.webp'
import spaTreatmentRoomPhoto from '../assets/about-values/about-spa-treatment-room.webp'
import welcomeAreaPhoto from '../assets/about-values/about-welcome-area.webp'
import stylingAreaPhoto from '../assets/about-values/about-styling-area.webp'
import '../styles/about.css'

const aboutBannerSlides = [
  { src: facialTreatmentMachine, alt: 'Facial treatment machine inside Rainbow Luxury Unisex Salon & Spa' },
  { src: stylingStations, alt: 'Styling chairs and mirrors inside Rainbow Luxury Unisex Salon & Spa' },
]

const aboutValuesPhotos = [
  { src: hairStylingPhoto, alt: 'Stylist creating a layered hairstyle', caption: 'Thoughtful styling' },
  { src: spaTreatmentRoomPhoto, alt: 'Warmly lit spa treatment room', caption: 'Time to unwind' },
  { src: welcomeAreaPhoto, alt: 'Comfortable salon waiting area', caption: 'A warm welcome' },
  { src: stylingAreaPhoto, alt: 'Styling chairs and mirrors inside Rainbow Salon', caption: 'Our salon' },
]

function AboutBannerCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = () => setReducedMotion(preference.matches)
    preference.addEventListener('change', updatePreference)
    return () => preference.removeEventListener('change', updatePreference)
  }, [])

  useEffect(() => {
    if (paused || reducedMotion) return undefined
    const intervalId = window.setInterval(() => {
      setActiveIndex(index => (index + 1) % aboutBannerSlides.length)
    }, 1800)
    return () => window.clearInterval(intervalId)
  }, [paused, reducedMotion])

  return <div
    className="about-banner-carousel"
    data-about-reveal="up"
    role="region"
    aria-roledescription="carousel"
    aria-label="Rainbow salon and treatment photos"
    onMouseEnter={() => setPaused(true)}
    onMouseLeave={() => setPaused(false)}
    onFocus={() => setPaused(true)}
    onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false)
    }}
  >
    <div className="about-banner-track">
      {aboutBannerSlides.map((slide, index) => <div
        className={`about-banner-slide${index === activeIndex ? ' active' : ''}`}
        key={slide.src}
        aria-hidden={index !== activeIndex}
      >
        <img src={slide.src} alt={slide.alt} loading={index === 0 ? 'eager' : 'lazy'} fetchPriority={index === 0 ? 'high' : 'auto'} decoding="async" draggable="false" />
      </div>)}
    </div>
    <div className="about-banner-controls" role="group" aria-label="Choose an About page photo">
      {aboutBannerSlides.map((slide, index) => <button
        key={slide.src}
        type="button"
        aria-label={`Show About photo ${index + 1} of ${aboutBannerSlides.length}`}
        aria-pressed={index === activeIndex}
        onClick={() => setActiveIndex(index)}
      />)}
    </div>
  </div>
}

export default function About() {
  const aboutPageRef = useRef(null)

  useEffect(() => {
    const aboutPage = aboutPageRef.current
    if (!aboutPage || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return undefined

    const revealTargets = aboutPage.querySelectorAll('[data-about-reveal]')
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('about-is-visible')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.16, rootMargin: '0px 0px -24px 0px' })

    aboutPage.classList.add('about-motion-ready')
    revealTargets.forEach(target => observer.observe(target))

    return () => {
      observer.disconnect()
      aboutPage.classList.remove('about-motion-ready')
    }
  }, [])

  return <div ref={aboutPageRef} className="about-page">
    <section className="about-page-banner">
      <div className="container about-page-banner-grid">
        <div className="about-page-banner-copy" data-about-reveal="left">
          <span className="eyebrow">About Rainbow</span>
          <h1>Beauty has a place for <em>everyone.</em></h1>
          <p>Thoughtful beauty care, a warm welcome, and room to be yourself.</p>
        </div>
        <AboutBannerCarousel />
      </div>
    </section>
    <section className="section">
      <div className="container editorial-grid">
        <img
          className="about-story-image"
          src={salonReception}
          alt="Rainbow Luxury Unisex Salon & Spa reception with its logo"
          data-about-reveal="left"
        />
        <div data-about-reveal="right">
          <SectionHeading eyebrow="Our story" title="A local salon built on care" align="left"/>
          <p className="lead">Rainbow Luxury Unisex Salon & Spa is a welcoming beauty destination in Jangareddygudem, where thoughtful care meets personal style.</p>
          <p>From a fresh haircut or a new colour to a facial or a relaxing spa visit, we want every experience to feel comfortable, considered, and uniquely yours. Women, men, and everyone in between are welcome here.</p>
          <p className="about-story-tagline">Your style. Your comfort. Your Rainbow.</p>
        </div>
      </div>
    </section>
    <section className="section soft-section">
      <div className="container">
        <div className="value-grid">
          <article data-about-reveal="up">
            <Heart/>
            <h3>Our mission</h3>
            <p>Make every guest feel seen, cared for, and confident through thoughtful service.</p>
          </article>
          <article data-about-reveal="up">
            <ShieldCheck/>
            <h3>Our vision</h3>
            <p>Build a trusted local beauty destination where style, comfort, and inclusion belong together.</p>
          </article>
          <article data-about-reveal="up">
            <Users/>
            <h3>Our promise</h3>
            <p>A warm welcome and a judgment-free experience for every identity.</p>
          </article>
        </div>
        <div className="section-heading about-values-gallery-heading" data-about-reveal="up">
          <span className="eyebrow">Inside Rainbow</span>
          <h2>Thoughtful care in every detail</h2>
          <p>A glimpse of the styling, comfort, and care waiting for you.</p>
        </div>
        <div className="about-values-gallery">
          {aboutValuesPhotos.map(photo => <figure key={photo.src} data-about-reveal="up">
            <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
            <figcaption>{photo.caption}</figcaption>
          </figure>)}
        </div>
      </div>
    </section>
    <section className="section">
      <div className="container stats-grid">
        <div data-about-reveal="up"><strong>7</strong><span>Beauty categories</span></div>
        <div data-about-reveal="up"><strong>Daily</strong><span>Open until 10 PM</span></div>
        <div data-about-reveal="up"><strong>100%</strong><span>Inclusive service</span></div>
      </div>
    </section>
  </div>
}
