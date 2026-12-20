import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import BookAppointmentButton from './BookAppointmentButton'

export default function ServiceBanner({ page }) {
  const reduceMotion = useReducedMotion()

  return <section className={`service-banner service-banner-${page.audience}${page.bannerArtwork ? ' service-banner-has-artwork' : ''}`}>
    {page.bannerArtwork && <div className="service-banner-artwork">
      <img className="service-banner-artwork-image" src={page.bannerImage} alt={page.bannerAlt} fetchPriority="high" decoding="async" />
      <BookAppointmentButton
        category={page.bookingCategory}
        className="service-banner-artwork-booking"
        ariaLabel={`Book an appointment for ${page.audience === 'men' ? "men's" : "women's"} services`}
      >
        <span className="sr-only">Book Appointment</span>
      </BookAppointmentButton>
    </div>}
    <div className={page.bannerArtwork ? 'service-banner-mobile-fallback' : ''}>
    <img className="service-banner-image" src={page.mobileBannerImage || page.bannerImage} alt={page.bannerArtwork ? '' : page.bannerAlt} fetchPriority="high" decoding="async" />
    <div className="service-banner-shade" aria-hidden="true" />
    <div className="container service-banner-content">
      <nav className="service-breadcrumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link><span aria-hidden="true">/</span>
        <Link to="/services">Services</Link><span aria-hidden="true">/</span>
        <span aria-current="page">{page.audience === 'men' ? 'Men' : 'Women'}</span>
      </nav>
      <motion.div
        className="service-banner-copy"
        initial={reduceMotion ? false : { opacity: 0, x: -18 }}
        animate={reduceMotion ? undefined : { opacity: 1, x: 0 }}
        transition={{ duration: 0.55 }}
      >
        <span className="service-banner-eyebrow">Rainbow Luxury Salon &amp; Spa</span>
        <h1>{page.title}</h1>
        <p className="service-banner-subtitle">{page.subtitle}</p>
        <p className="service-banner-description">{page.description}</p>
        <BookAppointmentButton category={page.bookingCategory} className="button service-banner-button" />
      </motion.div>
    </div>
    </div>
  </section>
}
