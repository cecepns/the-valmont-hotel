export const HOTEL_INFO = {
  name: "The Valmont Hotel",
  tagline: "Timeless European Elegance with Panoramic Highland Views",
  shortDescription:
    "An architectural sanctuary blending classical European sophistication with warm Indonesian hospitality, framed by breathtaking mountain vistas.",
  logo: "/images/logo.png",
  logoLight: "/images/logo-light.png",
  rating: 4.9,
  reviewCount: 428,
  address:
    "Jl. Sudirman No. 15, RW 001 RT 002, Kel. Tarok Dipo, Kec. Guguk Panjang (Guguak Panjang), Kota Bukittinggi, Sumatera Barat 26138",
  phone: "+62 752 880 1888",
  whatsapp: "+6281288001888",
  email: "reservations@thevalmonthotel.com",
  eventsEmail: "events@thevalmonthotel.com",
  checkInTime: "14:00 WIB",
  checkOutTime: "12:00 WIB",
  instagramUrl: "https://instagram.com/thevalmonthotel",
  facebookUrl: "https://facebook.com/thevalmonthotel",
  tiktokUrl: "https://tiktok.com/@thevalmonthotel",
  stats: [
    { label: "Luxury Rooms & Suites", value: "84" },
    { label: "Grand Ballroom Capacity", value: "300+" },
    { label: "Panoramic Rooftop", value: "360°" },
    { label: "Guest Satisfaction", value: "4.9/5" },
  ],
};

export const HERO_SLIDES = [
  {
    id: "day-panorama",
    image: "/images/building/building-day-1.jpeg",
    eyebrow: "WELCOME TO THE VALMONT HOTEL",
    title: "Timeless European Grandeur in the Highlands",
    subtitle:
      "Wake up to majestic mountain horizons from our neoclassical sanctuary in the heart of the city.",
  },
  {
    id: "night-facade",
    image: "/images/building/building-night.jpeg",
    eyebrow: "ARCHITECTURAL LANDMARK",
    title: "Where Classic Elegance Illuminates the Night",
    subtitle:
      "Refined hospitality, bespoke suites, and curated culinary experiences crafted for discerning travelers.",
  },
  {
    id: "grand-lobby",
    image: "/images/lobby/lobby-1.jpeg",
    eyebrow: "REFINED HOSPITALITY",
    title: "Step Into Crystal-Lit Serenity",
    subtitle:
      "Polished marble, gleaming chandeliers, and attentive 24-hour concierge service from the moment you arrive.",
  },
];

export const ROOMS_DATA = [
  {
    id: "superior-room",
    name: "Superior Room",
    category: "Rooms",
    badge: "Guest Favorite",
    size: "28 m²",
    maxGuests: 2,
    bedType: "1 Queen Bed or 2 Twin Beds",
    view: "City & Highland View",
    pricePerNight: 850000,
    originalPrice: 1050000,
    shortDescription:
      "Warm timber accents, plush Egyptian cotton bedding, and serene neoclassical detailing designed for effortless rest.",
    description:
      "Our Superior Room offers an inviting sanctuary tailored for both business and leisure travelers. Thoughtfully appointed with warm acoustic paneling, ambient cove lighting, a dedicated work desk, and a sleek marble-finished bathroom with rain shower.",
    images: [
      "/images/superior/superior-1.jpeg",
      "/images/superior/superior-2.jpeg",
      "/images/superior/superior-3.jpeg",
      "/images/superior/superior-4.jpeg",
      "/images/bathroom/bathroom-1.jpeg",
    ],
    amenities: [
      "High-Speed Wi-Fi",
      "50\" Smart LED TV",
      "Walk-in Rain Shower",
      "Artisanal Coffee & Tea",
      "In-Room Safe",
      "Individual Climate Control",
      "Complimentary Breakfast for 2",
      "24-Hour Room Service",
    ],
  },
  {
    id: "executive-deluxe",
    name: "Executive Deluxe Room",
    category: "Deluxe",
    badge: "Best Value",
    size: "36 m²",
    maxGuests: 3,
    bedType: "1 King Bed + Lounge Corner",
    view: "Panoramic City & Mountain View",
    pricePerNight: 1250000,
    originalPrice: 1500000,
    shortDescription:
      "Expanded living comfort with classic French molding, elevated lounge seating, and sweeping highland sunlight.",
    description:
      "Designed for travelers who appreciate extra space and elevated tranquility, the Executive Deluxe Room features refined wall moldings, a plush King bed, an executive seating alcove, and premium marble bath amenities.",
    images: [
      "/images/deluxe/deluxe-1.jpeg",
      "/images/deluxe/deluxe-2.jpeg",
      "/images/deluxe/deluxe-3.jpeg",
      "/images/bathroom/bathroom-2.jpeg",
      "/images/bathroom/bathroom-3.jpeg",
    ],
    amenities: [
      "High-Speed Wi-Fi",
      "55\" Smart LED TV",
      "Private Lounge Corner",
      "Luxury Marble Bathroom",
      "Espresso Machine & Minibar",
      "Plush Bathrobes & Slippers",
      "Complimentary Breakfast for 2",
      "Late Check-Out Priority",
    ],
  },
  {
    id: "valmont-suite",
    name: "Valmont Suite Room",
    category: "Suites",
    badge: "Signature Suite",
    size: "52 m²",
    maxGuests: 4,
    bedType: "1 King Bed + Private Balcony",
    view: "Direct Mountain View & Juliet Balcony",
    pricePerNight: 2150000,
    originalPrice: 2600000,
    shortDescription:
      "Our crown jewel featuring wrought-iron balconies opening directly to iconic mountain vistas and bespoke luxury finishes.",
    description:
      "Indulge in the pinnacle of The Valmont Hotel. The signature Valmont Suite pairs classical wrought-iron French balcony doors with unobstructed mountain panoramas, a generous separate living lounge, spa-inspired marble bathroom, and personalized VIP turndown service.",
    images: [
      "/images/suite/suite-1.jpeg",
      "/images/suite/suite-2.jpeg",
      "/images/suite/suite-3.jpeg",
      "/images/suite/suite-4.jpeg",
      "/images/bathroom/bathroom-4.jpeg",
      "/images/bathroom/bathroom-5.jpeg",
    ],
    amenities: [
      "Private Mountain-View Balcony",
      "Separate Living Lounge",
      "65\" 4K Smart TV",
      "Deep Marble Spa Bath & Rain Shower",
      "Welcome Fruit & Patisserie",
      "Complimentary Rooftop Sunset Drink",
      "Complimentary Breakfast for 2",
      "Dedicated Concierge & Valet",
    ],
  },
];

