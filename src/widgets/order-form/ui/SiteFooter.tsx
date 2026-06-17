import React from "react";

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-brown bg-cream mt-6">
      <div className="max-w-[1200px] mx-auto px-3 py-4 text-center">
        <nav aria-label="Footer navigation" className="flex items-center justify-center gap-4 mb-2 flex-wrap">
          {["Terms of Service", "Privacy Policy", "Shipping Info", "Contact Us"].map((link) => (
            <a
              key={link}
              href="#"
              className="font-display text-xs uppercase tracking-wide text-brown/60 hover:text-brown transition-colors"
            >
              {link}
            </a>
          ))}
        </nav>
        <p className="font-body text-xs text-brown/40">
          © 2026 The Artisan Kiln. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
