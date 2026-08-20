"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { promotionalBanner, homepagePicksSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function PromotionalBanner() {
  const products = getProductsBySlugs(homepagePicksSlugs).slice(0, 3);

  return (
    <section className="py-12 md:py-16">
      <Container>
        <div className="relative overflow-hidden rounded-2xl bg-primary px-6 py-12 md:px-12 md:py-16 lg:px-16">
          <div className="pointer-events-none absolute -left-10 top-0 h-40 w-40 rounded-full border-[12px] border-secondary/30" />
          <div className="pointer-events-none absolute bottom-6 right-1/3 h-3 w-24 rounded-full bg-accent/80" />
          <div className="pointer-events-none absolute -right-8 bottom-0 h-48 w-48 rounded-full bg-secondary/20 blur-2xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
            >
              <h2 className="whitespace-pre-line text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                {promotionalBanner.title}
              </h2>
              <p className="mt-4 max-w-md text-base text-white/80 sm:text-lg">
                {promotionalBanner.description}
              </p>
              <Button asChild size="lg" className="mt-8">
                <Link href={promotionalBanner.buttonLink}>{promotionalBanner.buttonText}</Link>
              </Button>
            </motion.div>

            <div className="relative mx-auto flex w-full max-w-md items-end justify-center gap-3 lg:max-w-none">
              {products.map((product, index) => (
                <motion.div
                  key={product.id}
                  className={`relative overflow-hidden rounded-xl border border-white/15 bg-white shadow-xl ${
                    index === 1 ? "z-10 mb-0 w-[42%]" : "w-[30%] mb-6 opacity-95"
                  }`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Link href={`/product/${product.slug}`}>
                    <div className={`relative ${index === 1 ? "aspect-[3/4]" : "aspect-square"}`}>
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover"
                        sizes="180px"
                      />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
