// Products Database for Seetaram Eye Care & Optical Ayodhya
const PRODUCTS = [
  // FRAME (EYEGLASSES)
  {
    id: 'eg-1',
    name: 'Classic Clubmaster Gold',
    brand: 'Ray-Ban',
    category: 'eyeglasses',
    gender: 'unisex',
    price: 8490,
    shape: 'clubmaster',
    material: 'metal',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=600',
    description: 'A timeless icon of style, the Clubmaster features a bold upper frame in acetate combined with sleek metal rims. Ideal for a professional yet creative look.',
    features: ['Premium Acetate & Metal Frame', 'Adjustable Nose Pads', 'Compatible with Progressive Lenses', 'Includes Leather Case'],
    inStock: true,
    rating: 4.8,
    reviews: 124
  },

  // SUNGLASSES
  {
    id: 'sg-1',
    name: 'Aviator Classic Polarized',
    brand: 'Ray-Ban',
    category: 'sunglasses',
    gender: 'unisex',
    price: 9990,
    shape: 'aviator',
    material: 'metal',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=600',
    description: 'The world\'s most iconic sunglasses. Originally designed for US aviators in 1937, featuring gold-tone metal frames and G-15 polarized green lenses.',
    features: ['G-15 Polarized Lenses', '100% UV400 Protection', 'Classic Gold Metal Frame', 'Reduces Glare and Eye Strain'],
    inStock: true,
    rating: 4.9,
    reviews: 310
  },

  // LENS (CONTACT LENSES)
  {
    id: 'cl-1',
    name: 'Acuvue Moist Daily (30 Pack)',
    brand: 'Johnson & Johnson',
    category: 'contact-lenses',
    gender: 'unisex',
    price: 2450,
    type: 'spherical',
    disposability: 'daily',
    image: 'https://images.unsplash.com/photo-1516214104703-d870798883c5?auto=format&fit=crop&q=80&w=600',
    description: '1-Day Acuvue Moist contact lenses provide exceptional comfort throughout the day. Features Lacreon technology for a long-lasting cushion of moisture.',
    features: ['Lacreon Technology Moisture Lock', 'Class 2 UV Protection', 'Daily Disposable Convenience', '30 Lenses per Box'],
    inStock: true,
    rating: 4.8,
    reviews: 204
  }
];

const BRANDS = [
  { name: 'Ray-Ban', logoText: 'Ray-Ban', desc: 'Timeless style and pioneering lens technology.' },
  { name: 'Oakley', logoText: 'Oakley', desc: 'High-performance sports eyewear and innovation.' },
  { name: 'Prada', logoText: 'Prada', desc: 'Italian luxury, modern design, and couture elegance.' },
  { name: 'Tom Ford', logoText: 'Tom Ford', desc: 'Sophisticated glamour and exquisite craftsmanship.' },
  { name: 'Silhouette', logoText: 'Silhouette', desc: 'Austrian-engineered rimless titanium perfection.' },
  { name: 'Zeiss', logoText: 'ZEISS', desc: 'World-renowned German precision optical lenses.' },
  { name: 'Essilor', logoText: 'Essilor', desc: 'Global leader in prescription ophthalmic lenses.' }
];

const TESTIMONIALS = [
  {
    name: 'Dr. Ramesh Tripathi',
    role: 'Retired Professor, Ayodhya',
    text: 'Seetaram Eye Care provided me with the most precise progressive glasses I have ever worn. Their testing facility is at par with the best clinics in Delhi, and the hospitality is top-notch.',
    rating: 5
  },
  {
    name: 'Anjali Verma',
    role: 'Software Engineer',
    text: 'I ordered my Oakley sunglasses and contact lenses here. The options are amazing, and the staff helped me choose the perfect frames for my round face using their style finder. Highly recommended!',
    rating: 5
  },
  {
    name: 'Sanjeev Mishra',
    role: 'Business Owner, Ayodhya',
    text: 'Very professional opticians. I got my eyes checked for cataracts and ordered ZEISS SmartLife lenses. The clarity is exceptional, and they took care of all sanitization protocols.',
    rating: 5
  }
];

// Export logic for Node or browser compatibility
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { PRODUCTS, BRANDS, TESTIMONIALS };
}
