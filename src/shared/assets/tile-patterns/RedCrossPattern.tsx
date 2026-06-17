import React from "react";

interface Props {
  size?: number;
  className?: string;
}

export function RedCrossPattern({ size = 60, className }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect width="60" height="60" fill="#f5e8e8" />
      {/* Large cross */}
      <rect x="22" y="5" width="16" height="50" rx="3" fill="#c43a2a" opacity="0.85"/>
      <rect x="5" y="22" width="50" height="16" rx="3" fill="#c43a2a" opacity="0.85"/>
      {/* Center */}
      <rect x="22" y="22" width="16" height="16" rx="2" fill="#9a2a1a"/>
      {/* Corner decorations */}
      <circle cx="11" cy="11" r="4" fill="#e05a4a" opacity="0.7"/>
      <circle cx="49" cy="11" r="4" fill="#e05a4a" opacity="0.7"/>
      <circle cx="11" cy="49" r="4" fill="#e05a4a" opacity="0.7"/>
      <circle cx="49" cy="49" r="4" fill="#e05a4a" opacity="0.7"/>
      <rect width="60" height="60" fill="none" stroke="#2d3e6c" strokeWidth="1.5"/>
    </svg>
  );
}
