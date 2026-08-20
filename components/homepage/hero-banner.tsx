"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { heroProductSlugs, heroSlides } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function HeroBanner() {
  const slide = heroSlides[0];
  const heroProducts = getProductsBySlugs(heroProductSlugs);
  const [dominant, ...floating] = heroProducts;

  return (
    <section className="relative overflow-hidden bg-primary">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(30deg, transparent 40%, rgba(255,255,255,0.35) 40%, rgba(255,255,255,0.35) 60%, transparent 60%), linear-gradient(150deg, transparent 40%, rgba(255,255,255,0.2) 40%, rgba(255,255,255,0.2) 55%, transparent 55%)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="pointer-events-none absolute -right-20 top-1/4 h-80 w-80 rounded-full bg-secondary/30 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-56 w-56 rounded-full bg-accent/20 blur-3xl" />

      <Container className="relative grid items-center gap-10 py-14 md:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:py-20">
        <motion.div
          className="max-w-xl text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <h1 className="whitespace-pre-line text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            {slide.headline}
          </h1>
          <p className="mt-5 max-w-md text-base text-white/85 sm:text-lg">{slide.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href={slide.ctaLink}>{slide.ctaText}</Link>
            </Button>
            {slide.secondaryCtaText && slide.secondaryCtaLink && (
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/45 bg-transparent text-white hover:bg-white hover:text-primary"
              >
                <Link href={slide.secondaryCtaLink}>{slide.secondaryCtaText}</Link>
              </Button>
            )}
          </div>
        </motion.div>

        <div className="relative mx-auto min-h-[340px] w-full max-w-lg lg:min-h-[420px] lg:max-w-none">
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary/35 blur-3xl lg:h-96 lg:w-96" />

          {dominant && (
            <motion.div
              className="absolute left-1/2 top-6 z-10 w-[68%] -translate-x-1/2 overflow-hidden rounded-xl border border-white/15 bg-white shadow-2xl lg:top-4 lg:w-[72%]"
              initial={{ opacity: 0, y: 30, rotate: -2 }}
              animate={{ opacity: 1, y: 0, rotate: -2 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ y: -6 }}
            >
              <Link href={`/product/${dominant.slug}`} className="block">
                <div className="relative aspect-[4/5]">
                  <Image
                    src={dominant.images[0]}
                    alt={dominant.name}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 60vw, 28vw"
                  />
                </div>
                <div className="border-t border-border p-3">
                  <p className="line-clamp-1 text-sm font-semibold text-foreground">{dominant.name}</p>
                  <p className="mt-0.5 text-sm font-bold text-secondary">
                    {formatPrice(dominant.salePrice ?? dominant.price)}
                  </p>
                </div>
              </Link>
            </motion.div>
          )}

          {floating[0] && (
            <motion.div
              className="absolute -left-1 bottom-8 z-20 w-[42%] overflow-hidden rounded-xl border border-white/20 bg-white shadow-xl sm:left-0 lg:-left-4 lg:bottom-10"
              initial={{ opacity: 0, x: -24, y: 16 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25 }}
              whileHover={{ y: -4 }}
            >
              <Link href={`/product/${floating[0].slug}`} className="block">
                <div className="relative aspect-square">
                  <Image
                    src={floating[0].images[0]}
                    alt={floating[0].name}
                    fill
                    className="object-cover"
                    sizes="160px"
                  />
                </div>
                <div className="p-2.5">
                  <p className="line-clamp-1 text-xs font-semibold text-foreground">{floating[0].name}</p>
                  <p className="text-xs font-bold text-secondary">
                    {formatPrice(floating[0].salePrice ?? floating[0].price)}
                  </p>
                </div>
              </Link>
            </motion.div>
          )}

          {floating[1] && (
            <motion.div
              className="absolute -right-1 top-16 z-20 w-[40%] overflow-hidden rounded-xl border border-white/20 bg-white shadow-xl sm:right-0 lg:-right-2 lg:top-20"
              initial={{ opacity: 0, x: 24, y: -12 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.55, delay: 0.35 }}
              whileHover={{ y: -4 }}
            >
              <Link href={`/product/${floating[1].slug}`} className="block">
                <div className="relative aspect-square">
                  <Image
                    src={floating[1].images[0]}
                    alt={floating[1].name}
                    fill
                    className="object-cover"
                    sizes="150px"
                  />
                </div>
                <div className="p-2.5">
                  <p className="line-clamp-1 text-xs font-semibold text-foreground">{floating[1].name}</p>
                  <p className="text-xs font-bold text-secondary">
                    {formatPrice(floating[1].salePrice ?? floating[1].price)}
                  </p>
                </div>
              </Link>
            </motion.div>
          )}

          <motion.div
            className="absolute bottom-2 right-4 z-30 rounded-lg bg-secondary px-3 py-2 text-white shadow-lg lg:bottom-6 lg:right-8"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.5 }}
          >
            <p className="text-[10px] font-bold uppercase tracking-wider text-white/90">Deal</p>
            <p className="text-sm font-extrabold">Up to 25% Off</p>
          </motion.div>

          {floating[2] && (
            <motion.div
              className="absolute -bottom-4 left-1/2 z-20 hidden w-[36%] -translate-x-1/2 overflow-hidden rounded-xl border border-white/20 bg-white shadow-xl sm:block lg:bottom-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.4 }}
            >
              <Link href={`/product/${floating[2].slug}`} className="flex items-center gap-2 p-2">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md">
                  <Image
                    src={floating[2].images[0]}
                    alt={floating[2].name}
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </div>
                <div className="min-w-0">
                  <p className="line-clamp-1 text-xs font-semibold text-foreground">{floating[2].name}</p>
                  <p className="text-xs font-bold text-secondary">
                    {formatPrice(floating[2].salePrice ?? floating[2].price)}
                  </p>
                </div>
              </Link>
            </motion.div>
          )}
        </div>
      </Container>
    </section>
  );
}
