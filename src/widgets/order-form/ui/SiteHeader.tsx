import React from "react";
import { ShoppingCartIcon, UserIcon } from "@heroicons/react/24/outline";

const NAV_LINKS = ["Home", "Shop", "Collections", "About Us", "FAQ", "Gallery", "Blog"];

export function SiteHeader() {
  return (
    <header className="bg-cream border-b-2 border-brown">
      <div className="max-w-[1200px] mx-auto px-3 py-2 flex items-center justify-between">
        {/* Desktop nav */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href="#"
              className="font-display text-xs uppercase tracking-wide text-brown hover:text-navy transition-colors"
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Mobile nav (truncated) */}
        <nav aria-label="Main navigation" className="flex md:hidden items-center gap-3">
          {["Shop", "Collections", "About Us"].map((link) => (
            <a
              key={link}
              href="#"
              className="font-display text-xs uppercase tracking-wide text-brown hover:text-navy transition-colors"
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <a href="#" className="relative" aria-label="Cart">
            <ShoppingCartIcon className="w-6 h-6 text-brown" />
            <span className="absolute -top-1 -right-1 bg-terracotta text-cream text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-display font-bold leading-none">
              2
            </span>
          </a>
          <a
            href="#"
            className="hidden sm:flex items-center gap-1.5 font-display text-xs uppercase border-drawn px-2 py-1 text-brown hover:bg-cream-dark transition-colors"
          >
            <UserIcon className="w-4 h-4" /> A. Smith
          </a>
          <a
            href="#"
            className="sm:hidden font-display text-xs uppercase border-drawn px-2 py-1 text-brown"
          >
            Log In
          </a>
        </div>
      </div>
    </header>
  );
}
