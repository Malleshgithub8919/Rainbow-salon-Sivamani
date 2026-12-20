import { useMemo } from 'react'
import SectionHeading from '../common/SectionHeading'
import { serviceCategories } from '../../data/services'
import ServiceCarousel from './ServiceCarousel'

const serviceHighlights = {
  women: [
    { category: 'Haircuts', serviceId: 'w-layer', description: 'A precision cut tailored to your style and daily routine.' },
    { category: 'Hair Styling & Treatments', serviceId: 'w-hair-spa', description: 'Nourishing rituals and salon styling for healthy-looking hair.' },
    { category: 'Hair Colouring', serviceId: 'w-col-basic-global', description: 'Add fresh dimension with a colour service chosen for your look.' },
    { category: 'Facials', serviceId: 'w-facial-fruit', description: 'Refresh and revive your skin with a facial selected for your needs.' },
    { category: 'Clean Up', serviceId: 'w-clean-basic', description: 'A refreshing treatment that leaves skin feeling renewed.' },
    { category: 'De-Tan', serviceId: 'w-tan-0-basic', description: 'Targeted de-tan care for a brighter, more even-looking finish.' },
    { category: 'Waxing', serviceId: 'w-wax-rica-0', description: 'Salon waxing options for smooth results across different areas.' },
    { category: 'Threading', serviceId: 'w-thread-0', description: 'Precise facial threading for clean, defined brows and features.' },
    { category: 'Head & Body Massage', serviceId: 'w-massage-head-hot', description: 'Unwind with soothing oils or a restorative body ritual.' },
    { category: 'Manicure & Pedicure', serviceId: 'w-mani-spa', description: 'Thoughtful hand and foot care, from classic to O3+ luxury.' },
    { category: 'Makeup & Bridal', serviceId: 'w-makeup-bridal-hd', description: 'Beautifully finished makeup for parties and bridal occasions.' },
    { category: 'Mehandi Art', serviceId: 'w-mehandi-bridal', description: 'Traditional henna designs for celebrations and special moments.' },
    { category: 'Special Services', serviceId: 'w-earlobe-both', description: 'Explore piercing, earlobe repair and other specialist services.' },
  ],
  gents: [
    { category: 'Haircut & Beard', serviceId: 'g-classic-cut', description: 'Clean cuts and tailored beard grooming for a polished finish.' },
    { category: 'Hair Styling & Treatments', serviceId: 'g-hair-spa', description: 'Restorative hair care and styling for a fresh, confident look.' },
    { category: 'Hair Colouring', serviceId: 'g-col-basic-global', description: 'Refresh your look with a salon hair-colour service.' },
    { category: 'Head & Body Massage', serviceId: 'g-massage-head-hot', description: 'Relax and recharge with a soothing oil massage.' },
    { category: 'Facials & Clean Up', serviceId: 'g-facial-fruit', description: 'A refreshing facial and clean-up selection for your skin.' },
    { category: 'De-Tan', serviceId: 'g-tan-0-basic', description: 'Targeted de-tan care for a refreshed, even-looking finish.' },
    { category: 'Manicure & Pedicure', serviceId: 'g-pedi-basic', description: 'Well-groomed hands and feet with attentive salon care.' },
    { category: 'Groom Makeup & Special Services', serviceId: 'g-makeup-hd', description: 'Groom makeup, styling and specialist grooming services.' },
  ],
}

function getServiceHighlights(audience) {
  return serviceHighlights[audience].map(highlight => {
    const service = serviceCategories[audience].find(item => item.id === highlight.serviceId)
    if (!service) throw new Error(`Missing ${audience} homepage service: ${highlight.serviceId}`)
    return { ...highlight, service }
  })
}

export default function ServicesSection({ audience }) {
  const items = useMemo(() => getServiceHighlights(audience), [audience])
  const eyebrow = audience === 'women' ? "Women's Services" : 'Gents Services'
  const description = audience === 'women'
    ? 'Thoughtful rituals for hair, skin, beauty and every special occasion.'
    : 'Considered grooming, hair and spa care for every visit.'

  return <section className={`section home-premium-services-section home-premium-services-${audience}`}>
    <div className="container">
      <SectionHeading eyebrow={eyebrow} title="Care, style and confidence" text={description} />
      <ServiceCarousel audience={audience} items={items} />
    </div>
  </section>
}
