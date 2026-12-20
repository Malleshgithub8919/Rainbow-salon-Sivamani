import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { formatServicePrice, getServicePriceRange, serviceCategories } from '../data/services'
import { toDateInputValue, formatDate } from '../utils/dateUtils'
import { isValidIndianMobile } from '../utils/validation'
import { PHONE_NUMBER, WHATSAPP_NUMBER, whatsappUrl } from '../utils/whatsapp'
import { WhatsAppIcon } from '../components/common/BrandIcons'
import mensServiceBanner from '../assets/mens-service-menu-banner.png'
import womensServiceBanner from '../assets/womens-service-menu-banner.png'
import bookingBanner from '../assets/home-banner/rainbow-home-banner-generated.png'
import '../styles/booking.css'

const steps = ['Choose services', 'Select services', 'Date & time', 'Your details']
const timeSlots = Array.from({ length: 16 }, (_, index) => `${String(index + 7).padStart(2, '0')}:00`)

const categoryDescriptions = {
  'Haircuts': 'Salon haircut options shaped around your style and preferences.',
  'Haircut & Beard': 'Haircut and beard grooming options from the current salon menu.',
  'Hair Styling & Treatments': 'Hair styling and care options selected from the salon menu.',
  'Hair Colouring': 'Hair-colour options from the salon menu, with listed price ranges preserved.',
  'Facials': 'Facial services selected from the current salon menu.',
  'Facials & Clean Up': 'Facial and clean-up services selected from the current salon menu.',
  'Clean Up': 'Clean-up options from the current salon menu.',
  'De-Tan': 'De-tan services from the current salon menu.',
  'Waxing': 'Waxing options from the current salon menu.',
  'Threading': 'Threading services from the current salon menu.',
  'Head & Body Massage': 'Massage and body-care options from the current salon menu.',
  'Manicure & Pedicure': 'Hand and foot care services from the current salon menu.',
  'Make-Up & Draping': 'Make-up, hair styling and draping services from the current salon menu.',
  'Mehandi Art': 'Mehandi designs and services from the current salon menu.',
  'Special Services': 'Specialist services from the current salon menu.',
  'Groom Makeup & Special Services': 'Groom styling and specialist services from the current salon menu.',
}

const formatINR = amount => `₹${amount.toLocaleString('en-IN')}`

function formatPriceRange(range) {
  return range.min === range.max
    ? formatINR(range.min)
    : `${formatINR(range.min)}–${formatINR(range.max)}`
}

function formatTimeSlot(value) {
  const [hourPart, minutePart] = value.split(':')
  const hour = Number(hourPart)
  return `${hour % 12 || 12}:${minutePart} ${hour < 12 ? 'AM' : 'PM'}`
}

function BookingBanner() {
  return <img
    className="booking-banner-image"
    src={bookingBanner}
    alt="Rainbow Luxury Unisex Salon & Spa services and salon interior"
    fetchPriority="high"
    decoding="async"
  />
}

function readBookingCategory(params) {
  const category = params.get('gender') || params.get('category')
  if (category === 'men' || category === 'gents') return 'gents'
  if (category === 'women') return 'women'
  return null
}

