import type {
  Amenity,
  Attraction,
  GalleryItem,
  NavItem,
  Room,
  Testimonial,
  TimelineItem,
} from "@/types";

export const brand = {
  name: "Aurelia Grand Hotel",
  tagLine:
    "Where architecture, serenity, and service become one immersive journey.",
  address: "18 Aurum Bay Drive, Monaco",
  phone: "+377 555 240 980",
  email: "concierge@aureliagrand.com",
};

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Suites", href: "#rooms" },
  { label: "Amenities", href: "#amenities" },
  { label: "Experience", href: "#gallery" },
  { label: "Booking", href: "#booking" },
  { label: "Contact", href: "#contact" },
];

export const timeline: TimelineItem[] = [
  {
    year: "1998",
    title: "Vision Established",
    description:
      "Aurelia was imagined as a sanctuary where modern engineering meets Mediterranean artistry.",
  },
  {
    year: "2006",
    title: "Architectural Reveal",
    description:
      "The flagship oceanfront property opened with sculpted glass façades and biophilic interiors.",
  },
  {
    year: "2015",
    title: "Global Recognition",
    description:
      "Awarded among the top luxury hospitality brands for design-forward guest experiences.",
  },
  {
    year: "2025",
    title: "Immersive Era",
    description:
      "Introduced virtual concierge, immersive suite previews, and personalized guest journeys.",
  },
];

export const rooms: Room[] = [
  {
    id: "skyline-luxury",
    name: "Skyline Luxury Room",
    category: "luxury",
    description:
      "Floor-to-ceiling skyline views, handcrafted marble bath, and personalized butler touchpoints.",
    basePrice: 740,
    size: "52 m²",
    occupancy: "2 Adults",
    images: [
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80",
    ],
    video:
      "https://player.vimeo.com/progressive_redirect/playback/849042029/rendition/720p/file.mp4?loc=external&signature=9156f3b6f7fbfc42c21a1cde9ba66e524f7f904f790e15f07dd5f8f8b6e283e2",
  },
  {
    id: "horizon-deluxe",
    name: "Horizon Deluxe",
    category: "deluxe",
    description:
      "A warm, contemporary retreat with curated art pieces and panoramic sunset balcony seating.",
    basePrice: 960,
    size: "68 m²",
    occupancy: "3 Adults",
    images: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1616594039964-3f2bba3366ad?auto=format&fit=crop&w=1200&q=80",
    ],
    video:
      "https://player.vimeo.com/progressive_redirect/playback/849042058/rendition/720p/file.mp4?loc=external&signature=9f57e2c74bcfb591ea8f0042f698f938eeb85cc4f58bf2f9fe66fbe64f1c3cc0",
  },
  {
    id: "imperial-suite",
    name: "Imperial Signature Suite",
    category: "suite",
    description:
      "Private dining salon, infinity terrace plunge pool, and dedicated lifestyle concierge.",
    basePrice: 1680,
    size: "128 m²",
    occupancy: "4 Adults",
    images: [
      "https://images.unsplash.com/photo-1605346434674-a440ca4dc4c0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    ],
    video:
      "https://player.vimeo.com/progressive_redirect/playback/849042075/rendition/720p/file.mp4?loc=external&signature=ecf52ad96a17992f2e9bb01395d6d80fe4f58f4b53f7db18461dc92ec2f2bb06",
  },
];

export const amenities: Amenity[] = [
  {
    id: "spa",
    title: "Aurum Spa",
    description:
      "Hydro-thermal rituals, aromatherapy suites, and tailor-made restorative journeys.",
    icon: "sparkles",
  },
  {
    id: "pool",
    title: "Infinity Pool",
    description:
      "Ocean-edge temperature-controlled pool deck with sunset lounge and private cabanas.",
    icon: "waves",
  },
  {
    id: "gym",
    title: "Performance Club",
    description:
      "Biomechanics lab, guided strength studio, and elite wellness coaching.",
    icon: "dumbbell",
  },
  {
    id: "restaurant",
    title: "Atelier 98",
    description:
      "Michelin-inspired tasting menus with local terroir and cellar-driven pairings.",
    icon: "utensils",
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    type: "image",
    src: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
    title: "Signature lobby atrium",
    ratio: "portrait",
  },
  {
    id: "g2",
    type: "image",
    src: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=900&q=80",
    title: "Moonlight pool terrace",
    ratio: "landscape",
  },
  {
    id: "g3",
    type: "video",
    src: "https://player.vimeo.com/progressive_redirect/playback/849042104/rendition/720p/file.mp4?loc=external&signature=fa2b2a7d8ecf05358f28626ce4fd08bf11fd9f2445fdbfa66f8be95f09f6cffc",
    title: "Evening concierge experience",
    ratio: "square",
  },
  {
    id: "g4",
    type: "image",
    src: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80",
    title: "Suite skyline panorama",
    ratio: "landscape",
  },
  {
    id: "g5",
    type: "image",
    src: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=900&q=80",
    title: "Private dining lounge",
    ratio: "portrait",
  },
  {
    id: "g6",
    type: "image",
    src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
    title: "Aurum spa interiors",
    ratio: "square",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    guestName: "Elena Morandi",
    role: "Creative Director, Milan",
    quote:
      "Every detail felt choreographed for calm. Aurelia transformed our anniversary into a cinematic memory.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "t2",
    guestName: "Kaito Sato",
    role: "Founder, Tokyo",
    quote:
      "The suite technology and concierge precision were exceptional. This is hospitality engineered as art.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "t3",
    guestName: "Nora Bennett",
    role: "Travel Curator, London",
    quote:
      "From spa rituals to late-night dining, every moment felt intuitive, elegant, and deeply personal.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80",
  },
];

export const attractions: Attraction[] = [
  {
    id: "a1",
    name: "Harbor Promenade",
    distance: "1.2 km",
    travelTime: "6 min by car",
  },
  {
    id: "a2",
    name: "Monte Carlo District",
    distance: "2.8 km",
    travelTime: "12 min by car",
  },
  {
    id: "a3",
    name: "Riviera Art Museum",
    distance: "4.1 km",
    travelTime: "15 min by car",
  },
];

export const bookingHighlights = [
  "Flexible cancellation up to 72 hours",
  "Complimentary airport chauffeur on suites",
  "Member-exclusive welcome amenities",
];
