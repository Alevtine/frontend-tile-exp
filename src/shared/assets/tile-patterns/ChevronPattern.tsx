import React from "react";

interface Props {
  size?: number;
  className?: string;
}

export function ChevronPattern({ size = 60, className }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect width="60" height="60" fill="#f0ece0" />
      <polyline points="0,52 15,38 30,52 45,38 60,52" fill="none" stroke="#5a7a42" strokeWidth="3.5" strokeLinejoin="round"/>
      <polyline points="0,40 15,26 30,40 45,26 60,40" fill="none" stroke="#4a6a32" strokeWidth="3.5" strokeLinejoin="round"/>
      <polyline points="0,28 15,14 30,28 45,14 60,28" fill="none" stroke="#5a7a42" strokeWidth="3.5" strokeLinejoin="round"/>
      <polyline points="0,16 15,2 30,16 45,2 60,16" fill="none" stroke="#4a6a32" strokeWidth="3.5" strokeLinejoin="round"/>
      <rect width="60" height="60" fill="none" stroke="#2d3e6c" strokeWidth="1.5"/>
    </svg>
  );
}
