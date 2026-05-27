// Site configuration — update these values when brand assets are ready
const siteConfig = {
  name: 'Noodle Brand',          // Change to your brand name
  tagline: 'A Bowl of Warmth',   // Default English, per-locale in messages
  url: 'https://noodle.uz',      // Domain
  localeLabels: {
    uz: "O'zbekcha",
    ru: 'Русский',
    en: 'English',
  },
  social: {
    instagram: '#',               // Replace with actual URLs
    telegram: '#',
    facebook: '#',
  },
  contact: {
    address: 'Tashkent, Uzbekistan',
    phone: '+998 XX XXX XX XX',   // Replace with real number
    email: 'info@noodle.uz',      // Replace with real email
  },
  // Placeholder images — replace with real photos
  images: {
    hero: '/images/hero-bg.jpg',
    logo: '/images/logo.svg',
    placeholder: '/images/placeholder.svg',
    products: {
      default: '/images/products/placeholder.svg',
    },
  },
};

export default siteConfig;
