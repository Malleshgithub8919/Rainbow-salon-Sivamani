const make = (category, rows) => rows.map(([id, name, regularPrice, memberPrice, extra = {}]) => ({
  id, category, name, regularPrice, memberPrice, ...extra,
}))

const women = [
  ...make('Haircuts', [
    ['w-basic-straight', 'Basic — Straight Cut', 200, 160],
    ['w-basic-u', 'Basic — U-Cut', 400, 320],
    ['w-basic-v', 'Basic — V-Cut', 400, 320],
    ['w-basic-fringe', 'Basic — Front Fringe', 200, 160],
    ['w-basic-split', 'Basic — Split Ends', 600, 480],
    ['w-advance-fringe', 'Advance — Front Fringe (Full Cut)', 600, 480],
    ['w-bob', 'Advance — Bob Cut', 700, 560],
    ['w-step', 'Advance — Step Cut', 800, 640],
    ['w-layer', 'Advance — Layer Cut', 1000, 800],
    ['w-feather', 'Advance — Feather Cut', 1000, 800],
    ['w-kids-wash', 'Kids Haircut (under 10) — With Hair Wash', 450, 360],
    ['w-kids-no-wash', 'Kids Haircut (under 10) — Without Hair Wash', 250, 200],
    ['w-wash-dry', 'Hairwash & Blow Dry', 400, 320],
    ['w-wash-style', 'Hairwash & Blow Dry Styling', 600, 480],
  ]),
  ...make('Hair Styling & Treatments', [
    ['w-ironing', 'Ironing (each)', 1500, 1200],
    ['w-curls', 'Curls (each)', 1500, 1200],
    ['w-crimping', 'Crimping (each)', 1500, 1200],
    ['w-hair-spa', 'Hair Spa (Deep Conditioning)', 1500, 1200],
    ['w-dandruff', 'Anti-Dandruff Fix', 1800, 1440],
    ['w-power-mix', 'Power Mix Treatment', 2000, 1600],
    ['w-smoothing', 'Hair Smoothing / Keratin / Botox (each)', 5000, 4000, { regularPriceMax: 10000, memberPriceMax: 8000 }],
    ['w-nanoplastia', 'Nanoplastia', 6000, 5000, { regularPriceMax: 12000, memberPriceMax: 9600 }],
  ]),
  ...make('Hair Colouring', [
    ['w-col-basic-root', 'Basic — Root Touch Up', 700, 560],
    ['w-col-basic-global', 'Basic — Global Colour', 1500, 1200],
    ['w-col-premium-root', 'Premium — Root Touch Up', 800, 640],
    ['w-col-premium-global', 'Premium — Global Colour', 1800, 1440],
    ['w-col-advanced-root', 'Advanced — Root Touch Up', 1000, 800],
    ['w-col-advanced-global', 'Advanced — Global Colour', 2500, 2000],
    ['w-highlight-streak', 'Highlights — Per Streak', 300, 240],
    ['w-highlight-classic', 'Highlights — Classic', 1500, 1200],
    ['w-highlight-slicing', 'Highlights — Slicing & Waving', 2500, 2000],
    ['w-highlight-global', 'Highlights — Global', 3000, 2400],
  ]),
  ...make('Facials', [
    ['w-facial-fruit', 'Basic — Fruit', 1000, 800],
    ['w-facial-herbal', 'Basic — Herbal', 1200, 960],
    ['w-facial-silver', 'Basic — Silver', 1200, 960],
    ['w-facial-wine', 'Premium Glow — Wine', 1500, 1200],
    ['w-facial-gold', 'Premium Glow — Gold', 1800, 1440],
    ['w-facial-diamond', 'Premium Glow — Diamond', 1800, 1440],
    ['w-facial-pearl', 'Premium Glow — Pearl', 2000, 1600],
    ['w-facial-luxury', 'Advanced — Luxury', 2500, 2000],
    ['w-facial-ageing', 'Advanced — Anti-Ageing', 2500, 2000],
    ['w-facial-vitamin', 'Advanced — Vitamin C', 2500, 2000],
    ['w-facial-o3', 'Advanced — O3+', 3000, 2400],
    ['w-facial-hydra', 'Advanced — Hydra', 5000, 4000],
  ]),
  ...make('Clean Up', [
    ['w-clean-basic', 'Basic', 600, 480],
    ['w-clean-fruit', 'Fruit Glow', 700, 560],
    ['w-clean-tan', 'Anti-Tan', 800, 640],
    ['w-clean-acne', 'Acne / Oily Skin', 800, 640],
    ['w-clean-party', 'Instant Glow / Party', 1000, 800],
  ]),
]

