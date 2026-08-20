"use client";

import { useState } from "react";
import { newsletter } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className="py-12 md:py-16">
      <Container>
        <div className="relative overflow-hidden rounded-2xl bg-primary px-6 py-12 text-center md:px-16 md:py-16">
          <div className="pointer-events-none absolute -right-8 top-0 h-32 w-32 rounded-full border-[8px] border-secondary/40" />
          <div className="pointer-events-none absolute -left-6 bottom-4 h-3 w-28 rounded-full bg-accent" />
          <div className="relative">
            <h2 className="text-2xl font-extrabold tracking-tight text-white md:text-4xl">
              {newsletter.title}
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-white/80">{newsletter.description}</p>
            {submitted ? (
              <p className="mt-8 text-sm font-semibold text-accent">Thank you for subscribing!</p>
            ) : (
              <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
                <Input
                  type="email"
                  placeholder={newsletter.placeholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 border-white/20 bg-white/10 text-white placeholder:text-white/55"
                />
                <Button type="submit" size="lg" className="shrink-0">
                  {newsletter.buttonText}
                </Button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
