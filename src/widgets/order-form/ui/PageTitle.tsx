import React from "react";
import { HomeModernIcon, FireIcon } from "@heroicons/react/24/outline";

export function PageTitle() {
  return (
    <div className="text-center py-4 border-b-2 border-brown mb-2 relative">
      {/* Decorative tile icons */}
      <div className="flex items-center justify-center gap-2 mb-1" aria-hidden="true">
        <HomeModernIcon className="w-8 h-8 text-brown flex-shrink-0" />
        <h1 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-widest text-brown">
          Ceramic Tile Order Form
        </h1>
        <FireIcon className="w-8 h-8 text-terracotta flex-shrink-0" />
      </div>
      <div className="flex items-center justify-center gap-2" aria-hidden="true">
        <TileIcon color="#4a7ab5" />
        <TileIcon color="#5a7a42" />
        <TileIcon color="#c4622d" />
        <p className="font-display text-sm uppercase tracking-widest text-brown/70 px-2">
          The Artisan Kiln
        </p>
        <TileIcon color="#d4a017" />
        <TileIcon color="#c4622d" />
        <TileIcon color="#4a7ab5" />
      </div>
    </div>
  );
}

function TileIcon({ color }: { color: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="16" height="16" rx="2" fill={color} opacity="0.8" stroke="#4a2f1a" strokeWidth="1"/>
      <line x1="9" y1="1" x2="9" y2="17" stroke="#4a2f1a" strokeWidth="0.7" opacity="0.4"/>
      <line x1="1" y1="9" x2="17" y2="9" stroke="#4a2f1a" strokeWidth="0.7" opacity="0.4"/>
    </svg>
  );
}
