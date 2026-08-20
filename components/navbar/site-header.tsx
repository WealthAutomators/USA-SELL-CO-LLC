"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { company } from "@/data/company";
import { categoryRailLinks, mainNavLinks, navigationLinks } from "@/data/navigation";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { SearchBar } from "@/components/navbar/search-bar";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const { itemCount } = useCart();
  const { wishlist } = useWishlist();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 6);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={cn("sticky top-0 z-50", scrolled && "shadow-md")}>
      {/* Top utility strip */}
      <div className="bg-primary text-white">
        <Container className="flex h-8 items-center justify-between text-[11px] font-medium tracking-wide sm:text-xs">
          <p className="truncate">Free shipping on orders over $75</p>
          <div className="hidden items-center gap-4 sm:flex">
            <Link href="/contact" className="transition-opacity hover:opacity-80">
              Support
            </Link>
            <Link href="/track-order" className="transition-opacity hover:opacity-80">
              Orders
            </Link>
            <Link href="/profile" className="transition-opacity hover:opacity-80">
              Account
            </Link>
          </div>
        </Container>
      </div>

      {/* Main navigation */}
      <div className="border-b border-border bg-white">
        <Container>
          {/* Desktop / tablet main row */}
          <div className="hidden items-center gap-4 py-3 md:flex lg:gap-6 lg:py-3.5">
            <Link href="/" className="flex shrink-0 items-center">
              <Image
                src="/logo/logo.svg"
                alt={company.name}
                width={200}
                height={40}
                priority
                className="h-9 w-auto lg:h-10"
              />
            </Link>

            <nav className="hidden flex-1 justify-center lg:flex">
              <ul className="flex items-center gap-0.5">
                {mainNavLinks.map((link) => (
                  <li
                    key={link.href + link.label}
                    className="relative"
                    onMouseEnter={() => link.children && setActiveDropdown(link.label)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <Link
                      href={link.href}
                      className="rounded-md px-3 py-2 text-sm font-semibold text-foreground/90 transition-colors hover:bg-primary/5 hover:text-primary"
                    >
                      {link.label}
                    </Link>
                    {link.children && activeDropdown === link.label && (
                      <div className="absolute left-0 top-full z-50 mt-1 grid min-w-[280px] grid-cols-2 gap-x-1 rounded-lg border border-border bg-white py-2 shadow-lg">
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="block px-3 py-2 text-sm text-foreground hover:bg-muted hover:text-primary"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            <div className="ml-auto flex min-w-0 flex-1 items-center justify-end gap-1 lg:max-w-md lg:flex-none">
              <div className="hidden min-w-0 flex-1 md:block lg:w-64 xl:w-80">
                <SearchBar compact />
              </div>
              <Button variant="ghost" size="icon" asChild className="relative h-9 w-9">
                <Link href="/wishlist" aria-label="Wishlist">
                  <Heart className="h-[18px] w-[18px]" />
                  {wishlist.length > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-secondary text-[10px] font-bold text-white">
                      {wishlist.length}
                    </span>
                  )}
                </Link>
              </Button>
              <Button variant="ghost" size="icon" asChild className="relative h-9 w-9">
                <Link href="/cart" aria-label="Cart">
                  <ShoppingBag className="h-[18px] w-[18px]" />
                  {itemCount > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-secondary text-[10px] font-bold text-white">
                      {itemCount}
                    </span>
                  )}
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 lg:hidden"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Menu"
              >
                {mobileOpen ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
              </Button>
            </div>
          </div>

          {/* Mobile main row */}
          <div className="flex items-center gap-2 py-2.5 md:hidden">
            <Link href="/" className="flex shrink-0 items-center">
              <Image
                src="/logo/logo.svg"
                alt={company.name}
                width={160}
                height={32}
                priority
                className="h-8 w-auto"
              />
            </Link>
            <div className="ml-auto flex items-center gap-0.5">
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9"
                onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
                aria-label="Search"
              >
                <Search className="h-[18px] w-[18px]" />
              </Button>
              <Button variant="ghost" size="icon" asChild className="relative h-9 w-9">
                <Link href="/cart" aria-label="Cart">
                  <ShoppingBag className="h-[18px] w-[18px]" />
                  {itemCount > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-secondary text-[10px] font-bold text-white">
                      {itemCount}
                    </span>
                  )}
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Menu"
              >
                {mobileOpen ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
              </Button>
            </div>
          </div>

          {mobileSearchOpen && (
            <div className="border-t border-border py-2 md:hidden">
              <SearchBar compact />
            </div>
          )}
        </Container>

        {/* Category rail */}
        <div className="border-t border-border bg-white">
          <Container>
            <div className="scrollbar-hide -mx-1 flex gap-1 overflow-x-auto py-2">
              {categoryRailLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:bg-primary/5 hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </Container>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-b border-border bg-white lg:hidden">
          <Container className="py-3">
            <ul className="space-y-0.5">
              {navigationLinks.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="block rounded-lg px-3 py-2.5 text-sm font-semibold hover:bg-muted"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                  {link.children && (
                    <ul className="ml-3 mt-0.5 space-y-0.5 border-l border-border pl-3">
                      {link.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className="block rounded-lg px-3 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-primary"
                            onClick={() => setMobileOpen(false)}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
              <li>
                <Link
                  href="/profile"
                  className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold hover:bg-muted"
                  onClick={() => setMobileOpen(false)}
                >
                  <User className="h-4 w-4" />
                  Account
                </Link>
              </li>
              <li>
                <Link
                  href="/wishlist"
                  className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold hover:bg-muted"
                  onClick={() => setMobileOpen(false)}
                >
                  <Heart className="h-4 w-4" />
                  Wishlist
                </Link>
              </li>
            </ul>
          </Container>
        </div>
      )}
    </div>
  );
}