const womenTan = [
  ['Face & Neck', 400, 320, 600, 480],
  ['Face, Neck & Blouse Line', 600, 480, 800, 640],
  ['Half Hands', 600, 480, 800, 640],
  ['Full Hands', 800, 640, 1000, 800],
  ['Under Arms', 200, 160, 300, 240],
  ['Half Legs', 800, 640, 1000, 800],
  ['Full Legs', 1000, 800, 1200, 960],
  ['Full Front / Full Back', 800, 640, 1000, 800],
  ['Full Body', 3000, 2400, 4000, 3200],
]
women.push(...womenTan.flatMap(([label, basic, basicMember, premium, premiumMember], i) => make('De-Tan', [
  [`w-tan-${i}-basic`, `${label} — Basic`, basic, basicMember],
  [`w-tan-${i}-premium`, `${label} — Premium`, premium, premiumMember],
])))

const faceWaxAreas = ['Eyebrows', 'Upper Lip', 'Lower Lip', 'Chin', 'Forehead', 'Sidelocks', 'Neck Front', 'Neck Back']
women.push(...faceWaxAreas.flatMap((area, i) => make('Waxing', [
  [`w-wax-face-rica-${i}`, `${area} — Rica / Raagaa`, 150, 120],
  [`w-wax-face-honey-${i}`, `${area} — Honey / Chocolate`, 100, 80],
])))
const waxAreas = [
  ['Full Face', 400, 320, 300, 240],
  ['Half Hands', 600, 480, 400, 320],
  ['Full Hands', 800, 640, 600, 480],
  ['Under Arms', 200, 160, 100, 80],
  ['Half Legs', 800, 640, 600, 480],
  ['Full Legs', 1000, 800, 800, 640],
  ['Chest / Stomach / Back Half', 600, 480, 400, 320],
  ['Back Full', 800, 640, 600, 480],
  ['Full Body', 3000, 2400, 2000, 1600],
]
women.push(...waxAreas.flatMap(([label, rica, ricaMember, honey, honeyMember], i) => make('Waxing', [
  [`w-wax-rica-${i}`, `${label} — Rica / Raagaa`, rica, ricaMember],
  [`w-wax-honey-${i}`, `${label} — Honey / Chocolate`, honey, honeyMember],
])))

women.push(...make('Threading', [
  ...['Eyebrows', 'Upper Lip', 'Lower Lip', 'Chin', 'Forehead', 'Sidelocks', 'Neck Front', 'Neck Back']
    .map((name, i) => [`w-thread-${i}`, name, 50, 40]),
  ['w-thread-face', 'Full Face', 200, 160],
]))

