import { useEffect, useRef, useState } from 'react'
import { CalendarDays, Clock3, X } from 'lucide-react'
import { formatServicePrice } from '../../data/services'
import { formatDate, toDateInputValue } from '../../utils/dateUtils'
import { isValidIndianMobile } from '../../utils/validation'
import { whatsappUrl } from '../../utils/whatsapp'

export default function ServiceBookingDialog({ open, category, services, initialService, onClose }) {
  const dialogRef = useRef(null)
  const serviceRef = useRef(null)
  const [serviceId, setServiceId] = useState('')
  const [form, setForm] = useState({ name: '', phone: '', date: '', time: '' })
  const [error, setError] = useState('')
  const today = toDateInputValue(new Date())

  useEffect(() => {
    if (!open) return
    const dialog = dialogRef.current
    const previousFocus = document.activeElement
    if (!dialog.open) dialog.showModal()
    setServiceId(initialService?.id || services[0]?.id || '')
    setForm({ name: '', phone: '', date: '', time: '' })
    setError('')
    serviceRef.current?.focus()

    return () => {
      if (dialog.open) dialog.close()
      previousFocus?.focus?.()
    }
  }, [open])

  const submit = event => {
    event.preventDefault()
    setError('')
    const selectedService = services.find(service => service.id === serviceId)
    if (!selectedService) {
      setError('Please choose a service.')
      return
    }
    if (!form.name.trim()) {
      setError('Please enter your name.')
      return
    }
    if (!isValidIndianMobile(form.phone)) {
      setError('Please enter a valid 10-digit Indian mobile number.')
      return
    }

    const audience = category === 'gents' ? 'Gents' : 'Women'
    const memberPrice = selectedService.memberPrice === null
      ? 'Regular Price Only'
      : formatServicePrice(selectedService, 'member')
    const message = `Hello, I would like to request an appointment.\n\nName: ${form.name.trim()}\nMobile: ${form.phone}\nService: ${selectedService.name}\nCategory: ${audience}\nRegular price: ${formatServicePrice(selectedService, 'regular')}\nMember price: ${memberPrice}\nPreferred date: ${formatDate(form.date)}\nPreferred time: ${form.time}\n\nPlease confirm availability.`
    window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer')
    onClose()
  }

  const handleDialogClick = event => {
    if (event.target !== dialogRef.current) return
    const rect = dialogRef.current.getBoundingClientRect()
    const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom
    if (outside) onClose()
  }

  return <dialog
    ref={dialogRef}
    className="service-booking-dialog"
    aria-labelledby="service-booking-title"
    onCancel={event => {
      event.preventDefault()
      onClose()
    }}
    onClick={handleDialogClick}
  >
    <div className="service-booking-dialog-head">
      <div><span className="service-booking-eyebrow">Rainbow Luxury Salon &amp; Spa</span><h2 id="service-booking-title">Request an appointment</h2></div>
      <button type="button" className="service-booking-close" onClick={onClose} aria-label="Close appointment form"><X size={19} /></button>
    </div>
    <p className="service-booking-intro">Share your preferred date and time. Our salon team will confirm availability on WhatsApp.</p>
    <form className="service-booking-form" onSubmit={submit}>
      <label className="service-booking-field">
        <span>Service</span>
        <select ref={serviceRef} value={serviceId} onChange={event => setServiceId(event.target.value)} required>
          {services.map(service => <option value={service.id} key={service.id}>{service.name}</option>)}
        </select>
      </label>
      <label className="service-booking-field">
        <span>Your name</span>
        <input value={form.name} onChange={event => setForm(current => ({ ...current, name: event.target.value }))} autoComplete="name" required />
      </label>
      <label className="service-booking-field">
        <span>Mobile number</span>
        <input
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          value={form.phone}
          onChange={event => setForm(current => ({ ...current, phone: event.target.value.replace(/\D/g, '').slice(0, 10) }))}
          placeholder="10-digit mobile number"
          required
        />
      </label>
      <div className="service-booking-datetime">
        <label className="service-booking-field">
          <span><CalendarDays size={15} aria-hidden="true" /> Preferred date</span>
          <input type="date" min={today} value={form.date} onChange={event => setForm(current => ({ ...current, date: event.target.value }))} required />
        </label>
        <label className="service-booking-field">
          <span><Clock3 size={15} aria-hidden="true" /> Preferred time</span>
          <input type="time" min="07:00" max="22:00" value={form.time} onChange={event => setForm(current => ({ ...current, time: event.target.value }))} required />
        </label>
      </div>
      {error && <p className="service-booking-error" role="alert">{error}</p>}
      <button className="service-booking-submit" type="submit">Continue to WhatsApp <span aria-hidden="true">→</span></button>
      <p className="service-booking-footnote">This is an appointment request. Your time is confirmed by the salon on WhatsApp.</p>
    </form>
  </dialog>
}
