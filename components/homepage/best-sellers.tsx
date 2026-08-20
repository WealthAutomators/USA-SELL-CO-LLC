"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Check } from "lucide-react";
import { useState } from "react";
import { homepageBestsellerSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { formatPrice, calculateDiscount } from "@/lib/format";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { StarRating } from "@/components/ui/star-rating";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product/product-card";
import { cn } from "@/lib/utils";

export function BestSellers() {
  const bestsellers = getProductsBySlugs(homepageBestsellerSlugs);
  const [featured, ...rest] = bestsellers;
  const sideProducts = rest.slice(0, 4);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [added, setAdded] = useState(false);

  if (!featured) return null;

  const hasDiscount = featured.salePrice && featured.salePrice < featured.price;
  const discountPercent = hasDiscount ? calculateDiscount(featured.price, featured.salePrice!) : 0;
  const inWishlist = isInWishlist(featured.id);

  const handleAdd = () => {
    addToCart(featured);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <section className="py-12 md:py-16">
      <Container>
        <SectionHeading
          title="CUSTOMER FAVORITES"
          subtitle="The products shoppers keep coming back for."
          viewMoreLink="/best-sellers"
        />

        <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-8">
          <div className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
            <div className="grid h-full md:grid-cols-2">
              <Link href={`/product/${featured.slug}`} className="relative aspect-[4/5] md:aspect-auto md:min-h-[420px]">
                <Image
                  src={featured.images[0]}
                  alt={featured.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
                {hasDiscount && (
                  <Badge variant="sale" className="absolute left-4 top-4">
                    -{discountPercent}%
                  </Badge>
                )}
              </Link>
              <div className="flex flex-col justify-center p-6 md:p-8">
                <p className="text-xs font-bold uppercase tracking-wider text-secondary">Featured Favorite</p>
                <Link href={`/product/${featured.slug}`}>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight text-foreground hover:text-primary md:text-3xl">
                    {featured.name}
                  </h3>
                </Link>
                <p className="mt-2 text-sm text-muted-foreground">{featured.category}</p>
                <div className="mt-3">
                  <StarRating rating={featured.rating} reviews={featured.reviews} />
                </div>
                <div className="mt-4 flex items-center gap-2">
                  {hasDiscount ? (
                    <>
                      <span className="text-xl font-bold text-secondary">{formatPrice(featured.salePrice!)}</span>
                      <span className="text-sm text-muted-foreground line-through">{formatPrice(featured.price)}</span>
                    </>
                  ) : (
                    <span className="text-xl font-bold text-foreground">{formatPrice(featured.price)}</span>
                  )}
                </div>
                <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                  {featured.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <Button onClick={handleAdd}>
                    {added ? (
                      <>
                        <Check className="h-4 w-4" />
                        Added!
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-4 w-4" />
                        Add to Cart
                      </>
                    )}
                  </Button>
                  <Button
                    variant="secondary"
                    size="icon"
                    onClick={() => toggleWishlist(featured.id)}
                    aria-label="Wishlist"
                  >
                    <Heart className={cn("h-4 w-4", inWishlist && "fill-secondary text-secondary")} />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {sideProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
