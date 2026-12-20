"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { captureAttributionParams } from "@/utils/analytics";

export default function AttributionTracker() {
  const pathname = usePathname();

  useEffect(() => {
    captureAttributionParams();
  }, [pathname]);

  return null;
}
