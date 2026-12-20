import Link from "next/link";
import { ShieldAlert, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center p-6 text-center select-none">
      <div className="max-w-md bg-[#FFFFFF] rounded-3xl p-8 sm:p-12 border border-[#E5E7EB] shadow-md flex flex-col items-center gap-6">
        <div className="p-4 bg-[#F1F8E9] text-[#161B22] rounded-full border border-[#8BC34A]/60">
          <ShieldAlert className="w-10 h-10" />
        </div>

        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-extrabold text-[#161B22] tracking-tight leading-none">404</h1>
          <h2 className="text-lg font-bold text-[#1F2933]">Page Not Found</h2>
        </div>

        <p className="text-[#4B5563] text-xs sm:text-sm leading-relaxed">
          The page you requested has moved or is no longer listed. Return to the main site to browse services or request a visit.
        </p>

        <Link
          href="/"
          className="w-full flex items-center justify-center gap-2 bg-[#161B22] hover:bg-[#1F2933] text-[#FFFFFF] font-bold py-3.5 rounded-xl transition-colors text-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return Home</span>
        </Link>
      </div>
    </div>
  );
}
