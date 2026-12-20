import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ServiceCategoryCard({ category, title, description, image, imageAlt, menuImage, index }) {
  const reduceMotion = useReducedMotion()

  return <motion.article
    className={`service-category-card service-category-card-${category}`}
    initial={reduceMotion ? false : { opacity: 0, y: 22 }}
    whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.45, delay: index * 0.12 }}
    whileHover={reduceMotion ? undefined : { y: -7 }}
  >
    <>
      <div className="service-category-card-image">
        <img src={image} alt={imageAlt} loading="lazy" decoding="async" />
        <span className="service-category-card-number">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <div className="service-category-card-copy">
        <span className="eyebrow">{category === 'men' ? 'Hair · Beard · Grooming' : 'Hair · Beauty · Spa'}</span>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="service-category-card-actions">
          <Link className="service-category-card-cta" to={`/services?gender=${category}`}>Explore {category === 'men' ? "Men's" : "Women's"} Services <ArrowRight size={17} aria-hidden="true" /></Link>
          <a className="service-category-menu-link" href={menuImage} target="_blank" rel="noreferrer">View full menu</a>
        </div>
      </div>
    </>
  </motion.article>
}
