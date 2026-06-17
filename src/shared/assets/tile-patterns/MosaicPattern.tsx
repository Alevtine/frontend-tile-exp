import React from "react";

interface Props {
  size?: number;
  className?: string;
}

export function MosaicPattern({ size = 60, className }: Props) {
  const colors = ["#c4622d", "#4a7ab5", "#5a7a42", "#d4a017", "#4a2f1a"];
  const tiles = [
    { x: 2, y: 2, w: 26, h: 26, c: colors[0] },
    { x: 32, y: 2, w: 12, h: 12, c: colors[1] },
    { x: 48, y: 2, w: 10, h: 12, c: colors[2] },
    { x: 32, y: 18, w: 26, h: 12, c: colors[3] },
    { x: 2, y: 32, w: 12, h: 26, c: colors[1] },
    { x: 18, y: 32, w: 12, h: 12, c: colors[4] },
    { x: 18, y: 48, w: 12, h: 10, c: colors[2] },
    { x: 34, y: 34, w: 24, h: 24, c: colors[0] },
  ];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect width="60" height="60" fill="#e8e0d4" />
      {tiles.map((t, i) => (
        <rect key={i} x={t.x} y={t.y} width={t.w} height={t.h} fill={t.c} opacity="0.85" rx="1"/>
      ))}
      <rect width="60" height="60" fill="none" stroke="#2d3e6c" strokeWidth="1.5"/>
    </svg>
  );
}
