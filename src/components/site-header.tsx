"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#030617]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-8">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold text-white">
          <div className="rounded-2xl bg-white/10 p-2 text-amber-300">
            <Sparkles className="h-5 w-5" />
          </div>
          GoContent
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-white/70 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "transition hover:text-white",
                pathname === item.href && "text-white"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Button className="hidden md:inline-flex" size="sm" asChild>
          <Link href="/join-waitlist">Join Waitlist</Link>
        </Button>
        <button
          type="button"
          className="rounded-full border border-white/20 p-2 text-white md:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      <AnimateMobileMenu open={isOpen} onClose={closeMenu} pathname={pathname} />
    </header>
  );
}

function AnimateMobileMenu({
  open,
  onClose,
  pathname,
}: {
  open: boolean;
  onClose: () => void;
  pathname: string;
}) {
  if (!open) return null;
  return (
    <div className="md:hidden">
      <div className="border-t border-white/10 bg-[#030617] px-4 py-4 text-white">
        <div className="flex flex-col gap-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                "rounded-2xl border border-white/10 px-4 py-3 text-sm",
                pathname === item.href
                  ? "bg-white/10 text-white"
                  : "text-white/80"
              )}
            >
              {item.label}
            </Link>
          ))}
          <Button asChild size="lg" onClick={onClose}>
            <Link href="/join-waitlist">Join Waitlist</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
