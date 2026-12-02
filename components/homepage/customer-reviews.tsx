"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/data/testimonials";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StarRating } from "@/components/ui/star-rating";

function ReviewCard({
  t,
  className,
}: {
  t: (typeof testimonials)[number];
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      className={`rounded-xl border border-border bg-card p-5 shadow-sm ${className ?? ""}`}
    >
      <StarRating rating={t.rating} showCount={false} size="sm" />
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">&ldquo;{t.text}&rdquo;</p>
      <p className="mt-4 text-sm font-semibold">{t.name}</p>
      {t.product && <p className="text-xs font-medium text-secondary">{t.product}</p>}
      <p className="text-xs text-muted-foreground">{t.location}</p>
    </motion.div>
  );
}

export function CustomerReviews() {
  const [featured, a, b, c, d] = testimonials;
  if (!featured) return null;

  return (
    <section className="py-12 md:py-16">
      <Container>
        <SectionHeading
          title="WHAT SHOPPERS ARE SAYING"
          centered
          subtitle="What customers say about the products they use every day."
        />

        <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-[1fr_1.35fr_1fr] md:items-center md:gap-5">
          <div className="flex flex-col gap-4">
            {a && <ReviewCard t={a} />}
            {b && <ReviewCard t={b} className="md:translate-x-2" />}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="order-first rounded-2xl border-2 border-primary/10 bg-primary p-7 text-white shadow-xl md:order-none md:p-9"
          >
            <StarRating rating={featured.rating} showCount={false} size="md" />
            <p className="mt-5 text-lg leading-relaxed text-white/95 md:text-xl">
              &ldquo;{featured.text}&rdquo;
            </p>
            <div className="mt-6">
              <p className="text-base font-bold">{featured.name}</p>
              {featured.product && <p className="mt-1 text-sm font-medium text-accent">{featured.product}</p>}
              <p className="text-sm text-white/70">{featured.location}</p>
            </div>
          </motion.div>

          <div className="flex flex-col gap-4">
            {c && <ReviewCard t={c} className="md:-translate-x-2" />}
            {d && <ReviewCard t={d} />}
          </div>
        </div>
      </Container>
    </section>
  );
}
