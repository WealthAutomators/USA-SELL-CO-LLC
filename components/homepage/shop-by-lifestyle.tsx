"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { lifestyleCollections } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

export function ShopByLifestyle() {
  return (
    <section className="bg-muted/40 py-12 md:py-16">
      <Container>
        <SectionHeading
          title="SHOP BY ROOM & LIFESTYLE"
          subtitle="Collections shaped around how you actually live."
        />
        <div className="grid auto-rows-[180px] gap-4 sm:auto-rows-[200px] md:grid-cols-6 md:auto-rows-[220px] lg:gap-5">
          {lifestyleCollections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className={cn(
                "relative overflow-hidden rounded-xl",
                collection.size === "large" && "md:col-span-3 md:row-span-2",
                collection.size === "medium" && "md:col-span-3",
                collection.size === "small" && "md:col-span-2"
              )}
            >
              <Link href={collection.href} className="group absolute inset-0 block">
                <Image
                  src={collection.image}
                  alt={collection.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-bold text-white md:text-xl">{collection.title}</h3>
                      <p className="mt-1 max-w-xs text-sm text-white/80">{collection.description}</p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-colors group-hover:bg-secondary">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