export const DINING_VENUES = [
  {
    id: "valmont-restaurant",
    name: "Le Valmont All-Day Dining",
    subtitle: "Lobby Level • International & Authentic Heritage Cuisine",
    hours: "06:30 – 22:30 WIB",
    dressCode: "Smart Casual",
    capacity: "120 Seats",
    description:
      "Bathed in warm golden light amidst classical marble columns and brass detailing, Le Valmont Restaurant celebrates both refined European classics and rich local highland culinary heritage. Enjoy lavish morning buffets, curated business lunches, and candlelit dinners.",
    highlights: [
      "Daily Artisanal Buffet Breakfast (06:30 – 10:30)",
      "Signature Highland & Continental À La Carte",
      "Freshly Baked French Pastries & Specialty Coffee",
      "Private Semi-Enclosed Dining Alcoves",
    ],
    images: [
      "/images/restaurant/restaurant-1.jpeg",
      "/images/restaurant/restaurant-2.jpeg",
      "/images/restaurant/restaurant-3.jpeg",
      "/images/restaurant/restaurant-4.jpeg",
    ],
  },
  {
    id: "sky-rooftop",
    name: "Valmont Sky Terrace & Rooftop",
    subtitle: "Top Floor • 360° Mountain & City Panorama",
    hours: "15:00 – 23:00 WIB",
    dressCode: "Resort Chic",
    capacity: "80 Seats",
    description:
      "Perched atop The Valmont Hotel, our open-air Sky Terrace offers an unrivaled panoramic backdrop of the surrounding mountain peaks and twinkling city lights. The ideal setting for golden-hour mocktails, artisanal bites, and intimate evening gatherings.",
    highlights: [
      "Unobstructed 360° Mountain Horizon View",
      "Curated Signature Mocktails & Artisan Tea",
      "Golden Hour Sunset Lounge Seating",
      "Available for Private Rooftop Soirées",
    ],
    images: [
      "/images/rooftop/rooftop-1.jpeg",
      "/images/rooftop/rooftop-2.jpeg",
      "/images/rooftop/rooftop-3.jpeg",
      "/images/rooftop/rooftop-4.jpeg",
    ],
  },
];

export const EVENT_SPACES = {
  title: "Valmont Grand Ballroom",
  subtitle: "Meetings, Weddings & Bespoke Celebrations",
  description:
    "Host unforgettable weddings, executive conferences, and gala dinners in our elegantly proportioned ballroom. Equipped with modern audiovisual systems, refined acoustic design, customizable lighting, and a dedicated events team to orchestrate every detail.",
  area: "360 m²",
  ceilingHeight: "5.2 m",
  images: [
    "/images/ballroom/ballroom-1.jpeg",
    "/images/ballroom/ballroom-2.jpeg",
    "/images/ballroom/ballroom-3.jpeg",
    "/images/ballroom/ballroom-4.jpeg",
  ],
  layouts: [
    { name: "Theater", capacity: 320, idealFor: "Conferences, Seminars & Keynotes" },
    { name: "Banquet", capacity: 220, idealFor: "Wedding Receptions & Gala Dinners" },
    { name: "Classroom", capacity: 160, idealFor: "Corporate Training & Workshops" },
    { name: "Cocktail", capacity: 350, idealFor: "Product Launches & Social Mixers" },
  ],
};