function BookingSummary({
  category,
  selectedServices,
  priceType,
  setPriceType,
  totals,
  onToggleService,
}) {
  const savings = {
    min: Math.max(0, totals.regular.min - totals.member.min),
    max: Math.max(0, totals.regular.max - totals.member.max),
  }
  const estimate = priceType === 'member' ? totals.member : totals.regular

  return <aside className="luxury-booking-summary" aria-label="Live booking summary">
    <div className="luxury-summary-heading">
      <span>Live booking summary</span>
      <h2>{selectedServices.length ? `${selectedServices.length} selected` : 'Your selection'}</h2>
      <p>{category === 'gents' ? 'Men’s services' : 'Women’s services'}</p>
    </div>

    {selectedServices.length
      ? <ul className="luxury-summary-services">
        {selectedServices.map(service => <li key={service.id}>
          <div>
            <strong>{service.name}</strong>
            <small>{service.category}</small>
          </div>
          <div className="luxury-summary-service-action">
            <span>{formatServicePrice(service, priceType)}</span>
            <button type="button" onClick={() => onToggleService(service.id)} aria-label={`Remove ${service.name}`}>
              <Trash2 size={15} aria-hidden="true" />
            </button>
          </div>
        </li>)}
      </ul>
      : <p className="luxury-summary-empty">Your selected services will appear here. Choose one or more services to continue.</p>}

    <div className="luxury-price-toggle" role="group" aria-label="Choose estimated price type">
      <button type="button" aria-pressed={priceType === 'regular'} className={priceType === 'regular' ? 'active' : ''} onClick={() => setPriceType('regular')}>Regular</button>
      <button type="button" aria-pressed={priceType === 'member'} className={priceType === 'member' ? 'active' : ''} onClick={() => setPriceType('member')}>Member</button>
    </div>

    <dl className="luxury-summary-totals">
      <div><dt>Regular total</dt><dd>{formatPriceRange(totals.regular)}</dd></div>
      <div><dt>Member total</dt><dd>{formatPriceRange(totals.member)}</dd></div>
      <div className="luxury-summary-savings"><dt>Estimated savings</dt><dd>{formatPriceRange(savings)}</dd></div>
    </dl>
    <div className="luxury-summary-estimate">
      <span>Estimated amount · {priceType === 'member' ? 'Member' : 'Regular'}</span>
      <strong>{formatPriceRange(estimate)}</strong>
    </div>
    <p className="luxury-summary-note">Member prices are used where listed. Regular-only services remain at their listed price.</p>
  </aside>
}

