import { HeroBanner } from "@/components/homepage/hero-banner";
import { CategoryCarousel } from "@/components/homepage/category-carousel";
import { TodaysPicks } from "@/components/homepage/todays-picks";
import { PromotionalBanner } from "@/components/homepage/promotional-banner";
import { BestSellers } from "@/components/homepage/best-sellers";
import { ShopByLifestyle } from "@/components/homepage/shop-by-lifestyle";
import { NewArrivals } from "@/components/homepage/new-arrivals";
import { DealsOfTheDay } from "@/components/homepage/deals-of-the-day";
import { CustomerReviews } from "@/components/homepage/customer-reviews";
import { AboutSection } from "@/components/homepage/about-section";
import { Newsletter } from "@/components/homepage/newsletter";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <CategoryCarousel />
      <TodaysPicks />
      <PromotionalBanner />
      <BestSellers />
      <ShopByLifestyle />
      <NewArrivals />
      <DealsOfTheDay />
      <CustomerReviews />
      <AboutSection />
      <Newsletter />
    </>
  );
}
