import { useEffect, useState } from 'react'
import { Phone, MapPin, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { whatsappUrl } from '../utils/whatsapp'
import { InstagramIcon, WhatsAppIcon } from '../components/common/BrandIcons'
import contactBanner from '../assets/contact-banner.webp'
import mensServiceBanner from '../assets/mens-service-menu-banner.png'
import womensServiceBanner from '../assets/womens-service-menu-banner.png'
import '../styles/contact.css'

const contactBanners = [
  { src: contactBanner, alt: 'Rainbow Luxury Unisex Salon & Spa services and brand banner' },
  { src: mensServiceBanner, alt: 'Men’s grooming, haircut, styling, beard and spa services at Rainbow Luxury Salon & Spa', bookingCategory: 'gents', audience: "men's" },
  { src: womensServiceBanner, alt: 'Women’s beauty, hairstyling, bridal, nail and spa services at Rainbow Luxury Salon & Spa', bookingCategory: 'women', audience: "women's" },
]

export default function Contact() {
  const [form,setForm]=useState({name:'',phone:'',message:''})
  const [error,setError]=useState('')
  const [activeBanner,setActiveBanner]=useState(0)

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveBanner(index => (index + 1) % contactBanners.length)
    }, 4000)
    return () => window.clearInterval(intervalId)
  }, [])

  const submit=e=>{e.preventDefault(); if(!form.name.trim())return setError('Please enter your name.'); if(!/^[6-9]\d{9}$/.test(form.phone))return setError('Please enter a valid 10-digit Indian mobile number.'); if(!form.message.trim())return setError('Please enter a message.'); setError(''); const text=`Hello, my name is ${form.name}.\nPhone: ${form.phone}\n\n${form.message}`; window.open(whatsappUrl(text),'_blank','noopener,noreferrer') }
  return <>
    <section className="page-hero contact-page-hero">
      <h1 className="sr-only">Contact Rainbow Luxury Unisex Salon & Spa in Jangareddygudem</h1>
      <div className="container contact-page-hero-content">
        <div className="contact-banner-viewport" role="region" aria-roledescription="carousel" aria-label="Rainbow Luxury salon banners" aria-live="off">
          <div className="contact-banner-track" style={{ transform: `translateX(-${activeBanner * 100}%)` }}>
            {contactBanners.map((banner, index) => <div
              key={banner.src}
              className="contact-banner-slide"
              aria-hidden={index !== activeBanner}
            >
              <img
                className="contact-banner-slide-image"
                src={banner.src}
                alt={banner.alt}
                loading="eager"
                fetchPriority={index === 0 ? 'high' : 'auto'}
                decoding="async"
              />
              {banner.bookingCategory && <Link
                className="contact-banner-book-link"
                to={`/booking?category=${banner.bookingCategory}`}
                tabIndex={index === activeBanner ? 0 : -1}
                aria-label={`Book an appointment for ${banner.audience} services`}
              />}
            </div>)}
          </div>
        </div>
      </div>
    </section>
    <section className="section"><div className="container contact-grid"><div className="contact-details"><div><MapPin/><p><strong>Visit us</strong><br/>Aswaraopeta Road, opposite HP Petrol Bunk,<br/>Jangareddygudem, Andhra Pradesh 534447</p></div><div><Phone className="call-brand-icon"/><p><strong>Call</strong><br/><a href="tel:+919640737233">096407 37233</a></p></div><div><WhatsAppIcon className="whatsapp-brand-icon"/><p><strong>WhatsApp</strong><br/><a href={whatsappUrl('Hello, I would like to contact Rainbow Luxury Salon & Spa.')} target="_blank" rel="noreferrer">Start a conversation</a></p></div><div><InstagramIcon className="instagram-brand-icon"/><p><strong>Instagram</strong><br/><a href="https://www.instagram.com/rainbow_unisex_salon_jrg?knvt=ZGQ5c2hyY25zeDE5" target="_blank" rel="noreferrer">@rainbow_unisex_salon_jrg</a></p></div><div><Clock/><p><strong>Opening hours</strong><br/>Open daily · 7:00 AM – 10:00 PM</p></div></div><form className="contact-form" onSubmit={submit} noValidate><h2>Send a WhatsApp message</h2><label>Name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} autoComplete="name" placeholder="Your name"/></label><label>Phone<input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value.replace(/\D/g,'').slice(0,10)})} inputMode="numeric" autoComplete="tel" placeholder="10-digit mobile number"/></label><label>Message<textarea value={form.message} onChange={e=>setForm({...form,message:e.target.value})} rows="5" placeholder="How can we help?"/></label>{error&&<p className="form-error" role="alert">{error}</p>}<button className="button" type="submit">Send on WhatsApp <WhatsAppIcon size={18} className="whatsapp-brand-icon" /></button></form></div><div className="map-wrap"><iframe title="Rainbow Luxury Salon location" loading="lazy" src="https://www.google.com/maps?q=Rainbow%20Luxury%20Unisex%20Salon%20%26%20Spa%2C%20Aswaraopeta%20Road%2C%20opposite%20HP%20Petrol%20Bunk%2C%20Jangareddygudem%2C%20Andhra%20Pradesh%20534447&output=embed"></iframe></div></section>
  </>
}
