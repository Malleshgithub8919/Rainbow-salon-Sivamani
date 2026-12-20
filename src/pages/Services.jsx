import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Search, X } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import ServiceBookingDialog from '../components/services/ServiceBookingDialog'
import { formatServicePrice, serviceCategories } from '../data/services'
import mensServiceBannerImage from '../assets/mens-service-menu-banner.png'
import womensServiceBannerImage from '../assets/womens-service-menu-banner.png'

const categoryOrder = {
  women: [
    'Haircuts',
    'Hair Styling & Treatments',
    'Hair Colouring',
    'Facials',
    'Clean Up',
    'De-Tan',
    'Waxing',
    'Threading',
    'Head & Body Massage',
    'Manicure & Pedicure',
    'Make-Up & Draping',
    'Mehandi Art',
    'Special Services',
  ],
  gents: [
    'Haircut & Beard',
    'Hair Styling & Treatments',
    'Hair Colouring',
    'Head & Body Massage',
    'Facials & Clean Up',
    'De-Tan',
    'Manicure & Pedicure',
    'Groom Makeup & Special Services',
  ],
}

function isTwentyPercentOff(service) {
  if (service.memberPrice === null || service.memberPrice * 5 !== service.regularPrice * 4) return false
  return !service.regularPriceMax || service.memberPriceMax * 5 === service.regularPriceMax * 4
}

