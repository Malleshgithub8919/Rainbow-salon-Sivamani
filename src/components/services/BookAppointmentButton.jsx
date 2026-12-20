import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function BookAppointmentButton({ category, serviceId, children = 'Book Appointment', className = 'button', ariaLabel }) {
  const bookingUrl = `/booking?category=${category}${serviceId ? `&service=${encodeURIComponent(serviceId)}` : ''}`

  return <Link className={className} to={bookingUrl} aria-label={ariaLabel}>
    {children}
    <ArrowRight size={17} aria-hidden="true" />
  </Link>
}
