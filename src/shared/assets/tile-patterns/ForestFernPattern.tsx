import React from "react";

interface Props {
  size?: number;
  className?: string;
}

export function ForestFernPattern({ size = 60, className }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect width="60" height="60" fill="#e8f2e4" />
      {/* Central stem */}
      <line x1="30" y1="55" x2="30" y2="5" stroke="#3a6e2a" strokeWidth="2"/>
      {/* Left fronds */}
      <path d="M30 45 Q18 38 12 30" stroke="#4a8a3a" strokeWidth="1.8" fill="none"/>
      <path d="M30 38 Q20 30 16 22" stroke="#5a9a4a" strokeWidth="1.5" fill="none"/>
      <path d="M30 30 Q22 22 20 14" stroke="#4a8a3a" strokeWidth="1.5" fill="none"/>
      <path d="M30 22 Q24 16 24 8" stroke="#3a6e2a" strokeWidth="1.2" fill="none"/>
      {/* Right fronds */}
      <path d="M30 45 Q42 38 48 30" stroke="#4a8a3a" strokeWidth="1.8" fill="none"/>
      <path d="M30 38 Q40 30 44 22" stroke="#5a9a4a" strokeWidth="1.5" fill="none"/>
      <path d="M30 30 Q38 22 40 14" stroke="#4a8a3a" strokeWidth="1.5" fill="none"/>
      <path d="M30 22 Q36 16 36 8" stroke="#3a6e2a" strokeWidth="1.2" fill="none"/>
      {/* Small leaf details */}
      <ellipse cx="18" cy="31" rx="4" ry="2.5" fill="#5aaa4a" transform="rotate(-30 18 31)"/>
      <ellipse cx="22" cy="22" rx="3.5" ry="2" fill="#4a9a3a" transform="rotate(-20 22 22)"/>
      <ellipse cx="42" cy="31" rx="4" ry="2.5" fill="#5aaa4a" transform="rotate(30 42 31)"/>
      <ellipse cx="38" cy="22" rx="3.5" ry="2" fill="#4a9a3a" transform="rotate(20 38 22)"/>
      <rect width="60" height="60" fill="none" stroke="#2d3e6c" strokeWidth="1.5"/>
    </svg>
  );
}
