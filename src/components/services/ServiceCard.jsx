import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { formatServicePrice } from '../../data/services'
import { getCatalogService } from '../../data/servicePages'
import BookAppointmentButton from './BookAppointmentButton'

export default function ServiceCard({ audience, item, isClone = false }) {
  const reduceMotion = useReducedMotion()

  if (!item.service) {
    const service = getCatalogService(audience, item.serviceId)
    const priceService = item.priceServiceId ? getCatalogService(audience, item.priceServiceId) : service
    const bookingCategory = audience === 'men' ? 'gents' : 'women'

    return <motion.article
      className="catalog-service-card"
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: (item.index % 4) * 0.06 }}
      whileHover={reduceMotion ? undefined : { y: -5 }}
    >
      <div className="catalog-service-image">
        <img src={item.image} alt={item.imageAlt} loading="lazy" decoding="async" />
      </div>
      <div className="catalog-service-content">
        <span className="catalog-service-icon" aria-hidden="true"><Sparkles size={16} /></span>
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <div className="catalog-service-footer">
          {priceService && <span className="catalog-service-price">{item.pricePrefix}{formatServicePrice(priceService, 'regular')}</span>}
          <BookAppointmentButton category={bookingCategory} serviceId={service?.id} className="catalog-service-book">
            Book Now
          </BookAppointmentButton>
        </div>
      </div>
    </motion.article>
  }

  const { category, description, service } = item
  const memberPrice = service.memberPrice === null
    ? 'Regular Only'
    : formatServicePrice(service, 'member')

  return <article
    className="home-premium-service-card"
    role="group"
    aria-roledescription="slide"
    aria-label={`${category}: ${service.name}`}
    aria-hidden={isClone || undefined}
  >
    <div className="home-premium-service-icon" aria-hidden="true"><Sparkles size={19} /></div>
    <span className="home-premium-service-category">{category}</span>
    <h3>{service.name}</h3>
    <p>{description}</p>
    <div className="home-premium-service-prices">
      <div>
        <span>Regular Price</span>
        <strong>{formatServicePrice(service, 'regular')}</strong>
      </div>
      <div>
        <span>Member Price</span>
        <strong>{memberPrice}</strong>
      </div>
    </div>
    <Link
      className="home-premium-service-link"
      to={`/booking?category=${audience}&service=${encodeURIComponent(service.id)}`}
      tabIndex={isClone ? -1 : undefined}
    >
      Explore service <ArrowRight size={16} aria-hidden="true" />
    </Link>
  </article>
}
