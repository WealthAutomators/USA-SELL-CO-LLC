"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { categories } from "@/data/categories";
import { quickShopCategorySlugs } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function CategoryCarousel() {
  const quickCategories = categories.filter((c) =>
    (quickShopCategorySlugs as readonly string[]).includes(c.slug)
  );

  return (
    <section className="py-12 md:py-16">
      <Container>
        <SectionHeading title="SHOP YOUR WAY" subtitle="Browse the departments shoppers come back to most." />
        <div className="scrollbar-hide -mx-4 flex gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 md:grid-cols-4 lg:grid-cols-6">
          {quickCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.03 }}
              className="w-[42%] shrink-0 sm:w-auto"
            >
              <Link
                href={`/categories/${category.slug}`}
                className="group block overflow-hidden rounded-lg border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="relative aspect-[5/4] overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 42vw, 16vw"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 px-3 py-3">
                  <span className="text-sm font-semibold text-foreground">{category.name}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-secondary transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
