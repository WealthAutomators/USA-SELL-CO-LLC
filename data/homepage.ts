import {
  Feature,
  HeroSlide,
  PromoBanner,
} from "@/types";

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    image: "/hero/hero-1.jpg",
    headline: "EVERYDAY FINDS.\nBETTER CHOICES.",
    description:
      "Discover useful products for your home, work, family and everyday life.",
    ctaText: "Shop Now",
    ctaLink: "/shop",
    secondaryCtaText: "Explore Deals",
    secondaryCtaLink: "/shop?sale=true",
  },
];

export const heroProductSlugs = [
  "ceramic-nonstick-skillet-set",
  "portable-power-bank-65w",
  "weekender-duffel-bag",
  "compression-packing-cubes",
] as const;

export const features: Feature[] = [
  {
    id: "1",
    icon: "truck",
    title: "Free Shipping Over $75",
    description: "Nationwide delivery in 3–5 business days on qualifying orders.",
  },
  {
    id: "2",
    icon: "shield",
    title: "Secure Checkout",
    description: "Encrypted payments and a checkout flow built for confidence.",
  },
  {
    id: "3",
    icon: "rotate",
    title: "Easy 30-Day Returns",
    description: "Changed your mind? Send it back within 30 days, no drama.",
  },
  {
    id: "4",
    icon: "headphones",
    title: "Helpful Support",
    description: "Our team is available Mon–Fri to help with orders and questions.",
  },
];

export const dealsEndTime = new Date(Date.now() + 1000 * 60 * 60 * 18).toISOString();

export const quickShopCategorySlugs = [
  "electronics",
  "home-kitchen",
  "beauty",
  "sports-outdoors",
  "office-supplies",
  "toys-games",
  "baby-products",
  "pet-supplies",
  "fashion-accessories",
  "health-wellness",
  "travel",
  "bathroom",
] as const;

export const homepagePicksSlugs = [
  "ceramic-nonstick-skillet-set",
  "portable-power-bank-65w",
  "automatic-pet-fountain",
  "magnetic-building-tiles",
  "weekender-duffel-bag",
  "smart-body-scale",
  "air-fryer",
  "bath-towel-set",
] as const;

export const homepageDealsSlugs = [
  "portable-power-bank-65w",
  "air-fryer",
  "bath-towel-set",
  "dog-bed",
  "compression-packing-cubes",
  "heated-eyelash-curler",
] as const;

export const homepageBestsellerSlugs = [
  "air-fryer",
  "ceramic-nonstick-skillet-set",
  "yoga-mat",
  "dog-bed",
  "magnetic-building-tiles",
  "coffee-grinder",
  "weekender-duffel-bag",
  "portable-power-bank-65w",
] as const;

export const homepageFeaturedSlugs = [
  "ceramic-nonstick-skillet-set",
  "portable-power-bank-65w",
  "bath-towel-set",
  "magnetic-building-tiles",
  "cork-desk-pad-xl",
  "air-fryer",
  "yoga-mat",
  "dog-bed",
] as const;

export const homepageNewArrivalSlugs = [
  "wireless-hdmi-cast-kit",
  "countertop-ice-maker",
  "jade-roller-gua-sha-set",
  "camping-hammock-double",
  "white-noise-sleep-machine",
  "tsa-toiletry-bottle-kit",
] as const;

export const lifestyleCollections = [
  {
    id: "1",
    title: "For The Home",
    description: "Kitchen, bathroom, and living-space upgrades that earn their keep.",
    image: "/banners/lifestyle-home.jpg",
    href: "/categories/home-kitchen",
    size: "large" as const,
  },
  {
    id: "2",
    title: "For The Office",
    description: "Desk tools that make focus feel a little easier.",
    image: "/banners/lifestyle-office.jpg",
    href: "/categories/office-supplies",
    size: "small" as const,
  },
  {
    id: "3",
    title: "For The Family",
    description: "Toys, baby gear, and shared favorites for everyday life.",
    image: "/banners/lifestyle-family.jpg",
    href: "/categories/toys-games",
    size: "small" as const,
  },
  {
    id: "4",
    title: "For The Weekend",
    description: "Outdoor and wellness picks for time off the clock.",
    image: "/banners/lifestyle-weekend.jpg",
    href: "/categories/sports-outdoors",
    size: "medium" as const,
  },
  {
    id: "5",
    title: "For The Traveler",
    description: "Packing systems and trip essentials that stay organized.",
    image: "/banners/lifestyle-travel.jpg",
    href: "/categories/travel",
    size: "medium" as const,
  },
  {
    id: "6",
    title: "For The Creator",
    description: "Tech and lighting that support projects and play.",
    image: "/banners/lifestyle-creator.jpg",
    href: "/categories/electronics",
    size: "small" as const,
  },
];

export const promotionalBanner: PromoBanner = {
  id: "1",
  title: "MAKE EVERYDAY\nA LITTLE BETTER.",
  description: "Smart finds for the way you live, work and play.",
  buttonText: "Shop the Collection",
  buttonLink: "/shop",
  image: "/banners/featured.jpg",
};

export const aboutSection = {
  title: "SHOPPING WITHOUT THE RUNAROUND.",
  description:
    "USA Sell Co brings together useful products across home, technology, family, work and everyday living, making it easier to find something worth bringing home.",
  checklist: [
    "Broad selection across home, tech, family, and lifestyle",
    "Clear pricing with regular deal opportunities",
    "Nationwide shipping with tracking on every order",
    "Friendly support when you need a hand",
  ],
  buttonText: "Explore USA Sell Co",
  buttonLink: "/shop",
  image: "/banners/about.jpg",
};

export const featuredCollection = {
  title: "Today's Picks",
  description: "A rotating mix of useful finds across the store.",
  bannerImage: "/banners/featured.jpg",
  categorySlug: "home-kitchen",
};

export const bestSellerTabs = [
  { label: "All", slug: "all" },
  { label: "Electronics", slug: "electronics" },
  { label: "Home & Kitchen", slug: "home-kitchen" },
  { label: "Beauty", slug: "beauty" },
  { label: "Sports", slug: "sports-outdoors" },
];

export const newsletter = {
  title: "GET THE GOOD STUFF FIRST.",
  description: "New arrivals, useful finds and exclusive deals delivered to your inbox.",
  placeholder: "Enter your email address",
  buttonText: "Subscribe",
};

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];