women.push(...make('Head & Body Massage', [
  ['w-massage-head-basic', 'Head Massage — Basic Oil (Coconut / Olive)', 400, 320],
  ['w-massage-head-premium', 'Head Massage — Premium Oil (Almond / Olive)', 500, 400],
  ['w-massage-head-hot', 'Head Massage — Hot Oil Therapy', 700, 560],
  ['w-massage-head-aroma', 'Head Massage — Aroma Therapy', 700, 560],
  ['w-massage-back', 'Back Massage', 700, 560],
  ['w-massage-foot', 'Foot Massage', 700, 560],
  ['w-massage-hands', 'Hands Massage', 700, 560],
  ['w-massage-half', 'Half Body', 1200, 960],
  ['w-massage-swedish', 'Swedish Massage', 2000, 1600],
  ['w-massage-deep', 'Deep Tissue Massage', 2000, 1600],
  ['w-massage-scrub', 'Body Scrub & Glow', 2000, 1600],
  ['w-massage-aroma-body', 'Aroma Therapy (Body)', 2500, 2000],
  ['w-massage-polish', 'Full Body Polishing', 3000, 2400],
  ['w-massage-steam', 'Steam & Shower', 500, 400],
]))

women.push(...make('Manicure & Pedicure', [
  ['w-mani-basic', 'Manicure — Basic', 600, 480],
  ['w-mani-spa', 'Manicure — Spa', 800, 640],
  ['w-mani-crystal', 'Manicure — Crystal / Anti-Tan', 1000, 800],
  ['w-mani-o3', 'Manicure — O3+ Luxury', 1200, 960],
  ['w-pedi-basic', 'Pedicure — Basic', 800, 640],
  ['w-pedi-spa', 'Pedicure — Spa', 1000, 800],
  ['w-pedi-crystal', 'Pedicure — Crystal / Anti-Tan', 1200, 960],
  ['w-pedi-o3', 'Pedicure — O3+ Luxury', 1500, 1200],
]))

women.push(...make('Make-Up & Draping', [
  ['w-makeup-party', 'Party Makeup (Natural look)', 3000, null],
  ['w-makeup-glam', 'Glam Makeup', 3000, null],
  ['w-makeup-guest', "Guest Makeup (Bride's look)", 2000, null],
  ['w-makeup-bridal-traditional', 'Traditional Bridal Makeup', 7000, null],
  ['w-makeup-bridal-hd', 'HD Bridal Makeup (Flawless & long lasting)', 8000, null],
  ['w-makeup-bridal-airbrush', 'Air Brush Makeup (Premium celebrity look)', 10000, null],
  ['w-saree-drape', 'Saree Draping (Simple & Classic)', 1000, null],
  ['w-saree-pleat', 'Saree Pre-pleating (Box folding)', 500, null],
  ['w-hairstyle-simple', 'Hairstyle (Simple look)', 1000, null],
  ['w-hairstyle-bridal', 'Hairstyling (Bride look)', 1500, null],
]))

women.push(...make('Mehandi Art', [
  ['w-mehandi-arabic', 'Arabic Design', 600, null],
  ['w-mehandi-simple', 'Simple Design', 1000, null],
  ['w-mehandi-hands', 'Full Hands', 1500, null],
  ['w-mehandi-legs', 'Leg Mehandi', 1500, null],
  ['w-mehandi-bridal', 'Bridal Mehandi', 2500, null],
]))

women.push(...make('Special Services', [
  ['w-earlobe-single', 'Earlobe Repair — Single', 2000, 1600],
  ['w-earlobe-both', 'Earlobe Repair — Both', 4000, 3200],
  ['w-ear-piercing-single', 'Ear Piercing — Single', 300, 240],
  ['w-ear-piercing-both', 'Ear Piercing — Both', 500, 400],
  ['w-nose-piercing', 'Nose Piercing', 300, 240],
  ['w-wart-single', 'Wart Removal — Single', 200, 160],
  ['w-wart-batch', 'Wart Removal — Up to 10 units', 150, 120],
  ['w-wart-face', 'Wart Removal — Full Face & Neck', 2000, 1600],
]))

