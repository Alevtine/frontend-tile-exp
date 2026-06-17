import React from "react";

interface Props {
  size?: number;
  className?: string;
}

export function OceanWavePattern({ size = 60, className }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect width="60" height="60" fill="#e8f0f8" />
      <path d="M0 14 Q7.5 8 15 14 Q22.5 20 30 14 Q37.5 8 45 14 Q52.5 20 60 14" stroke="#2d5f9a" strokeWidth="2.5" fill="none"/>
      <path d="M0 22 Q7.5 16 15 22 Q22.5 28 30 22 Q37.5 16 45 22 Q52.5 28 60 22" stroke="#3a7ab5" strokeWidth="2.5" fill="none"/>
      <path d="M0 30 Q7.5 24 15 30 Q22.5 36 30 30 Q37.5 24 45 30 Q52.5 36 60 30" stroke="#4a8ac5" strokeWidth="2.5" fill="none"/>
      <path d="M0 38 Q7.5 32 15 38 Q22.5 44 30 38 Q37.5 32 45 38 Q52.5 44 60 38" stroke="#2d5f9a" strokeWidth="2.5" fill="none"/>
      <path d="M0 46 Q7.5 40 15 46 Q22.5 52 30 46 Q37.5 40 45 46 Q52.5 52 60 46" stroke="#3a7ab5" strokeWidth="2.5" fill="none"/>
      <rect width="60" height="60" fill="none" stroke="#2d3e6c" strokeWidth="1.5"/>
    </svg>
  );
}
