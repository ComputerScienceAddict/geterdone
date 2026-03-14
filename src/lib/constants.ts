export const SITE_CONFIG = {
  name: "Get Er Done Handyman & HVAC Service",
  shortName: "Get Er Done Handyman",
  phone: "469-954-0070",
  email: "geterdonehandymanllc@gmail.com",
  location: "McKinney, Texas",
  specialOffer: "Save $25 on service call fee",
  address: "McKinney, Texas",
};

// Aliases for easier imports
export const COMPANY = SITE_CONFIG;
export const COMPANY_NAME = SITE_CONFIG.name;
export const PHONE = SITE_CONFIG.phone;
export const EMAIL = SITE_CONFIG.email;
export const LOCATION = SITE_CONFIG.location;
export const CONTACT_PHONE = SITE_CONFIG.phone;
export const CONTACT_EMAIL = SITE_CONFIG.email;

export const SERVICES = [
  { name: "AC Repair", slug: "ac-repair" },
  { name: "HVAC", slug: "hvac" },
  { name: "Plumbing", slug: "plumbing" },
  { name: "Re-Construction", slug: "reconstruction" },
  { name: "Painting", slug: "painting" },
  { name: "Home Renovation", slug: "home-renovation" },
  { name: "Carpenter", slug: "carpenter" },
  { name: "Electrical", slug: "electrical" },
  { name: "Window & Door", slug: "window-door" },
  { name: "Gadget Repair", slug: "gadget-repair" },
];

export const SERVICE_ITEMS = [
  { name: "General Repairs", description: "From fixing door hinges to repairing drywall, we handle it all." },
  { name: "HVAC Services", description: "AC repair, heating, maintenance, and HVAC installation." },
  { name: "Plumbing Services", description: "Leak repairs, installations, and plumbing emergencies." },
  { name: "Electrical Services", description: "Wiring, fixtures, and electrical upgrades." },
  { name: "Painting Services", description: "Interior and exterior painting for your home." },
  { name: "Carpenter Services", description: "Custom woodwork and carpentry solutions." },
  { name: "Re-Construction", description: "Full renovation and remodeling services." },
  { name: "Emergency Repairs", description: "24/7 emergency repair when you need us most." },
];

export const MEMBERSHIP_PLANS = [
  {
    id: "residential",
    name: "Residential",
    price: 49,
    description: "For homeowners who need reliable repair help",
    features: [
      "Priority scheduling",
      "10% off all services",
      "Annual HVAC tune-up included",
      "Phone & text support",
    ],
    popular: false,
  },
  {
    id: "commercial",
    name: "Commercial",
    price: 79,
    description: "For landlords and small businesses",
    features: [
      "Same-day scheduling",
      "15% off all services",
      "Quarterly maintenance check",
      "24/7 emergency line",
      "Dedicated contact",
    ],
    popular: false,
  },
  {
    id: "business",
    name: "Business Plan",
    price: 99,
    description: "For property managers & multiple locations",
    features: [
      "Instant scheduling",
      "20% off all services",
      "Monthly maintenance included",
      "24/7 priority support",
      "Multiple properties covered",
      "Free estimates on request",
    ],
    popular: true,
  },
] as const;

export const MAIN_SERVICES = [
  { id: 1, title: "General Repairs", icon: "tools" },
  { id: 2, title: "Gadget Repair", icon: "gadget" },
  { id: 3, title: "Re-Construction", icon: "construction" },
  { id: 4, title: "Plumbing Services", icon: "plumbing" },
  { id: 5, title: "Painting Services", icon: "painting" },
  { id: 6, title: "Electrical Services", icon: "electrical" },
  { id: 7, title: "Carpenter Services", icon: "carpenter" },
  { id: 8, title: "Emergency Repairs", icon: "emergency" },
];

export const IMAGES = {
  hero: "https://handyman.fixherotheme.com/wp-content/uploads/2023/09/man.png",
  about: "https://handyman.fixherotheme.com/wp-content/uploads/2023/05/image-mins.jpg",
  service1: "https://handyman.fixherotheme.com/wp-content/uploads/2023/05/service_icon_img_1.png",
  service2: "https://handyman.fixherotheme.com/wp-content/uploads/2023/05/service_icon_img_2.png",
  service3: "https://handyman.fixherotheme.com/wp-content/uploads/2023/05/solar_icon.png",
  service4: "https://handyman.fixherotheme.com/wp-content/uploads/2023/05/plumbio_img.png",
  service5: "https://handyman.fixherotheme.com/wp-content/uploads/2023/05/paint-roller_1.png",
  service6: "https://handyman.fixherotheme.com/wp-content/uploads/2023/05/outlet_6.png",
  service7: "https://handyman.fixherotheme.com/wp-content/uploads/2023/05/tools_icon_7.png",
  service8: "https://handyman.fixherotheme.com/wp-content/uploads/2023/05/drill_icon.png",
  project1: "https://picsum.photos/seed/electrical-light/800/600",
  project2: "https://picsum.photos/seed/kitchen-faucet/800/600",
  project3: "https://picsum.photos/seed/sink-counter/800/600",
  project4: "https://picsum.photos/seed/bathroom-reno/800/600",
  project5: "https://picsum.photos/seed/wiring-work/800/600",
  project6: "https://picsum.photos/seed/kitchen-remodel/800/600",
  blog1: "https://handyman.fixherotheme.com/wp-content/uploads/2023/07/blog-10.jpg",
  blog2: "https://handyman.fixherotheme.com/wp-content/uploads/2023/07/blog-9.jpg",
  blog3: "https://handyman.fixherotheme.com/wp-content/uploads/2023/07/blog-6.jpg",
  blog4: "https://handyman.fixherotheme.com/wp-content/uploads/2023/07/blog-1.jpg",
};
