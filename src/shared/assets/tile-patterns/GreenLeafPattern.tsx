import React from "react";

interface Props {
  size?: number;
  className?: string;
}

export function GreenLeafPattern({ size = 60, className }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect width="60" height="60" fill="#e4f0e0" />
      <path d="M30 50 Q10 40 10 20 Q20 5 30 10 Q40 5 50 20 Q50 40 30 50Z" fill="#5a7a42" opacity="0.8"/>
      <line x1="30" y1="50" x2="30" y2="12" stroke="#3a5a2a" strokeWidth="1.5"/>
      <line x1="30" y1="38" x2="18" y2="28" stroke="#3a5a2a" strokeWidth="1"/>
      <line x1="30" y1="30" x2="42" y2="22" stroke="#3a5a2a" strokeWidth="1"/>
      <line x1="30" y1="30" x2="18" y2="20" stroke="#3a5a2a" strokeWidth="1"/>
      <line x1="30" y1="38" x2="42" y2="30" stroke="#3a5a2a" strokeWidth="1"/>
      <rect width="60" height="60" fill="none" stroke="#2d3e6c" strokeWidth="1.5"/>
    </svg>
  );
}
