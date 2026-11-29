// Single source of truth for business details and page content (text taken from the live blushwithajita.com).
// Edit here and every page, the schema markup and the sitemap update together.

export const SITE = {
  name: 'BlushWithAjita',
  owner: 'Ajita Bhadoria',
  url: 'https://www.blushwithajita.com',
  phone: '+91-8178936014',
  phoneDisplay: '+91 81789 36014',
  whatsapp: '918178936014',
  email: 'blushwithajita@gmail.com',
  instagram: 'https://www.instagram.com/blushwithajita',
  instagramHandle: '@BlushWithAjita',
  // Cities we work in (not an office address)
  areas: ['Delhi', 'NCR', 'Dehradun', 'Rishikesh', 'Mussoorie', 'Haridwar'],
  areasText: 'Delhi, NCR, Dehradun, Rishikesh, Mussoorie & Haridwar',
  whatsappHours: '10 AM – 7 PM IST, Mon–Sat',
  callHours: '11 AM – 6 PM IST',
  workingHours: 'Mon–Sun: 9:00 AM – 8:00 PM',
  since: 2022,
};

export const waLink = (text = "Hello, I'm interested in your makeup services!") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const img = (name) => `/images/${name}`;

// Galleries: the new shoots together with every photo from the original website.
const NEW_PHOTOS = [
  'bride-maroon-2.jpg', 'bride-red-closeup.jpg', 'bride-rust-full.jpg', 'bride-pink-1.jpg', 'bride-red-velvet-2.jpg',
  'reception-lilac-1.jpg', 'bride-maroon-1.jpg', 'bride-red-1.jpg', 'bride-rani-closeup.jpg', 'bride-red-velvet-1.jpg',
  'bride-maroon-full.jpg', 'bride-red-4.jpg', 'bride-rust-2.jpg', 'bride-pink-seated.jpg', 'reception-lilac-full.jpg',
  'bride-red-velvet-3.jpg', 'bride-maroon-3.jpg', 'bride-red-2.jpg', 'bride-maroon-seated.jpg', 'bride-red-3.jpg', 'bride-red-5.jpg',
];
const ORIGINAL_LOOKS = [
  'bride1.jpg', 'bride2.jpg', 'picture13.jpg', 'picture14.jpg', 'picture15.jpg', 'picture16.jpg', 'picture17.jpg',
  'picture18.jpg', 'picture19.jpg', 'picture20.jpg', 'picture21.jpg', 'lookbook1.jpg', 'lookbook2.jpg', 'lookup1.jpg',
  'lookup2.jpg', 'lookup4.jpg', 'looks.jpg', 'looks2.jpg',
];
// Interleave so new and original photos sit side by side.
export const PORTFOLIO = Array.from({ length: Math.max(NEW_PHOTOS.length, ORIGINAL_LOOKS.length) })
  .flatMap((_, i) => [NEW_PHOTOS[i], ORIGINAL_LOOKS[i]])
  .filter(Boolean);
export const PACKAGE_GALLERY = ['bride-red-velvet-1.jpg', 'lookup1.jpg', 'bride-pink-seated.jpg', 'lookup2.jpg', 'bride-red-4.jpg', 'looks.jpg', 'reception-lilac-full.jpg', 'lookup4.jpg', 'bride-maroon-seated.jpg', 'lookbook1.jpg', 'bride-rust-2.jpg', 'lookbook2.jpg'];
export const STUDENT_GALLERY = ['picture1.jpg', 'picture2.jpg', 'picture3.jpg', 'picture4.jpg', 'picture5.jpg', 'picture6.jpg', 'picture7.jpg', 'picture8.jpg', 'picture9.jpg', 'picture10.jpg', 'picture11.jpg', 'picture12.jpg'];
export const ACADEMY_GALLERY = ['academy1.jpg', 'academy2.jpg', 'academy3.jpg', 'makeup-artist-at-work.jpg'];