const gents = [
  ...make('Haircut & Beard', [
    ['g-classic-cut', 'Classic Haircut (with hair wash)', 200, 160],
    ['g-trendy-cut', 'Trendy Haircut (with hair wash)', 250, 200],
    ['g-kids-cut', 'Kids Haircut', 150, 120],
    ['g-wash-dry', 'Hair Wash & Blow Dry', 100, 80],
    ['g-moustache-style', 'Moustache Styling', 50, 40],
    ['g-beard-trim', 'Beard Trim & Shape', 100, 80],
    ['g-shave', 'Clean Shave', 100, 80],
    ['g-moustache-colour', 'Moustache Colour', 50, 40],
    ['g-beard-basic-colour', 'Beard Colour (Basic)', 250, 200],
    ['g-beard-premium-colour', 'Beard Colour (Premium)', 350, 280],
    ['g-beard-oil', 'Beard Oil Massage', 100, 80],
    ['g-beard-spa', 'Beard Spa', 300, 240],
    ['g-beard-wash', 'Beard Wash', 50, 40],
  ]),
  ...make('Hair Styling & Treatments', [
    ['g-ironing', 'Ironing (each)', 800, 640],
    ['g-curls', 'Curls (each)', 800, 640],
    ['g-crimping', 'Crimping (each)', 800, 640],
    ['g-hair-spa', 'Hair Spa', 1000, 800],
    ['g-dandruff', 'Anti-Dandruff Fix', 1200, 960],
    ['g-power-mix', 'Power Mix Treatment', 1500, 1200],
    ['g-smoothing', 'Hair Smoothing / Keratin / Botox', 2000, 1600, { regularPriceMax: 5000, memberPriceMax: 4000 }],
    ['g-nanoplastia', 'Nanoplastia', 3000, 2400, { regularPriceMax: 6000, memberPriceMax: 4800 }],
  ]),
  ...make('Hair Colouring', [
    ['g-col-basic-root', 'Basic — Root Touch Up', 200, 160],
    ['g-col-basic-global', 'Basic — Global', 400, 320],
    ['g-col-premium-root', 'Premium — Root Touch Up', 300, 240],
    ['g-col-premium-global', 'Premium — Global', 800, 640],
    ['g-col-advanced-root', 'Advanced — Root Touch Up', 500, 400],
    ['g-col-advanced-global', 'Advanced — Global', 1200, 960],
    ['g-highlight-streak', 'Highlights — Per Streak', 150, 120],
    ['g-highlight-classic', 'Highlights — Classic', 1000, 800],
    ['g-highlight-slicing', 'Highlights — Slicing & Waving', 1500, 1200],
    ['g-highlight-global', 'Highlights — Global', 2000, 1600],
  ]),
]

const gentsTan = [
  ['Face & Neck', 400, 320, 600, 480],
  ['Half Hands', 600, 480, 800, 640],
  ['Full Hands', 800, 640, 1000, 800],
  ['Under Arms', 200, 160, 300, 240],
  ['Half Legs', 800, 640, 1000, 800],
  ['Full Legs', 1000, 800, 1200, 960],
  ['Full Front / Full Back', 800, 640, 1000, 800],
  ['Full Body', 3000, 2400, 4000, 3200],
]
gents.push(...gentsTan.flatMap(([label, basic, basicMember, premium, premiumMember], i) => make('De-Tan', [
  [`g-tan-${i}-basic`, `${label} — Basic`, basic, basicMember],
  [`g-tan-${i}-premium`, `${label} — Premium`, premium, premiumMember],
])))

gents.push(...make('Head & Body Massage', [
  ['g-massage-head-basic', 'Head Massage — Basic Oil', 200, 160],
  ['g-massage-head-premium', 'Head Massage — Premium Oil', 250, 200],
  ['g-massage-head-hot', 'Head Massage — Hot Oil Therapy', 400, 320],
  ['g-massage-head-aroma', 'Head Massage — Aroma Therapy', 500, 400],
  ['g-massage-back', 'Back Massage', 700, 560],
  ['g-massage-foot', 'Foot Massage', 700, 560],
  ['g-massage-hands', 'Hands Massage', 700, 560],
  ['g-massage-half', 'Half Body', 1200, 960],
  ['g-massage-swedish', 'Swedish Massage', 2000, 1600],
  ['g-massage-deep', 'Deep Tissue Massage', 2000, 1600],
  ['g-massage-scrub', 'Body Scrub & Glow', 2000, 1600],
  ['g-massage-aroma-body', 'Aroma Therapy (Body)', 2500, 2000],
  ['g-massage-polish', 'Full Body Polishing', 3000, 2400],
  ['g-massage-steam', 'Steam & Shower', 500, 400],
]))