export default function Booking() {
  const [params] = useSearchParams()
  const initialCategory = readBookingCategory(params)
  const preselectedServiceId = params.get('service')
  const preselectedService = initialCategory && preselectedServiceId
    ? serviceCategories[initialCategory].find(service => service.id === preselectedServiceId)
    : null
  const [category, setCategory] = useState(initialCategory)
  const [step, setStep] = useState(1)
  const [selected, setSelected] = useState(() => preselectedService ? [preselectedService.id] : [])
  const [activeServiceCategory, setActiveServiceCategory] = useState(() => (
    preselectedService?.category || (initialCategory ? serviceCategories[initialCategory][0].category : '')
  ))
  const [search, setSearch] = useState('')
  const [priceType, setPriceType] = useState('regular')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [customer, setCustomer] = useState({ name: '', phone: '', gender: '', whatsapp: '', notes: '' })
  const [error, setError] = useState('')
  const [confirmation, setConfirmation] = useState(null)
  const reduceMotion = useReducedMotion()
  const today = toDateInputValue(new Date())
  const services = category ? serviceCategories[category] : []

  const serviceGroups = useMemo(
    () => [...new Set(services.map(service => service.category))],
    [services],
  )
  const visibleServices = useMemo(() => {
    const query = search.trim().toLocaleLowerCase()
    return services.filter(service => (
      (activeServiceCategory === 'all' || service.category === activeServiceCategory)
      && (!query || service.name.toLocaleLowerCase().includes(query))
    ))
  }, [activeServiceCategory, search, services])
  const chosenServices = useMemo(
    () => services.filter(service => selected.includes(service.id)),
    [selected, services],
  )
  const totals = useMemo(() => chosenServices.reduce((total, service) => {
    const regular = getServicePriceRange(service, 'regular')
    const member = getServicePriceRange(service, 'member')
    return {
      regular: {
        min: total.regular.min + regular.min,
        max: total.regular.max + regular.max,
      },
      member: {
        min: total.member.min + member.min,
        max: total.member.max + member.max,
      },
    }
  }, {
    regular: { min: 0, max: 0 },
    member: { min: 0, max: 0 },
  }), [chosenServices])
  const estimatedTotal = priceType === 'member' ? totals.member : totals.regular
  const estimatedSavings = {
    min: Math.max(0, totals.regular.min - totals.member.min),
    max: Math.max(0, totals.regular.max - totals.member.max),
  }

  const selectCategory = nextCategory => {
    setCategory(nextCategory)
    setSelected([])
    setActiveServiceCategory(serviceCategories[nextCategory][0].category)
    setSearch('')
    setError('')
  }

  const toggleService = serviceId => {
    setSelected(current => current.includes(serviceId)
      ? current.filter(id => id !== serviceId)
      : [...current, serviceId])
    setError('')
  }

  const goBack = () => {
    setError('')
    setStep(current => Math.max(1, current - 1))
  }

  const continueBooking = () => {
    setError('')
    if (step === 1 && !category) {
      setError('Please choose Men’s or Women’s services to continue.')
      return
    }
    if (step === 2 && !chosenServices.length) {
      setError('Please select at least one service.')
      return
    }
    if (step === 3 && (!date || date < today)) {
      setError('Please choose today or a future appointment date.')
      return
    }
    if (step === 3 && !time) {
      setError('Please choose a preferred appointment time.')
      return
    }
    setStep(current => Math.min(4, current + 1))
  }

  const updateCustomer = (field, value) => {
    setCustomer(current => ({ ...current, [field]: value }))
    setError('')
  }

  const submitBooking = event => {
    event.preventDefault()
    setError('')
    if (!chosenServices.length) {
      setError('Please select at least one service.')
      setStep(2)
      return
    }
    if (!date || date < today) {
      setError('Please choose today or a future appointment date.')
      setStep(3)
      return
    }
    if (!time) {
      setError('Please choose a preferred appointment time.')
      setStep(3)
      return
    }
    if (!customer.name.trim()) {
      setError('Please enter your full name.')
      return
    }
    if (!isValidIndianMobile(customer.phone)) {
      setError('Please enter a valid 10-digit Indian mobile number.')
      return
    }
    if (!customer.gender) {
      setError('Please select your gender.')
      return
    }
    if (customer.whatsapp && !isValidIndianMobile(customer.whatsapp)) {
      setError('Please enter a valid 10-digit WhatsApp number or leave it blank.')
      return
    }

    const reference = `RBS-${Date.now().toString(36).toUpperCase()}`
    const categoryLabel = category === 'gents' ? 'Men' : 'Women'
    const rateLabel = priceType === 'member'
      ? 'Member rates where listed; regular-only rates otherwise'
      : 'Regular rates'
    const selectedServiceLines = chosenServices.map(service => (
      `- ${service.name}: regular ${formatServicePrice(service, 'regular')}; member ${service.memberPrice === null ? 'regular price only' : formatServicePrice(service, 'member')}`
    )).join('\n')
    const savings = {
      min: Math.max(0, totals.regular.min - totals.member.min),
      max: Math.max(0, totals.regular.max - totals.member.max),
    }
    const message = [
      'Hello, I would like to request a salon appointment.',
      '',
      `Booking reference: ${reference}`,
      `Service category: ${categoryLabel}`,
      `Customer name: ${customer.name.trim()}`,
      `Gender: ${customer.gender}`,
      `Mobile number: ${customer.phone}`,
      `WhatsApp number: ${customer.whatsapp || 'Not provided'}`,
      `Appointment date: ${formatDate(date)}`,
      `Preferred time: ${formatTimeSlot(time)}`,
      '',
      'Selected services:',
      selectedServiceLines,
      '',
      `Regular total: ${formatPriceRange(totals.regular)}`,
      `Member total: ${formatPriceRange(totals.member)}`,
      `Estimated savings: ${formatPriceRange(savings)}`,
      `Estimated amount (${rateLabel}): ${formatPriceRange(estimatedTotal)}`,
      `Special requests: ${customer.notes.trim() || 'None'}`,
      '',
      'This is a preferred appointment request. The salon will confirm availability, timing and final pricing.',
    ].join('\n')

    window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer')
    setConfirmation({ reference, message })
  }

  if (confirmation) {
    return <>
      <BookingBanner />
      <div className="luxury-booking-page luxury-booking-confirmation-page">
        <div className="container">
          <section className="luxury-booking-confirmation">
          <div className="luxury-confirmation-icon"><Check size={30} aria-hidden="true" /></div>
          <span className="luxury-booking-eyebrow">Appointment request</span>
          <h1>Your visit is one step closer.</h1>
          <p className="luxury-confirmation-intro">Send the prepared request through WhatsApp. The salon will confirm your preferred time and final pricing.</p>
          <div className="luxury-confirmation-status"><span /> Pending Confirmation</div>
          <div className="luxury-confirmation-reference">
            <span>Booking reference</span>
            <strong>{confirmation.reference}</strong>
          </div>
          <div className="luxury-confirmation-details">
            <div><span>Customer</span><strong>{customer.name.trim()}</strong></div>
            <div><span>Services</span><strong>{chosenServices.map(service => service.name).join(', ')}</strong></div>
            <div><span>Date &amp; time</span><strong>{formatDate(date)} · {formatTimeSlot(time)}</strong></div>
            <div><span>Estimated amount</span><strong>{formatPriceRange(estimatedTotal)}</strong></div>
          </div>
          <p className="luxury-confirmation-note">No appointment is reserved until the salon confirms it with you.</p>
          <div className="luxury-confirmation-actions">
            <a className="luxury-booking-primary-button" href={whatsappUrl(confirmation.message)} target="_blank" rel="noreferrer">
              <WhatsAppIcon size={18} aria-hidden="true" /> Confirm via WhatsApp
            </a>
            <a className="luxury-booking-secondary-button" href={`tel:+${WHATSAPP_NUMBER}`}>
              Call Salon · {PHONE_NUMBER}
            </a>
            <Link className="luxury-booking-home-link" to="/">Back to Home</Link>
          </div>
          </section>
        </div>
      </div>
    </>
  }

  const selectedAudienceLabel = category === 'gents' ? 'Men' : 'Women'

  return <>
    <BookingBanner />
    <div className={`luxury-booking-page${step > 1 ? ' has-mobile-booking-summary' : ''}`}>
      <div className="container">
      <header className="luxury-booking-intro">
        <span className="luxury-booking-eyebrow"><Sparkles size={14} aria-hidden="true" /> Rainbow Luxury Salon &amp; Spa</span>
        <h1>Make time for you.</h1>
        <p>Choose your services, tell us when you’d like to visit, and send a request to our salon team.</p>
      </header>

      <ol className="luxury-booking-progress" aria-label={`Step ${step} of 4: ${steps[step - 1]}`}>
        {steps.map((label, index) => {
          const number = index + 1
          const state = step === number ? 'current' : step > number ? 'complete' : ''
          return <li key={label} className={state}>
            <span className="luxury-progress-marker">{step > number ? <Check size={15} aria-hidden="true" /> : number}</span>
            <span className="luxury-progress-label">{label}</span>
          </li>
        })}
      </ol>

      <div className={`luxury-booking-layout${step > 1 ? ' has-summary' : ''}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.section
            key={step}
            className="luxury-booking-step-panel"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: reduceMotion ? 0 : .22 }}
            aria-labelledby={`booking-step-title-${step}`}
          >
            <div className="luxury-step-heading">
              <span>Step {step} of 4</span>
              <h2 id={`booking-step-title-${step}`}>
                {step === 1 && 'Who are we pampering today?'}
                {step === 2 && 'Choose your services'}
                {step === 3 && 'Choose a date & time'}
                {step === 4 && 'Your details'}
              </h2>
              <p>
                {step === 1 && 'Choose the menu that feels right for your visit.'}
                {step === 2 && 'Select as many services as you like; prices stay true to the current salon menu.'}
                {step === 3 && 'Share your preferred date and start time. The salon will confirm availability.'}
                {step === 4 && 'Review your appointment request and tell us how to reach you.'}
              </p>
            </div>

            {step === 1 && <div className="luxury-audience-grid">
              {[
                {
                  id: 'gents',
                  title: "Men's Services",
                  description: 'Premium grooming, haircuts, beard care and relaxing spa treatments.',
                  image: mensServiceBanner,
                  alt: 'Men’s grooming, haircut, beard and spa services banner',
                },
                {
                  id: 'women',
                  title: "Women's Services",
                  description: 'Luxury hair, beauty, bridal and spa services for your next visit.',
                  image: womensServiceBanner,
                  alt: 'Women’s beauty, bridal, hairstyling and spa services banner',
                },
              ].map(option => <button
                key={option.id}
                className={`luxury-audience-card${category === option.id ? ' selected' : ''}`}
                type="button"
                aria-pressed={category === option.id}
                onClick={() => selectCategory(option.id)}
              >
                <img src={option.image} alt={option.alt} loading="lazy" decoding="async" />
                <span className="luxury-audience-card-copy">
                  <span className="luxury-audience-card-title">{option.title}</span>
                  <span>{option.description}</span>
                  <span className="luxury-audience-card-select">{category === option.id ? 'Selected' : 'Choose this menu'} <ArrowRight size={16} aria-hidden="true" /></span>
                </span>
              </button>)}
            </div>}

            {step === 2 && <div className="luxury-service-picker">
              <div className="luxury-service-toolbar">
                <label className="luxury-service-search">
                  <Search size={18} aria-hidden="true" />
                  <input
                    type="search"
                    value={search}
                    onChange={event => setSearch(event.target.value)}
                    placeholder="Search services"
                    aria-label="Search services"
                  />
                </label>
                <span className="luxury-service-audience">{selectedAudienceLabel} menu</span>
              </div>
              <nav className="luxury-service-filters" aria-label={`${selectedAudienceLabel} service categories`}>
                <button type="button" className={activeServiceCategory === 'all' ? 'active' : ''} aria-pressed={activeServiceCategory === 'all'} onClick={() => setActiveServiceCategory('all')}>All services</button>
                {serviceGroups.map(group => <button
                  type="button"
                  key={group}
                  className={activeServiceCategory === group ? 'active' : ''}
                  aria-pressed={activeServiceCategory === group}
                  onClick={() => setActiveServiceCategory(group)}
                >{group}</button>)}
              </nav>
              {visibleServices.length
                ? <div className="luxury-service-card-grid">
                  {visibleServices.map(service => {
                    const isSelected = selected.includes(service.id)
                    return <article className={`luxury-service-card${isSelected ? ' selected' : ''}`} key={service.id}>
                      <div className="luxury-service-card-heading">
                        <span>{service.category}</span>
                        {isSelected && <Check size={17} aria-label="Selected" />}
                      </div>
                      <h3>{service.name}</h3>
                      <p>{categoryDescriptions[service.category] || 'Service details are confirmed by the salon.'}</p>
                      <div className="luxury-service-card-prices">
                        <div><span>Regular</span><strong>{formatServicePrice(service, 'regular')}</strong></div>
                        <div><span>Member</span><strong>{service.memberPrice === null ? 'Regular only' : formatServicePrice(service, 'member')}</strong></div>
                      </div>
                      <button
                        className={`luxury-service-select-button${isSelected ? ' selected' : ''}`}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => toggleService(service.id)}
                      >
                        {isSelected ? 'Selected' : 'Select service'} <Check size={15} aria-hidden="true" />
                      </button>
                    </article>
                  })}
                </div>
                : <div className="luxury-service-empty">
                  <Search size={22} aria-hidden="true" />
                  <strong>No services found</strong>
                  <span>Try a different search or service category.</span>
                </div>}
            </div>}

            {step === 3 && <div className="luxury-date-time-grid">
              <div className="luxury-date-card">
                <span className="luxury-date-card-icon"><CalendarDays size={20} aria-hidden="true" /></span>
                <label htmlFor="booking-date">Preferred appointment date</label>
                <input id="booking-date" type="date" min={today} value={date} onChange={event => { setDate(event.target.value); setError('') }} />
                <p>Past dates are unavailable. Choose today or a future date.</p>
              </div>
              <div className="luxury-time-card">
                <div className="luxury-time-card-heading">
                  <span className="luxury-date-card-icon"><Clock3 size={20} aria-hidden="true" /></span>
                  <div><strong>Preferred start time</strong><small>Salon hours · 7:00 AM–10:00 PM</small></div>
                </div>
                <div className="luxury-time-slots" role="group" aria-label="Preferred appointment time">
                  {timeSlots.map(slot => <button
                    key={slot}
                    type="button"
                    className={time === slot ? 'selected' : ''}
                    aria-pressed={time === slot}
                    onClick={() => { setTime(slot); setError('') }}
                  >{formatTimeSlot(slot)}</button>)}
                </div>
                <p>These are preferred times, not live availability. The salon will confirm your appointment.</p>
              </div>
            </div>}

            {step === 4 && <form id="luxury-booking-form" className="luxury-customer-form" onSubmit={submitBooking} noValidate>
              <div className="luxury-customer-fields">
                <label>
                  <span>Full name</span>
                  <input value={customer.name} onChange={event => updateCustomer('name', event.target.value)} autoComplete="name" placeholder="Your full name" />
                </label>
                <label>
                  <span>Mobile number</span>
                  <input value={customer.phone} onChange={event => updateCustomer('phone', event.target.value.replace(/\D/g, '').slice(0, 10))} inputMode="numeric" autoComplete="tel" placeholder="10-digit Indian mobile" />
                </label>
                <label>
                  <span>Gender</span>
                  <select value={customer.gender} onChange={event => updateCustomer('gender', event.target.value)}>
                    <option value="">Select an option</option>
                    <option value="Woman">Woman</option>
                    <option value="Man">Man</option>
                    <option value="Prefer not to say">Prefer not to say</option>
                  </select>
                </label>
                <label>
                  <span>WhatsApp number <small>Optional</small></span>
                  <input value={customer.whatsapp} onChange={event => updateCustomer('whatsapp', event.target.value.replace(/\D/g, '').slice(0, 10))} inputMode="numeric" autoComplete="tel" placeholder="If different from mobile" />
                </label>
                <label className="luxury-customer-notes">
                  <span>Special requests <small>Optional</small></span>
                  <textarea rows="3" value={customer.notes} onChange={event => updateCustomer('notes', event.target.value)} placeholder="Share any preferences with our team" />
                </label>
              </div>

              <section className="luxury-final-review" aria-label="Final appointment summary">
                <div className="luxury-final-review-heading">
                  <span>Final review</span>
                  <h3>{category === 'gents' ? 'Men’s appointment' : 'Women’s appointment'}</h3>
                </div>
                <ul>
                  {chosenServices.map(service => <li key={service.id}>
                    <span>{service.name}</span>
                    <strong>{formatServicePrice(service, priceType)}</strong>
                  </li>)}
                </ul>
                <div className="luxury-final-review-meta">
                  <div><span>Date</span><strong>{date ? formatDate(date) : 'Not selected'}</strong></div>
                  <div><span>Preferred time</span><strong>{time ? formatTimeSlot(time) : 'Not selected'}</strong></div>
                </div>
                <div className="luxury-final-review-total">
                  <span>Estimated amount · {priceType === 'member' ? 'Member' : 'Regular'}</span>
                  <strong>{formatPriceRange(estimatedTotal)}</strong>
                </div>
                <p>Appointment time and final service prices are confirmed by the salon. No live slot is reserved.</p>
              </section>

              {error && <p className="luxury-booking-error" role="alert">{error}</p>}
              <div className="luxury-booking-actions">
                <button className="luxury-booking-secondary-button" type="button" onClick={goBack}><ArrowLeft size={17} aria-hidden="true" /> Back</button>
                <button className="luxury-booking-primary-button" type="submit"><WhatsAppIcon size={17} aria-hidden="true" /> Send request on WhatsApp</button>
              </div>
            </form>}

            {step < 4 && error && <p className="luxury-booking-error" role="alert">{error}</p>}
            {step < 4 && <div className="luxury-booking-actions">
              {step > 1 && <button className="luxury-booking-secondary-button" type="button" onClick={goBack}><ArrowLeft size={17} aria-hidden="true" /> Back</button>}
              <button className="luxury-booking-primary-button" type="button" onClick={continueBooking}>Continue <ArrowRight size={17} aria-hidden="true" /></button>
            </div>}
          </motion.section>
        </AnimatePresence>

        {step > 1 && <BookingSummary
          category={category}
          selectedServices={chosenServices}
          priceType={priceType}
          setPriceType={setPriceType}
          totals={totals}
          onToggleService={toggleService}
        />}
      </div>
    </div>

      {step > 1 && <div className="luxury-mobile-booking-bar">
      <div className="luxury-mobile-pricing-summary">
        <div className="luxury-mobile-price-choices" role="group" aria-label="Choose estimated price type">
          <button type="button" className={priceType === 'regular' ? 'active' : ''} aria-pressed={priceType === 'regular'} onClick={() => setPriceType('regular')}>
            <span>Regular</span><strong>{formatPriceRange(totals.regular)}</strong>
          </button>
          <button type="button" className={priceType === 'member' ? 'active' : ''} aria-pressed={priceType === 'member'} onClick={() => setPriceType('member')}>
            <span>Member</span><strong>{formatPriceRange(totals.member)}</strong>
          </button>
        </div>
        <span className="luxury-mobile-savings">
          {chosenServices.length} {chosenServices.length === 1 ? 'service' : 'services'} · Save {formatPriceRange(estimatedSavings)}
        </span>
      </div>
      {step < 4
        ? <button className="luxury-booking-primary-button" type="button" onClick={continueBooking}>Continue <ArrowRight size={16} aria-hidden="true" /></button>
        : <button className="luxury-booking-primary-button" type="submit" form="luxury-booking-form"><WhatsAppIcon size={16} aria-hidden="true" /> Send request</button>}
      </div>}
    </div>
  </>
}
