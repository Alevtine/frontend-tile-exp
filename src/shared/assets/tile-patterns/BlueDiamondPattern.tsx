import React from "react";

interface Props {
  size?: number;
  className?: string;
}

export function BlueDiamondPattern({ size = 60, className }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect width="60" height="60" fill="#dce8f5" />
      <polygon points="30,5 55,30 30,55 5,30" fill="none" stroke="#2d5f9a" strokeWidth="2"/>
      <polygon points="30,14 46,30 30,46 14,30" fill="#4a7ab5" opacity="0.4"/>
      <polygon points="30,20 40,30 30,40 20,30" fill="#2d5f9a" opacity="0.6"/>
      <circle cx="30" cy="30" r="5" fill="#2d5f9a"/>
      <circle cx="30" cy="6" r="2.5" fill="#4a7ab5"/>
      <circle cx="54" cy="30" r="2.5" fill="#4a7ab5"/>
      <circle cx="30" cy="54" r="2.5" fill="#4a7ab5"/>
      <circle cx="6" cy="30" r="2.5" fill="#4a7ab5"/>
      <rect width="60" height="60" fill="none" stroke="#2d3e6c" strokeWidth="1.5"/>
    </svg>
  );
}
