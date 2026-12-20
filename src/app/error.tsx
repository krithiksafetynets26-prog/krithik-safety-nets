"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Wrench, RefreshCw } from "lucide-react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global boundary captured runtime error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center p-6 text-center select-none">
      <div className="max-w-md bg-[#FFFFFF] rounded-3xl p-8 sm:p-12 border border-[#E5E7EB] shadow-md flex flex-col items-center gap-6">
        <div className="p-4 bg-[#F1F8E9] text-[#161B22] rounded-full border border-[#8BC34A]/60">
          <Wrench className="w-10 h-10" />
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="text-lg font-extrabold text-[#161B22]">Unable to Load Page</h2>
          <p className="text-[#4B5563] text-xs sm:text-sm leading-relaxed">
            A display issue interrupted this view. Click retry below or head back to the home page.
          </p>
        </div>

        <div className="flex flex-col gap-3 w-full">
          <button
            onClick={() => reset()}
            className="w-full flex items-center justify-center gap-2 bg-[#8BC34A] hover:bg-[#7CB342] text-[#161B22] font-extrabold py-3.5 rounded-xl transition-colors text-xs cursor-pointer focus:outline-hidden"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Retry</span>
          </button>

          <Link
            href="/"
            className="text-xs text-[#4B5563] hover:text-[#161B22] font-semibold transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
