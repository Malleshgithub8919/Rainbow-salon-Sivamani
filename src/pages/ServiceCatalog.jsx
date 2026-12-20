import { motion, useReducedMotion } from 'framer-motion'
import SectionHeading from '../components/common/SectionHeading'
import ServiceBanner from '../components/services/ServiceBanner'
import ServiceGrid from '../components/services/ServiceGrid'
import { servicePages } from '../data/servicePages'

export default function ServiceCatalog({ audience }) {
  const page = servicePages[audience]
  const reduceMotion = useReducedMotion()

  return <>
    <ServiceBanner page={page} />
    <section className={`section service-catalog-section service-catalog-${audience}`}>
      <div className="container">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <SectionHeading
            eyebrow={audience === 'men' ? "Men's Service Menu" : "Women's Service Menu"}
            title={audience === 'men' ? 'The details make the difference' : 'Your moment, your beauty'}
            text={audience === 'men' ? 'Explore grooming, hair and spa care. Prices are shown only where listed in our current menu.' : 'Explore hair, beauty and spa care. Prices are shown only where listed in our current menu.'}
          />
        </motion.div>
        <ServiceGrid audience={audience} services={page.services} />
      </div>
    </section>
  </>
}
