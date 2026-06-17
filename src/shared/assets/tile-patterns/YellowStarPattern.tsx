import React from "react";

interface Props {
  size?: number;
  className?: string;
}

export function YellowStarPattern({ size = 60, className }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect width="60" height="60" fill="#f5f0d8" />
      {/* Center large star */}
      <polygon
        points="30,8 34,22 48,22 37,31 41,45 30,36 19,45 23,31 12,22 26,22"
        fill="#d4a017"
        stroke="#b8880f"
        strokeWidth="1"
      />
      {/* Corner small stars */}
      <polygon
        points="10,10 11.5,15 17,15 12.5,18 14,23 10,20 6,23 7.5,18 3,15 8.5,15"
        fill="#f0b830"
        stroke="#d4a017"
        strokeWidth="0.8"
      />
      <polygon
        points="50,10 51.5,15 57,15 52.5,18 54,23 50,20 46,23 47.5,18 43,15 48.5,15"
        fill="#f0b830"
        stroke="#d4a017"
        strokeWidth="0.8"
      />
      <polygon
        points="10,50 11.5,45 17,45 12.5,42 14,37 10,40 6,37 7.5,42 3,45 8.5,45"
        fill="#f0b830"
        stroke="#d4a017"
        strokeWidth="0.8"
      />
      <polygon
        points="50,50 51.5,45 57,45 52.5,42 54,37 50,40 46,37 47.5,42 43,45 48.5,45"
        fill="#f0b830"
        stroke="#d4a017"
        strokeWidth="0.8"
      />
      <rect width="60" height="60" fill="none" stroke="#2d3e6c" strokeWidth="1.5"/>
    </svg>
  );
}