gents.push(...make('Facials & Clean Up', [
  ['g-facial-fruit', 'Facial — Fruit', 1000, 800],
  ['g-facial-herbal-silver', 'Facial — Herbal / Silver', 1200, 960],
  ['g-facial-wine', 'Facial — Wine', 1500, 1200],
  ['g-facial-gold-diamond', 'Facial — Gold / Diamond', 1800, 1440],
  ['g-facial-pearl', 'Facial — Pearl', 2000, 1600],
  ['g-facial-luxury', 'Facial — Luxury / Anti-Ageing / Vitamin C', 2500, 2000],
  ['g-facial-o3', 'Facial — O3+', 3000, 2400],
  ['g-facial-hydra', 'Facial — Hydra', 5000, 4000],
  ['g-clean-basic', 'Clean Up — Basic', 600, 480],
  ['g-clean-fruit', 'Clean Up — Fruit Glow', 700, 560],
  ['g-clean-tan', 'Clean Up — Anti-Tan', 800, 640],
  ['g-clean-acne', 'Clean Up — Acne / Oily', 800, 640],
  ['g-clean-party', 'Clean Up — Instant Glow / Party', 1000, 800],
]))

gents.push(...make('Manicure & Pedicure', [
  ['g-mani-basic', 'Manicure — Basic', 600, 480],
  ['g-mani-spa', 'Manicure — Spa', 800, 640],
  ['g-mani-crystal', 'Manicure — Crystal / Anti-Tan', 1000, 800],
  ['g-mani-o3', 'Manicure — O3+ Luxury', 1200, 960],
  ['g-pedi-basic', 'Pedicure — Basic', 800, 640],
  ['g-pedi-spa', 'Pedicure — Spa', 1000, 800],
  ['g-pedi-crystal', 'Pedicure — Crystal / Anti-Tan', 1200, 960],
  ['g-pedi-o3', 'Pedicure — O3+ Luxury', 1500, 1200],
]))

gents.push(...make('Groom Makeup & Special Services', [
  ['g-makeup-traditional', 'Traditional Groom Makeup', 3000, null],
  ['g-makeup-hd', 'HD Groom Makeup', 5000, null],
  ['g-makeup-airbrush', 'Air Brush Makeup', 7000, null],
  ['g-hair-style', 'Hair Styling', 1000, null],
  ['g-ear-single', 'Ear Piercing — Single', 300, 240],
  ['g-ear-both', 'Ear Piercing — Both', 500, 400],
  ['g-nose-piercing', 'Nose Piercing', 300, 240],
  ['g-wart-single', 'Wart Removal — Single', 150, 120, { regularPriceMax: 200, memberPriceMax: 160 }],
  ['g-wart-face', 'Wart Removal — Full Face & Neck', 2000, 1600],
  ['g-wart-body', 'Wart Removal — Full Body', 3000, 2400],
]))

export const serviceCategories = { women, gents }

export function getServicePriceRange(service, priceType = 'regular') {
  const memberRate = priceType === 'member' && service.memberPrice !== null
  const min = memberRate ? service.memberPrice : service.regularPrice
  const max = memberRate ? service.memberPriceMax : service.regularPriceMax
  return { min, max: max ?? min }
}

export function formatServicePrice(service, priceType = 'regular') {
  const { min, max } = getServicePriceRange(service, priceType)
  const format = value => value.toLocaleString('en-IN')
  return min === max ? `₹${format(min)}` : `₹${format(min)}–${format(max)}`
}