export const FACILITIES_DATA = [
  {
    id: "grand-lobby",
    title: "Grand Chandelier Lobby & 24h Concierge",
    category: "Hospitality",
    description:
      "Arrive into a serene, marble-clad atrium crowned with crystal chandeliers and attended around the clock by our warm concierge desk.",
    image: "/images/lobby/lobby-2.jpeg",
  },
  {
    id: "rooftop-deck",
    title: "Panoramic Mountain Rooftop",
    category: "Leisure",
    description:
      "Breathe in crisp highland air from our elevated rooftop deck overlooking the majestic mountain skyline.",
    image: "/images/rooftop/rooftop-2.jpeg",
  },
  {
    id: "marble-bathrooms",
    title: "Spa-Inspired Marble Bathrooms",
    category: "In-Room Luxury",
    description:
      "Every room features sleek veined marble walls, walk-in rain showers, illuminated vanity mirrors, and botanical bath amenities.",
    image: "/images/bathroom/bathroom-1.jpeg",
  },
  {
    id: "elegant-corridors",
    title: "Keycard Elevators & Serene Corridors",
    category: "Security & Comfort",
    description:
      "Access-controlled high-speed elevators and acoustically hushed classical corridors ensure absolute privacy on every floor.",
    image: "/images/corridor/corridor-1.jpeg",
  },
  {
    id: "basement-parking",
    title: "Spacious Covered Basement Parking",
    category: "Convenience",
    description:
      "Complimentary, well-lit underground parking with 24-hour CCTV surveillance and direct elevator access to the lobby.",
    image: "/images/parking/parking-1.jpeg",
  },
  {
    id: "grand-ballroom",
    title: "Pillarless Grand Ballroom",
    category: "Events",
    description:
      "Flexible event venue crafted for executive summits, intimate weddings, and milestone banquets with full AV support.",
    image: "/images/ballroom/ballroom-1.jpeg",
  },
];

export const SPECIAL_OFFERS = [
  {
    id: "early-bird",
    code: "VALMONT15",
    badge: "Save 15%",
    title: "Highland Early Escape",
    subtitle: "Book 14 days in advance & enjoy exclusive savings",
    description:
      "Plan ahead and receive 15% off our Best Flexible Rate, complimentary buffet breakfast for two, and priority room upgrade subject to availability.",
    image: "/images/building/building-day-2.jpeg",
    validUntil: "Valid for stays through Dec 2026",
    recommendedRoom: "executive-deluxe",
  },
  {
    id: "suite-romance",
    code: "SUITEVIP",
    badge: "Honeymoon & Suite",
    title: "Valmont Suite Mountain Retreat",
    subtitle: "Curated luxury for couples & special occasions",
    description:
      "Stay in our signature Valmont Suite with welcome patisserie, complimentary sunset drinks at the Sky Terrace, and late check-out until 14:00 WIB.",
    image: "/images/suite/suite-2.jpeg",
    validUntil: "Includes Rooftop Sunset Experience",
    recommendedRoom: "valmont-suite",
  },
  {
    id: "business-stay",
    code: "EXECBIZ",
    badge: "Corporate",
    title: "Executive Business Privilege",
    subtitle: "Seamless productivity with refined comfort",
    description:
      "Includes high-speed dedicated Wi-Fi, complimentary pressing for 2 garments per stay, express check-in, and 15% off dining at Le Valmont.",
    image: "/images/lobby/lobby-4.jpeg",
    validUntil: "Available Sunday – Thursday",
    recommendedRoom: "superior-room",
  },
];

