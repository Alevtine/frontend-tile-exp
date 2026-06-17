import React from "react";

interface Props {
  size?: number;
  className?: string;
}

export function TerracottaDotPattern({ size = 60, className }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect width="60" height="60" fill="#f5e8dc" />
      {/* 4x4 grid of terracotta dots */}
      <circle cx="12" cy="12" r="5.5" fill="#c4622d" />
      <circle cx="28" cy="12" r="5.5" fill="#c4622d" />
      <circle cx="44" cy="12" r="5.5" fill="#c4622d" />
      <circle cx="12" cy="28" r="5.5" fill="#c4622d" />
      <circle cx="28" cy="28" r="5.5" fill="#c4622d" />
      <circle cx="44" cy="28" r="5.5" fill="#c4622d" />
      <circle cx="12" cy="44" r="5.5" fill="#c4622d" />
      <circle cx="28" cy="44" r="5.5" fill="#c4622d" />
      <circle cx="44" cy="44" r="5.5" fill="#c4622d" />
      {/* Accent small dots */}
      <circle cx="20" cy="20" r="2" fill="#e07a44" opacity="0.6"/>
      <circle cx="36" cy="20" r="2" fill="#e07a44" opacity="0.6"/>
      <circle cx="20" cy="36" r="2" fill="#e07a44" opacity="0.6"/>
      <circle cx="36" cy="36" r="2" fill="#e07a44" opacity="0.6"/>
      <rect width="60" height="60" fill="none" stroke="#2d3e6c" strokeWidth="1.5"/>
    </svg>
  );
}
