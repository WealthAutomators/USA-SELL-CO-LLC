"use client";

import { dealsEndTime, homepageDealsSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { CountdownTimer } from "@/components/ui/countdown-timer";
import { Carousel } from "@/components/ui/carousel";
import { ProductCard } from "@/components/product/product-card";

export function DealsOfTheDay() {
  const deals = getProductsBySlugs(homepageDealsSlugs);

  return (
    <section className="relative overflow-hidden bg-secondary py-12 md:py-16">
      <div className="pointer-events-none absolute -left-16 top-8 h-40 w-40 rounded-full border-[10px] border-accent/40" />
      <div className="pointer-events-none absolute -right-10 bottom-0 h-48 w-48 rounded-full bg-primary/20 blur-2xl" />

      <Container className="relative">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">DEAL ZONE</h2>
            <p className="mt-2 max-w-md text-white/85">
              Limited-time prices on products worth grabbing.
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-lg bg-white/10 px-4 py-3 backdrop-blur-sm">
            <span className="text-sm font-semibold text-white">Ends in</span>
            <CountdownTimer endTime={dealsEndTime} variant="onColor" />
          </div>
        </div>

        <Carousel slidesToShow={4} className="px-8 [&_h3]:text-foreground">
          {deals.map((product) => (
            <div key={product.id} className="rounded-xl bg-white p-1 shadow-sm">
              <ProductCard product={product} />
            </div>
          ))}
        </Carousel>
      </Container>
    </section>
  );
}
