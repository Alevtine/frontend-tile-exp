"use client";

import React from "react";
import { useIsDesktop } from "@/shared/lib";
import { DesignToolWidget } from "@/widgets/design-tool";

export function DesktopDesignArea() {
  const isDesktop = useIsDesktop();

  if (!isDesktop) return null;

  return (
    <div className="flex-1 min-w-0">
      <DesignToolWidget />
    </div>
  );
}
