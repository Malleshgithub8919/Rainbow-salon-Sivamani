import { serviceCategories } from './services'
import mensBannerImage from '../assets/mens-services-banner.png'
import mensMobileBannerImage from '../assets/gallery/salon-styling-chair-detail.webp'
import womensBannerImage from '../assets/womens-services-banner.png'
import womensMobileBannerImage from '../assets/women-services-photos.webp'
import mensCardImage from '../assets/gallery/salon-styling-stations-1.webp'
import womensCardImage from '../assets/women-services-photos.webp'
import mensMenuImage from '../assets/gents-services-poster.webp'
import womensMenuImage from '../assets/women-services-poster.webp'
import mensHairImage from '../assets/gallery/salon-styling-stations-1.webp'
import mensFacialImage from '../assets/gallery/facial-treatment-equipment.webp'
import mensSpaImage from '../assets/gallery/spa-treatment-room.webp'
import womensHairImage from '../assets/gallery/finished-hair-style.webp'
import womensSpaImage from '../assets/gallery/pedicure-spa-room.webp'
import womensMakeupImage from '../assets/gallery/makeup-studio.webp'
import womensWaxingImage from '../assets/women-services-photos.webp'

export const servicePages = {
  men: {
    audience: 'men',
    bookingCategory: 'gents',
    title: "Men's Grooming & Styling",
    subtitle: 'Look Sharp. Feel Confident.',
    description: 'From a fresh cut to a restorative spa ritual, find your grooming essentials at Rainbow.',
    bannerImage: mensBannerImage,
    mobileBannerImage: mensMobileBannerImage,
    bannerArtwork: true,
    bannerAlt: 'Men’s Grooming & Styling banner with the Rainbow salon branding and grooming services',
    categoryImage: mensCardImage,
    categoryImageAlt: 'Men’s grooming services at Rainbow Luxury Unisex Salon & Spa',
    menuImage: mensMenuImage,
    categoryDescription: "Discover your style with premium grooming, haircuts, beard styling and men's spa treatments.",
    services: [
      { name: "Men's Haircut", serviceId: 'g-classic-cut', description: 'A clean, considered haircut finished with a refreshing wash.', image: mensHairImage, imageAlt: 'Hair styling stations at Rainbow salon' },
      { name: 'Hair Styling', serviceId: 'g-hair-style', description: 'A polished style shaped around your look and occasion.', image: mensHairImage, imageAlt: 'Hair styling station at Rainbow salon' },
      { name: 'Beard Styling', serviceId: 'g-beard-trim', description: 'Neat shaping and detailing for a well-groomed finish.', image: mensCardImage, imageAlt: 'Men’s grooming services at Rainbow salon' },
      { name: 'Shaving', serviceId: 'g-shave', description: 'A close, comfortable shave for a clean and refreshed feel.', image: mensCardImage, imageAlt: 'Men’s shaving and grooming services at Rainbow salon' },
      { name: 'Facial', serviceId: 'g-facial-fruit', description: 'A refreshing facial to help your skin feel clean and revived.', image: mensFacialImage, imageAlt: 'Facial treatment equipment at Rainbow salon' },
      { name: 'Hair Spa', serviceId: 'g-hair-spa', description: 'A nourishing treatment to leave hair feeling softer and cared for.', image: mensHairImage, imageAlt: 'Hair care services at Rainbow salon' },
      { name: 'Head Massage', serviceId: 'g-massage-head-basic', description: 'A soothing oil massage to help you slow down and unwind.', image: mensSpaImage, imageAlt: 'Relaxing spa treatment room at Rainbow salon' },
      { name: 'Grooming Packages', serviceId: null, description: 'Combine grooming favourites. Ask our team about available combinations.', image: mensCardImage, imageAlt: 'Men’s grooming services at Rainbow salon' },
    ],
  },
  women: {
    audience: 'women',
    bookingCategory: 'women',
    title: "Women's Beauty & Styling",
    subtitle: 'Beauty Begins With You.',
    description: 'Discover thoughtful hair, beauty and spa services for everyday care and special occasions.',
    bannerImage: womensBannerImage,
    mobileBannerImage: womensMobileBannerImage,
    bannerArtwork: true,
    bannerAlt: 'Women’s beauty and salon services at Rainbow Luxury Unisex Salon & Spa',
    categoryImage: womensCardImage,
    categoryImageAlt: 'Women’s bridal, styling, facial and beauty services at Rainbow salon',
    menuImage: womensMenuImage,
    categoryDescription: 'Experience luxury beauty care, hairstyling, facials, makeup and relaxing spa treatments.',
    services: [
      { name: "Women's Haircut", serviceId: 'w-basic-straight', description: 'A clean, precise cut shaped to suit your style and routine.', image: womensHairImage, imageAlt: 'Finished salon hairstyle at Rainbow salon' },
      { name: 'Hair Styling', serviceId: 'w-wash-style', description: 'A salon-fresh blow dry and styling for a polished finish.', image: womensHairImage, imageAlt: 'Styled hair at Rainbow salon' },
      { name: 'Bridal Makeup', serviceId: 'w-makeup-bridal-hd', description: 'Long-lasting bridal makeup for your special celebration.', image: womensMakeupImage, imageAlt: 'Makeup studio at Rainbow salon' },
      { name: 'Facial', serviceId: 'w-facial-fruit', description: 'A refreshing facial selected to leave your skin feeling renewed.', image: mensFacialImage, imageAlt: 'Facial treatment equipment at Rainbow salon' },
      { name: 'Skin Care', serviceId: null, description: 'Personalised skin care options chosen with our salon team.', image: womensCardImage, imageAlt: 'Women’s skin and beauty services at Rainbow salon' },
      { name: 'Hair Spa', serviceId: 'w-hair-spa', description: 'Deep conditioning care for softer, healthier-looking hair.', image: womensHairImage, imageAlt: 'Hair care service at Rainbow salon' },
      { name: 'Saree Draping', serviceId: 'w-saree-drape', description: 'Classic saree draping, finished with care for your occasion.', image: womensMakeupImage, imageAlt: 'Special occasion styling at Rainbow salon' },
      { name: 'Nail Art', serviceId: null, description: 'Ask our team about current nail art styles and availability.', image: womensSpaImage, imageAlt: 'Salon spa and beauty treatment room' },
      { name: 'Waxing', serviceId: null, priceServiceId: 'w-wax-face-honey-0', pricePrefix: 'From ', description: 'Choose from salon waxing options tailored to your comfort.', image: womensWaxingImage, imageAlt: 'Women’s waxing and beauty services at Rainbow salon' },
      { name: 'Body Spa', serviceId: 'w-massage-swedish', description: 'Unwind with a restorative body massage in a calm spa setting.', image: womensSpaImage, imageAlt: 'Relaxing spa treatment room at Rainbow salon' },
    ],
  },
}

export function getCatalogService(audience, serviceId) {
  if (!serviceId) return null
  const service = serviceCategories[audience === 'men' ? 'gents' : 'women'].find(item => item.id === serviceId)
  if (!service) throw new Error(`Missing ${audience} service data for ${serviceId}`)
  return service
}