export const GALLERY_ITEMS = [
  { id: "g1", category: "Exterior", title: "The Valmont Hotel — Highland Panorama", image: "/images/building/building-day-1.jpeg" },
  { id: "g2", category: "Exterior", title: "Illuminated Neoclassical Facade at Night", image: "/images/building/building-night.jpeg" },
  { id: "g3", category: "Exterior", title: "Daylight Architectural Elevation", image: "/images/building/building-day-2.jpeg" },
  { id: "g4", category: "Lobby", title: "Grand Crystal Chandelier Lobby", image: "/images/lobby/lobby-1.jpeg" },
  { id: "g5", category: "Lobby", title: "Reception & 24-Hour Concierge", image: "/images/lobby/lobby-3.jpeg" },
  { id: "g6", category: "Lobby", title: "Lounge & Arrival Atrium", image: "/images/lobby/lobby-5.jpeg" },
  { id: "g7", category: "Rooms", title: "Valmont Suite Mountain Balcony", image: "/images/suite/suite-1.jpeg" },
  { id: "g8", category: "Rooms", title: "Valmont Suite Living Ambience", image: "/images/suite/suite-3.jpeg" },
  { id: "g9", category: "Rooms", title: "Executive Deluxe Room", image: "/images/deluxe/deluxe-1.jpeg" },
  { id: "g10", category: "Rooms", title: "Superior Room Comfort", image: "/images/superior/superior-1.jpeg" },
  { id: "g11", category: "Dining", title: "Le Valmont All-Day Dining", image: "/images/restaurant/restaurant-1.jpeg" },
  { id: "g12", category: "Dining", title: "Elegant Dining Hall Seating", image: "/images/restaurant/restaurant-5.jpeg" },
  { id: "g13", category: "Rooftop", title: "360° Highland Rooftop View", image: "/images/rooftop/rooftop-1.jpeg" },
  { id: "g14", category: "Rooftop", title: "Sky Terrace Lounge", image: "/images/rooftop/rooftop-3.jpeg" },
  { id: "g15", category: "Ballroom", title: "Valmont Grand Ballroom", image: "/images/ballroom/ballroom-1.jpeg" },
  { id: "g16", category: "Ballroom", title: "Banquet & Conference Setup", image: "/images/ballroom/ballroom-2.jpeg" },
  { id: "g17", category: "Facilities", title: "Marble Rain-Shower Bathroom", image: "/images/bathroom/bathroom-3.jpeg" },
  { id: "g18", category: "Facilities", title: "Covered Basement Parking", image: "/images/parking/parking-2.jpeg" },
];

export const TESTIMONIALS = [
  {
    id: "t1",
    name: "Nadia Kusuma",
    role: "Staycation Guest • Jakarta",
    rating: 5,
    quote:
      "The mountain view from the Valmont Suite balcony is unforgettable. The neoclassical lobby feels like a boutique European palace, yet the staff warmth is wonderfully heartfelt.",
  },
  {
    id: "t2",
    name: "Hendra Wijaya",
    role: "Corporate Director • Padang",
    rating: 5,
    quote:
      "We hosted our annual leadership summit in the Grand Ballroom. Flawless AV, delicious banquet catering, spacious basement parking, and spotless rooms for all 60 delegates.",
  },
  {
    id: "t3",
    name: "Alya & Farhan",
    role: "Honeymoon Couple • Bandung",
    rating: 5,
    quote:
      "Golden hour at the rooftop overlooking the mountain was pure magic. Breakfast at Le Valmont had both flaky croissants and authentic local dishes—we will definitely return.",
  },
];

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Rooms", href: "/rooms" },
  { label: "Offers", href: "/offers" },
  { label: "Dining", href: "/dining" },
  { label: "Meetings", href: "/meetings" },
  { label: "Facilities", href: "/facilities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const FAQ_ITEMS = [
  {
    category: "Rooms & Stay",
    question: "What are the check-in and check-out times at The Valmont Hotel?",
    answer:
      "Standard check-in begins at 14:00 WIB and check-out is until 12:00 WIB. Early check-in and late check-out are available upon request and subject to room availability (priority for Valmont Suite guests).",
  },
  {
    category: "Rooms & Stay",
    question: "Is breakfast included in the room rate?",
    answer:
      "Yes, all direct room bookings include complimentary daily artisanal buffet breakfast for two guests at Le Valmont All-Day Dining from 06:30 to 10:30 WIB.",
  },
  {
    category: "Location & Parking",
    question: "Does the hotel provide complimentary parking?",
    answer:
      "Yes, we offer spacious, well-lit covered basement parking with 24-hour CCTV surveillance and direct elevator access to the grand lobby, complimentary for all in-house and event guests.",
  },
  {
    category: "Dining & Rooftop",
    question: "Can non-staying guests visit the Sky Terrace Rooftop or Le Valmont Restaurant?",
    answer:
      "Absolutely. Both Le Valmont All-Day Dining and Valmont Sky Terrace & Rooftop welcome outside guests daily. We recommend reserving a table in advance for sunset hours on weekends.",
  },
  {
    category: "Meetings & Events",
    question: "What is the maximum capacity of the Valmont Grand Ballroom?",
    answer:
      "Our pillarless 360 m² Grand Ballroom accommodates up to 350 guests in cocktail style, 320 in theater setup, 220 for banquet dinners/weddings, and 160 in classroom configuration.",
  },
];
