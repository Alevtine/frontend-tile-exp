import React from "react";

interface Props {
  size?: number;
  className?: string;
}

export function FloralBurstPattern({ size = 60, className }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect width="60" height="60" fill="#fdf0e8" />
      {/* Petals */}
      <ellipse cx="30" cy="18" rx="5" ry="10" fill="#e07a44" opacity="0.8"/>
      <ellipse cx="30" cy="42" rx="5" ry="10" fill="#e07a44" opacity="0.8"/>
      <ellipse cx="18" cy="30" rx="10" ry="5" fill="#e07a44" opacity="0.8"/>
      <ellipse cx="42" cy="30" rx="10" ry="5" fill="#e07a44" opacity="0.8"/>
      <ellipse cx="20" cy="20" rx="5" ry="10" fill="#c4622d" opacity="0.7" transform="rotate(45 20 20)"/>
      <ellipse cx="40" cy="20" rx="5" ry="10" fill="#c4622d" opacity="0.7" transform="rotate(-45 40 20)"/>
      <ellipse cx="20" cy="40" rx="5" ry="10" fill="#c4622d" opacity="0.7" transform="rotate(-45 20 40)"/>
      <ellipse cx="40" cy="40" rx="5" ry="10" fill="#c4622d" opacity="0.7" transform="rotate(45 40 40)"/>
      {/* Center */}
      <circle cx="30" cy="30" r="8" fill="#d4a017"/>
      <circle cx="30" cy="30" r="5" fill="#f0b830"/>
      <circle cx="30" cy="30" r="2" fill="#4a2f1a"/>
      <rect width="60" height="60" fill="none" stroke="#2d3e6c" strokeWidth="1.5"/>
    </svg>
  );
}