// ---------- Courses ----------
export const COURSES = [
  {
    id: 'makeup',
    tab: 'Makeup',
    name: 'Makeup Course',
    price: 21000,
    rating: 4.9,
    blurb: 'Comprehensive makeup artistry course covering all essential techniques for professional makeup application.',
    duration: '6 Weeks (Flexible Timings Available)',
    short: '6 Weeks',
    level: 'Beginner to Advanced',
    mode: 'Offline (In-person)',
    cert: 'Professional Makeup Certificate',
    highlights: ['Skin analysis & prep', 'Color theory', 'Eye makeup techniques', 'Bridal looks', 'Portfolio building'],
    learn: ['Skin analysis & preparation techniques', 'Color theory & skin undertones', 'Foundation application & base correction', 'Eye makeup techniques (natural, glam, smokey)', 'Contouring & highlighting methods', 'Bridal makeup looks', 'Product knowledge & selection', 'Brush techniques & hygiene', 'Client consultation & makeup planning'],
    includes: ['Practice on real models', 'Professional photoshoot session', 'Kit usage during classes', 'Portfolio development guidance', 'Certificate upon completion'],
  },
  {
    id: 'makeup-hair',
    tab: 'Makeup & Hair',
    name: 'Makeup & Hairstyling Course',
    price: 30000,
    rating: 4.9,
    blurb: 'Complete beauty transformation course combining makeup artistry with professional hairstyling techniques.',
    duration: '8 Weeks (Comprehensive Program)',
    short: '8 Weeks',
    level: 'Beginner to Advanced',
    mode: 'Offline (In-person)',
    cert: 'Dual Certification',
    highlights: ['Complete makeup', 'Hair styling', 'Bridal makeover', 'Business guidance', 'Dual certification'],
    learn: ['Complete makeup techniques', 'Hair cutting & styling basics', 'Bridal hairstyling', 'Hair texturing & curling', 'Updos & braiding techniques', 'Hair color basics', 'Blow-drying techniques', 'Hair care & treatment', 'Complete bridal makeover'],
    includes: ['Makeup & hair practice sessions', 'Professional styling tools usage', 'Bridal makeover photoshoot', 'Business setup guidance', 'Dual certification'],
  },
  {
    id: 'self-grooming',
    tab: 'Self',
    name: 'Self Grooming Course',
    price: 5000,
    rating: 4.8,
    blurb: 'Perfect for personal grooming: learn to do your own makeup and basic styling for daily wear and special occasions.',
    duration: '5 Days (2 Hours/Day)',
    short: '5 Days',
    level: 'Beginner',
    mode: 'In-person Workshop',
    cert: 'Certificate of Completion',
    highlights: ['Personal makeup', 'Basic styling', 'Product recommendations', 'Daily wear looks', 'Quick techniques'],
    learn: ['Basic skincare routine', 'Everyday makeup application', 'Base matching & blending', 'Quick glam looks', 'Basic eye makeup techniques', 'Day to night transformation', 'Product recommendations for your skin', 'Basic hair styling tips'],
    includes: ['Personalized makeup consultation', 'Product recommendations', 'Practice materials', 'Take-home styling guide'],
  },
  {
    id: 'hair',
    tab: 'Hair',
    name: 'Hair Styling Course',
    price: 10000,
    rating: 4.7,
    blurb: 'Specialized course focusing on professional hairstyling techniques for various occasions and hair types.',
    duration: '4 Weeks',
    short: '4 Weeks',
    level: 'Beginner to Intermediate',
    mode: 'Hands-on Training',
    cert: 'Hair Styling Certificate',
    highlights: ['Hair cutting', 'Styling techniques', 'Bridal hairstyles', 'Tool training', 'Portfolio support'],
    learn: ['Hair cutting fundamentals', 'Blow-drying techniques', 'Curling & straightening', 'Braiding & updos', 'Bridal hairstyling', 'Hair texturing methods', 'Styling for different face shapes', 'Hair care & maintenance'],
    includes: ['Professional styling tools access', 'Practice on different hair types', 'Styling technique manual', 'Portfolio development support'],
  },
];

// ---------- Packages ----------
export const PACKAGES = {
  Bridal: {
    icon: '👰',
    items: [
      {
        name: 'Basic Bridal Makeup', short: 'Basic Bridal', icon: '👰', price: 15000, hours: '5-6 hours',
        tagline: 'Traditional bridal makeup for your special day',
        note: 'Perfect for intimate ceremonies',
        summary: ['Traditional makeup', 'Basic hairstyling', '5-6 hours durability'],
        items: ['Basic skin prep', 'Traditional makeup look', 'Simple eye makeup', 'Basic hairstyling', 'Dupatta draping assistance', '5-6 hours durability'],
      },
      {
        name: 'HD Bridal Makeup', short: 'HD Bridal', icon: '💎', price: 18000, hours: '8-10 hours', popular: true,
        tagline: 'High-definition makeup for flawless wedding photos',
        note: 'Most popular choice for weddings',
        summary: ['HD foundation', 'Professional styling', '8-10 hours durability'],
        items: ['Advanced skin prep', 'HD foundation application', 'Detailed eye makeup with lashes', 'Professional hairstyling', 'Saree/dress draping', '8-10 hours durability', 'Touch-up kit provided'],
      },
      {
        name: 'Airbrush Bridal Makeup', short: 'Airbrush Bridal', icon: '✨', price: 21000, hours: '12+ hours',
        tagline: 'Premium airbrush technique for perfect coverage',
        note: 'Ultimate luxury experience',
        summary: ['Airbrush technique', 'Premium lashes', '12+ hours durability'],
        items: ['Professional airbrush application', 'Flawless finish', 'Premium false lashes', 'Luxury hairstyling', 'Complete outfit styling', '12+ hours durability', 'Professional touch-up kit'],
      },
    ],
  },
  Engagement: {
    icon: '💍',
    items: [
      {
        name: 'Basic Engagement Makeup', short: 'Basic Engagement', icon: '💍', price: 9000, hours: '4-5 hours',
        tagline: 'A soft, natural look for your ring ceremony',
        note: 'Elegant and understated',
        summary: ['Natural look', 'Simple styling', '4-5 hours durability'],
        items: ['Skin prep', 'Natural makeup look', 'Simple styling', '4-5 hours durability'],
      },
      {
        name: 'HD Engagement Makeup', short: 'HD Engagement', icon: '💎', price: 11000, hours: '6-8 hours', popular: true,
        tagline: 'Camera-ready HD glam for your engagement',
        note: 'Most popular for engagements',
        summary: ['HD makeup', 'Professional styling', '6-8 hours durability'],
        items: ['Advanced skin prep', 'HD makeup application', 'Lashes included', 'Professional styling', '6-8 hours durability'],
      },
    ],
  },
  Party: {
    icon: '🎉',
    items: [
      {
        name: 'Basic Party Makeup', short: 'Basic Party', icon: '🎉', price: 2500, hours: '3-4 hours',
        tagline: 'Fresh, simple makeup for functions and parties',
        note: 'Great for guests and family',
        summary: ['Simple makeup', 'Natural finish', '3-4 hours durability'],
        items: ['Skin prep', 'Simple makeup', 'Natural finish', '3-4 hours durability'],
      },
      {
        name: 'HD Party Makeup', short: 'HD Party', icon: '✨', price: 4000, hours: '5-6 hours', popular: true,
        tagline: 'HD glam for sangeet, cocktail and reception',
        note: 'Photo-ready glam',
        summary: ['HD application', 'False lashes', '5-6 hours durability'],
        items: ['HD application', 'False lashes', 'Hairstyling', '5-6 hours durability'],
      },
    ],
  },
};

