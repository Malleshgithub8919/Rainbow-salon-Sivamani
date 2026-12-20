import ServiceCard from './ServiceCard'

export default function ServiceGrid({ audience, services }) {
  return <div className="catalog-service-grid">
    {services.map((service, index) => <ServiceCard
      key={service.name}
      audience={audience}
      item={{ ...service, index }}
    />)}
  </div>
}
