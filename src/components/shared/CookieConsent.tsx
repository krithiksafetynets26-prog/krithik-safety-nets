"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ShieldCheck, X } from "lucide-react";
import { siteConfig } from "@/lib/data/site";

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("krithik_cookie_consent");
    if (!consent) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("krithik_cookie_consent", "accepted");
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem("krithik_cookie_consent", "declined");
    setIsVisible(false);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div
      className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] md:bottom-4 left-4 right-4 md:left-6 md:right-auto md:max-w-md z-50 bg-[#161B22] text-[#E5E7EB] p-5 rounded-2xl shadow-2xl border border-[#2D333B]"
      role="region"
      aria-label="Cookie consent banner"
    >
      <div className="flex items-start gap-3">
        <div className="p-2 bg-[#8BC34A]/20 text-[#8BC34A] rounded-xl shrink-0 mt-0.5">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div className="flex-1 text-xs leading-relaxed">
          <h4 className="font-bold text-[#FFFFFF] text-sm mb-1">Privacy Notice</h4>
          <p className="text-[#E5E7EB]">
            {siteConfig.name} uses essential browser storage to support site preferences in line with our{" "}
            <Link href="/privacy-policy" className="text-[#8BC34A] underline hover:text-[#FFFFFF]">
              Privacy Policy
            </Link>.
          </p>
          <div className="flex items-center gap-2.5 mt-3.5">
            <button
              onClick={handleAccept}
              className="px-4 py-2 bg-[#8BC34A] hover:bg-[#7CB342] text-[#161B22] font-extrabold text-xs rounded-lg transition-colors cursor-pointer"
            >
              Accept
            </button>
            <button
              onClick={handleDecline}
              className="px-3.5 py-2 bg-[#1F2933] hover:bg-[#2D333B] text-[#E5E7EB] hover:text-[#FFFFFF] font-semibold text-xs rounded-lg transition-colors cursor-pointer"
            >
              Decline
            </button>
          </div>
        </div>
        <button
          onClick={handleDecline}
          aria-label="Close cookie banner"
          className="text-[#E5E7EB] hover:text-[#FFFFFF] p-1 rounded-lg transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