export default function Services() {
  const [searchParams, setSearchParams] = useSearchParams()
  const requestedGender = searchParams.get('gender')
  const legacyCategory = searchParams.get('category')
  const category = requestedGender === 'men'
    ? 'gents'
    : requestedGender === 'women'
      ? 'women'
      : legacyCategory === 'gents' || legacyCategory === 'men'
        ? 'gents'
        : 'women'
  const [activeGroup, setActiveGroup] = useState(() => serviceCategories[category][0].category)
  const [search, setSearch] = useState('')
  const [booking, setBooking] = useState({ open: false, service: null })
  const pricingRef = useRef(null)
  const previousCategory = useRef(category)
  const reduceMotion = useReducedMotion()
  const services = serviceCategories[category]
  const groups = useMemo(() => {
    const availableGroups = [...new Set(services.map(service => service.category))]
    return [
      ...categoryOrder[category].filter(group => availableGroups.includes(group)),
      ...availableGroups.filter(group => !categoryOrder[category].includes(group)),
    ]
  }, [category, services])
  const selectedGroup = groups.includes(activeGroup) ? activeGroup : groups[0]

  useEffect(() => {
    if (previousCategory.current === category) return
    previousCategory.current = category
    setActiveGroup(serviceCategories[category][0].category)
    setSearch('')
  }, [category])

  useEffect(() => {
    if (activeGroup !== selectedGroup) setActiveGroup(selectedGroup)
  }, [activeGroup, selectedGroup])

  const activeServices = useMemo(
    () => services.filter(service => service.category === selectedGroup),
    [selectedGroup, services],
  )
  const visibleServices = useMemo(() => {
    const query = search.trim().toLocaleLowerCase()
    return query
      ? activeServices.filter(service => service.name.toLocaleLowerCase().includes(query))
      : activeServices
  }, [activeServices, search])

  const changeAudience = nextCategory => {
    if (nextCategory === category) return
    setActiveGroup(serviceCategories[nextCategory][0].category)
    setSearch('')
    setSearchParams({ gender: nextCategory === 'gents' ? 'men' : 'women' })
  }

  const selectGroup = group => {
    setActiveGroup(group)
    window.requestAnimationFrame(() => pricingRef.current?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    }))
  }

  const openBooking = service => setBooking({ open: true, service })
  const closeBooking = () => setBooking({ open: false, service: null })

  return <div className="service-menu-page">
    <section className={`service-menu-hero service-menu-hero-${category === 'gents' ? 'men' : 'women'} service-menu-hero-has-artwork`}>
      <div className="container service-menu-hero-inner">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={category}
            className="service-menu-hero-artwork"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: reduceMotion ? 0 : .2 }}
          >
            <h1 className="sr-only">{category === 'gents' ? "Men's Grooming & Styling" : "Women's Beauty & Styling"}</h1>
            <img
              src={category === 'gents' ? mensServiceBannerImage : womensServiceBannerImage}
              alt={category === 'gents'
                ? 'Rainbow Luxury men’s grooming banner featuring haircut, styling, beard care, shaving, facial, hair spa and head massage services'
                : 'Rainbow Luxury women’s beauty banner featuring haircuts, styling, facial, skin care, bridal makeup, nail art, waxing and spa services'}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
            <button
              type="button"
              onClick={() => openBooking(null)}
              aria-label={`Book an appointment for ${category === 'gents' ? "men's" : "women's"} services`}
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>

    <section className="service-menu-content">
      <div className="container">
        <div className="service-menu-toolbar">
          <div className="service-audience-tabs" role="tablist" aria-label="Choose a service menu">
            <button
              id="women-services-tab"
              type="button"
              role="tab"
              aria-selected={category === 'women'}
              aria-controls="service-pricing-panel"
              className={category === 'women' ? 'active' : ''}
              onClick={() => changeAudience('women')}
            >Women</button>
            <button
              id="gents-services-tab"
              type="button"
              role="tab"
              aria-selected={category === 'gents'}
              aria-controls="service-pricing-panel"
              className={category === 'gents' ? 'active' : ''}
              onClick={() => changeAudience('gents')}
            >Gents</button>
          </div>
          <label className="service-menu-search">
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              value={search}
              onChange={event => setSearch(event.target.value)}
              placeholder="Search in this category"
              aria-label="Search services in the selected category"
            />
            {search && <button type="button" onClick={() => setSearch('')} aria-label="Clear service search"><X size={16} /></button>}
          </label>
        </div>

        <nav className="service-category-nav" aria-label={`${category === 'women' ? "Women's" : "Gents"} service categories`}>
          {groups.map((group, index) => <button
            type="button"
            key={group}
            className={selectedGroup === group ? 'active' : ''}
            aria-pressed={selectedGroup === group}
            onClick={() => selectGroup(group)}
          >
            <span>{String(index + 1).padStart(2, '0')}</span>{group}
          </button>)}
        </nav>

        <section
          id="service-pricing-panel"
          className="service-pricing-section"
          ref={pricingRef}
          role="tabpanel"
          aria-labelledby={category === 'women' ? 'women-services-tab' : 'gents-services-tab'}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${category}-${selectedGroup}`}
              className="service-pricing-content"
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: reduceMotion ? 0 : .22 }}
            >
              <div className="service-pricing-title">
                <span>{category === 'women' ? "Women's services" : "Gents services"} · {String(groups.indexOf(selectedGroup) + 1).padStart(2, '0')}</span>
                <h2>{selectedGroup}</h2>
              </div>

              <div className="service-pricing-table" role="table" aria-label={`${activeGroup} service prices`}>
                <div className="service-pricing-head" role="row">
                  <span role="columnheader">Service</span><span role="columnheader">Regular Price</span><span role="columnheader">Member Price</span><span role="columnheader">Booking</span>
                </div>
                {visibleServices.length > 0 && <ul className="service-pricing-list" role="rowgroup">
                  {visibleServices.map(service => <li className="service-pricing-row" role="row" key={service.id}>
                    <span className="service-pricing-name" role="cell">{service.name}</span>
                    <span className="service-pricing-rate service-pricing-regular" role="cell">
                      <span className="service-pricing-mobile-label">Regular</span>
                      <strong>{formatServicePrice(service, 'regular')}</strong>
                    </span>
                    <span className={`service-pricing-rate service-pricing-member${service.memberPrice === null ? ' regular-only' : ''}`} role="cell">
                      <span className="service-pricing-mobile-label">Member</span>
                      {service.memberPrice === null
                        ? <strong>Regular Price Only</strong>
                        : <><strong>{formatServicePrice(service, 'member')}</strong>{isTwentyPercentOff(service) && <span className="service-discount-badge">20% OFF</span>}</>}
                    </span>
                    <span className="service-pricing-booking" role="cell">
                      <button className="service-book-button" type="button" onClick={() => openBooking(service)}>
                        Book Now <ArrowUpRight size={16} aria-hidden="true" />
                      </button>
                    </span>
                  </li>)}
                </ul>}
              </div>
              {visibleServices.length === 0 && <p className="service-search-empty">No services in this category match “{search}”. Try another search.</p>}
              <p className="service-pricing-note">Member rates and 20% discounts apply only where shown; services without a member rate are marked Regular Price Only.</p>
            </motion.div>
          </AnimatePresence>
        </section>
      </div>
    </section>

    <div className="service-mobile-booking-bar">
      <span>{category === 'women' ? 'Women' : 'Gents'} · {selectedGroup}</span>
      <button type="button" onClick={() => openBooking(null)}>Book Appointment <ArrowUpRight size={17} aria-hidden="true" /></button>
    </div>

    <ServiceBookingDialog
      open={booking.open}
      category={category}
      services={activeServices}
      initialService={booking.service}
      onClose={closeBooking}
    />
  </div>
}
