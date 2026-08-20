import { NavLink } from "@/types";
import { categories } from "./categories";

export const mainNavLinks: NavLink[] = [
  { label: "Shop", href: "/shop" },
  { label: "New Arrivals", href: "/new-arrivals" },
  { label: "Best Sellers", href: "/best-sellers" },
  { label: "Deals", href: "/shop?sale=true" },
  {
    label: "Categories",
    href: "/categories",
    children: categories.map((c) => ({
      label: c.name,
      href: `/categories/${c.slug}`,
    })),
  },
];

export const categoryRailLinks: NavLink[] = [
  { label: "Electronics", href: "/categories/electronics" },
  { label: "Home & Kitchen", href: "/categories/home-kitchen" },
  { label: "Beauty", href: "/categories/beauty" },
  { label: "Sports", href: "/categories/sports-outdoors" },
  { label: "Office", href: "/categories/office-supplies" },
  { label: "Toys & Games", href: "/categories/toys-games" },
  { label: "Baby", href: "/categories/baby-products" },
  { label: "Pet Supplies", href: "/categories/pet-supplies" },
  { label: "Fashion", href: "/categories/fashion-accessories" },
  { label: "Health", href: "/categories/health-wellness" },
  { label: "Travel", href: "/categories/travel" },
  { label: "Bathroom", href: "/categories/bathroom" },
];

export const navigationLinks: NavLink[] = [
  { label: "Home", href: "/" },
  ...mainNavLinks,
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerLinks = {
  shop: [
    { label: "Shop All", href: "/shop" },
    { label: "New Arrivals", href: "/new-arrivals" },
    { label: "Best Sellers", href: "/best-sellers" },
    { label: "Deals", href: "/shop?sale=true" },
  ],
  customerCare: [
    { label: "Track Order", href: "/track-order" },
    { label: "Returns", href: "/returns" },
    { label: "Shipping Policy", href: "/shipping" },
    { label: "FAQs", href: "/faq" },
    { label: "Support", href: "/contact" },
  ],
  about: [
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
    { label: "Careers", href: "/contact" },
  ],
  policies: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Refund Policy", href: "/refund" },
  ],
};

export const paymentMethods = [
  { name: "Visa", icon: "/payments/visa.svg" },
  { name: "Mastercard", icon: "/payments/mastercard.svg" },
  { name: "Amex", icon: "/payments/amex.svg" },
  { name: "PayPal", icon: "/payments/paypal.svg" },
  { name: "Apple Pay", icon: "/payments/apple-pay.svg" },
];
