"use client";

import { homepagePicksSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Carousel } from "@/components/ui/carousel";
import { ProductCard } from "@/components/product/product-card";

export function TodaysPicks() {
  const picks = getProductsBySlugs(homepagePicksSlugs);

  return (
    <section className="bg-muted/40 py-12 md:py-16">
      <Container>
        <SectionHeading
          title="TODAY'S PICKS"
          subtitle="Curated finds worth adding to your cart today."
          viewMoreLink="/shop"
          viewMoreText="Shop All"
        />
        <Carousel slidesToShow={4} className="px-8">
          {picks.map((product) => (
            <div key={product.id} className="relative pt-3">
              <span className="absolute left-3 top-0 z-10 rounded-md bg-accent px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-accent-foreground shadow-sm">
                Picked for You
              </span>
              <ProductCard product={product} className="scale-[1.02]" />
            </div>
          ))}
        </Carousel>
      </Container>
    </section>
  );
}