export const ADDITIONAL_SERVICES = [
  ['Trial Sessions', 'Perfect your look beforehand'],
  ['Home Service', 'We come to your location'],
  ['Touch-up Kit', 'Maintain your look all day'],
];

// ---------- Testimonials (from the original site) ----------
export const CLIENT_STORIES = [
  {
    quote: 'I had my bridal makeup done by Ajita for my wedding in Delhi. The HD makeup lasted 16+ hours through all the ceremonies! My photos came out absolutely stunning and I received countless compliments. The pre-wedding trial helped perfect the look. Worth every penny of ₹15,000!',
    name: 'Priya Malhotra', role: 'Bride, Delhi',
  },
  {
    quote: 'Booked BlushWithAjita for my engagement party in Noida. The team was so professional and punctual. My makeup looked flawless for the entire event and photographs beautifully. The airbrush technique gave me that perfect glow. Highly recommend for special occasions!',
    name: 'Kavya Singh', role: 'Client, Noida',
  },
  {
    quote: 'I completed the Professional Makeup Course at BlushWithAjita Academy and it completely changed my life! I’m now earning ₹60,000+ per month as a makeup artist in Gurgaon. The hands-on training and business guidance were invaluable. Best decision ever!',
    name: 'Sneha Agarwal', role: 'Makeup Artist Graduate',
  },
];

export const SUCCESS_STORIES = [
  {
    quote: 'After completing the 6-week course, I started earning ₹50,000+ per month. The HD makeup techniques I learned are in high demand for weddings. Ajita ma’am’s teaching style is so practical: we practiced on 20+ models during the course!',
    name: 'Pooja Verma', role: 'Professional Makeup Artist',
  },
  {
    quote: 'The Makeup & Hair Styling combo course was the best investment I made. I now run my own salon in Gurgaon with 4 staff members. The business guidance and marketing tips helped me grow from zero to ₹2 lakh monthly revenue in just 8 months!',
    name: 'Simran Kaur', role: 'Salon Owner & MUA',
  },
  {
    quote: 'I took the self-grooming course first, then upgraded to the professional course. Now I specialize in destination weddings and charge ₹30,000+ per bride. The portfolio photoshoot included in the course helped me build my Instagram to 10K followers!',
    name: 'Nisha Gupta', role: 'Makeup Artist',
  },
];

// ---------- Online courses ----------
export const ONLINE = {
  popular: [
    'Self Makeup Course',
    'Online Intensive Bridal / Engagement / Pre-Wedding Makeup Course',
    'Online Intensive Bridal Makeup Course I & II',
    'Online Intensive Bridal Makeup Course II',
  ],
  kit: {
    name: 'MDM PRO 29 Brush Kit',
    text: 'The MDM Brush Kit has 29 brushes specially designed for professional makeup artistry. These brushes include everything from powder brushes to detailed lip brushes.',
    mrp: 23000,
    price: 17000,
  },
  why: ['Tips and tricks for flawless makeup', 'Professional product recommendations', 'Detailed demonstration of makeup steps', 'Lifetime access to recorded classes', 'Hands-on practice guidance'],
};
