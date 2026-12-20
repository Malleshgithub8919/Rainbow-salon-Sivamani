import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock, MapPin } from 'lucide-react'
import SectionHeading from '../components/common/SectionHeading'
import { WhatsAppIcon } from '../components/common/BrandIcons'
import ServicesSection from '../components/services/ServicesSection'
import ServiceCategoryCard from '../components/services/ServiceCategoryCard'
import { galleryItems } from '../data/gallery'
import { servicePages } from '../data/servicePages'
import { testimonials } from '../data/testimonials'
import { whatsappUrl } from '../utils/whatsapp'
import storefrontTwo from '../assets/salon-storefront-2.webp'
import rainbowWideBanner from '../assets/home-banner/rainbow-wide-banner.webp'
import generatedHomeBanner from '../assets/home-banner/rainbow-home-banner-generated.png'
import salonRoom from '../assets/about-salon-room.webp'
import salonStylingAisle from '../assets/gallery/salon-styling-aisle.webp'

const homeBannerSlides = [
  { src: rainbowWideBanner, alt: 'Rainbow Luxury salon services and beauty banner', width: 2172, height: 724 },
  { src: generatedHomeBanner, alt: 'Rainbow Luxury salon interior and services banner', width: 2170, height: 720 },
]

const homeGalleryItems = galleryItems.filter(item => item.showOnHome)
const mapLocationQuery = encodeURIComponent('Rainbow Luxury Unisex Salon & Spa, Aswaraopeta Road, opposite HP Petrol Bunk, Jangareddygudem, Andhra Pradesh 534447')
const mapEmbedUrl = `https://www.google.com/maps?q=${mapLocationQuery}&output=embed`
const mapDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${mapLocationQuery}`

function HomeBannerCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = () => setReducedMotion(preference.matches)
    preference.addEventListener('change', updatePreference)
    return () => preference.removeEventListener('change', updatePreference)
  }, [])

  useEffect(() => {
    if (reducedMotion) return undefined
    const intervalId = window.setInterval(() => {
      setActiveIndex(index => (index + 1) % homeBannerSlides.length)
    }, 4000)
    return () => window.clearInterval(intervalId)
  }, [reducedMotion])

  const activeSlide = homeBannerSlides[activeIndex]

  return <section className="home-banner-section">
    <div
      className="home-banner-carousel"
      style={{
        '--banner-image': `url("${activeSlide.src}")`,
        '--banner-aspect-ratio': `${activeSlide.width} / ${activeSlide.height}`,
        '--banner-mobile-aspect-ratio': `${activeSlide.mobileWidth || activeSlide.width} / ${activeSlide.mobileHeight || activeSlide.height}`,
      }}
      role="region"
      aria-roledescription="carousel"
      aria-label="Rainbow salon home banners"
    >
      <div className="home-banner-slides">
        {homeBannerSlides.map((slide, index) => <picture
          className={`home-banner-slide${index === activeIndex ? ' active' : ''}`}
          key={slide.src}
          aria-hidden={index !== activeIndex}
        >
          <img
            src={slide.src}
            alt={slide.alt}
            draggable="false"
            loading={index === 0 ? 'eager' : 'lazy'}
            fetchPriority={index === 0 ? 'high' : 'auto'}
            decoding="async"
          />
        </picture>)}
      </div>
    </div>
  </section>
}

export default function Home() {
  return <div className="home-page">
    <h1 className="sr-only">Rainbow Luxury Unisex Salon & Spa in Jangareddygudem</h1>
    <HomeBannerCarousel />
    <section className="section home-video-section">
      <div className="container">
        <SectionHeading eyebrow="Inside Rainbow" title="A glimpse of the salon" />
        <div className="home-video-frame">
          <video
            className="home-video"
            controls
            playsInline
            preload="metadata"
            poster={storefrontTwo}
            aria-label="Video tour of Rainbow Luxury Unisex Salon & Spa"
          >
            <source src="/videos/salon-tour.mp4" type="video/mp4" />
            Your browser does not support embedded video.
          </video>
        </div>
      </div>
    </section>
    <section className="section home-about-section">
      <div className="container home-about-grid">
        <div className="home-about-copy">
          <span className="eyebrow">Get to know us</span>
          <h2>About Us</h2>
          <p>Rainbow Luxury Unisex Salon & Spa is a welcoming place in Jangareddygudem for hair, grooming, beauty and spa care.</p>
          <p>From everyday styling to a special occasion, we listen to what you want and help make each visit relaxed and personal.</p>
        </div>
        <img
          className="home-about-image"
          src={salonRoom}
          alt="Interior of Rainbow Luxury Unisex Salon & Spa, with styling chairs and mirrors"
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
    <section className="section home-services-section">
      <div className="container">
        <SectionHeading eyebrow="Explore our menu" title="Services" text="Find the right hair, beauty and grooming services for you." />
        <div className="home-service-categories service-category-cards">
          {['men', 'women'].map((category, index) => {
            const page = servicePages[category]
            return <ServiceCategoryCard
              key={category}
              category={category}
              title={category === 'men' ? "Men's Services" : "Women's Services"}
              description={page.categoryDescription}
              image={page.categoryImage}
              imageAlt={page.categoryImageAlt}
              menuImage={page.menuImage}
              index={index}
            />
          })}
        </div>
      </div>
    </section>
    <ServicesSection audience="women" />
    <ServicesSection audience="gents" />
    <section className="section why-section">
      <div className="container why-grid">
        <img
          src={salonStylingAisle}
          alt="Bright styling aisle with mirrors and chairs at Rainbow Luxury Unisex Salon & Spa"
          loading="lazy"
          decoding="async"
        />
        <div>
          <SectionHeading
            eyebrow="Why choose Rainbow"
            title="Care that centres you"
            text="Thoughtful service, a welcoming space and beauty care shaped around you."
            align="left"
          />
          <div className="why-list">
            <div><span>01</span><p><strong>A warm, inclusive welcome</strong><br />A comfortable, judgment-free salon for women, men and everyone in between.</p></div>
            <div><span>02</span><p><strong>Personal attention</strong><br />We listen to your preferences and help you choose services that feel right.</p></div>
            <div><span>03</span><p><strong>Care for every occasion</strong><br />Explore hair, grooming, beauty and spa services in one place.</p></div>
            <div><span>04</span><p><strong>Easy to plan your visit</strong><br />Open daily from 7:00 AM to 10:00 PM in Jangareddygudem.</p></div>
          </div>
        </div>
      </div>
    </section>
    <section className="section home-testimonials-section">
      <div className="container">
        <SectionHeading
          eyebrow="Guest stories"
          title="A little love from our guests"
          text="Thoughtful care and personal attention make every visit special."
        />
        <div className="testimonials">
          {testimonials.map(testimonial => <article key={testimonial.name}>
            <span className="eyebrow">{testimonial.service}</span>
            <blockquote>“{testimonial.quote}”</blockquote>
            <p><strong>{testimonial.name}</strong><small>Rainbow guest</small></p>
          </article>)}
        </div>
      </div>
    </section>
    <section className="section home-gallery-section">
      <div className="container">
        <SectionHeading
          eyebrow="Our gallery"
          title="A look inside Rainbow"
          text="Explore our salon, spa spaces and the details that make every visit special."
        />
        <div className="home-gallery-grid" aria-label="Rainbow salon and spa photos">
          {homeGalleryItems.map(item => <figure className="home-gallery-item" key={item.id}>
            <div className="home-gallery-image-frame">
              <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
            </div>
            <figcaption>{item.title}</figcaption>
          </figure>)}
        </div>
        <div className="home-gallery-action">
          <Link className="home-gallery-view-all" to="/gallery">View full gallery <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
    <section className="section home-location-section">
      <div className="container">
        <SectionHeading eyebrow="Visit us" title="Find Rainbow on the map" text="Plan your visit to Rainbow Luxury Unisex Salon & Spa in Jangareddygudem." />
        <div className="home-location-grid">
          <div className="home-location-map">
            <iframe
              title="Rainbow Luxury Unisex Salon & Spa on Google Maps"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="home-location-details">
            <span className="eyebrow">Rainbow Luxury Unisex Salon & Spa</span>
            <h3>We look forward to welcoming you.</h3>
            <div className="home-location-address">
              <MapPin size={20} aria-hidden="true" />
              <p>Aswaraopeta Road, opposite HP Petrol Bunk,<br />Jangareddygudem, Andhra Pradesh 534447</p>
            </div>
            <div className="home-location-hours">
              <Clock size={18} aria-hidden="true" />
              <span>Open daily · 7:00 AM – 10:00 PM</span>
            </div>
            <a className="button home-location-directions" href={mapDirectionsUrl} target="_blank" rel="noreferrer">
              Open directions in Google Maps <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
    <section className="section hours-section"><div className="container hours-grid"><div><span className="eyebrow">Plan your visit</span><h2>Open every day,<br/>until 10:00 PM.</h2><p><Clock size={18}/> Monday – Sunday · 7:00 AM – 10:00 PM</p></div><div className="booking-panel"><h3>Ready for your next look?</h3><p>Send a request and the salon team will confirm through WhatsApp.</p><a className="button" href={whatsappUrl('Hello, I would like to book an appointment at Rainbow Luxury Salon & Spa.')} target="_blank" rel="noreferrer"><WhatsAppIcon size={18} className="whatsapp-brand-icon" />Request appointment</a></div></div></section>
  </div>
}
