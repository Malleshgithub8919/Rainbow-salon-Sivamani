import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { galleryItems } from '../data/gallery'
import galleryBanner from '../assets/gallery-banner.webp'
import '../styles/gallery.css'

export default function Gallery() {
  const [filter,setFilter] = useState('All')
  const [active,setActive] = useState(null)
  const filters=['All','Hair','Spa','Salon Interior']
  const items=filter==='All'?galleryItems:galleryItems.filter(i=>i.category===filter)
  const visibleIndex=items.findIndex(i=>i.id===active?.id)
  const move=(direction)=>{ if(!items.length)return; setActive(items[(visibleIndex+direction+items.length)%items.length]) }
  useEffect(()=>{ if(!active)return; const close=e=>{ if(e.key==='Escape')setActive(null); if(e.key==='ArrowRight')move(1); if(e.key==='ArrowLeft')move(-1) }; window.addEventListener('keydown',close); return()=>window.removeEventListener('keydown',close) },[active,visibleIndex,items])
  return <>
    <section className="page-hero gallery-page-hero">
      <h1 className="sr-only">Rainbow Luxury Salon & Spa Gallery in Jangareddygudem</h1>
      <div className="gallery-page-hero-content">
        <img
          className="gallery-page-banner-image"
          src={galleryBanner}
          alt="Rainbow Luxury Unisex Salon & Spa banner featuring salon interiors, products, spa and hair care services"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
      </div>
    </section>
    <section className="section"><div className="container"><div className="gallery-filters" aria-label="Gallery filters">{filters.map(f=><button key={f} className={filter===f?'active':''} onClick={()=>setFilter(f)}>{f}</button>)}</div><div className="gallery-grid">{items.map(item=><button className="gallery-item" key={item.id} onClick={()=>setActive(item)} aria-label={`View ${item.title}`}><img src={item.image} alt={item.alt} loading="lazy" decoding="async"/><span>{item.title}</span></button>)}</div></div></section>
    {active && <div className="lightbox" role="dialog" aria-modal="true" aria-label={active.title} onMouseDown={e=>e.target===e.currentTarget&&setActive(null)}><button className="lightbox-close" onClick={()=>setActive(null)} aria-label="Close image"><X/></button><button className="lightbox-nav prev" onClick={()=>move(-1)} aria-label="Previous image"><ChevronLeft/></button><figure><img src={active.image} alt={active.alt}/><figcaption>{active.title}</figcaption></figure><button className="lightbox-nav next" onClick={()=>move(1)} aria-label="Next image"><ChevronRight/></button></div>}
  </>
}
