"use client";

import { useEffect, useState } from "react";
import { Phone, MessageSquare } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/lib/data/site";
import { trackPhoneClick, trackWhatsAppClick } from "@/utils/analytics";

function isFormField(el: Element | null): boolean {
  if (!el) return false;
  const tag = el.tagName.toUpperCase();
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
}

export default function MobileStickyBar() {
  const [inputFocused, setInputFocused] = useState(false);

  useEffect(() => {
    const handleFocusIn = (e: FocusEvent) => {
      if (isFormField(e.target as Element | null)) {
        setInputFocused(true);
      }
    };

    const handleFocusOut = () => {
      requestAnimationFrame(() => {
        setInputFocused(isFormField(document.activeElement));
      });
    };

    document.addEventListener("focusin", handleFocusIn, true);
    document.addEventListener("focusout", handleFocusOut, true);
    window.addEventListener("focus", handleFocusIn, true);
    return () => {
      document.removeEventListener("focusin", handleFocusIn, true);
      document.removeEventListener("focusout", handleFocusOut, true);
      window.removeEventListener("focus", handleFocusIn, true);
    };
  }, []);

  if (inputFocused) {
    return null;
  }

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-[#161B22] border-t border-[#2D333B] shadow-2xl pb-[env(safe-area-inset-bottom)]"
      role="region"
      aria-label="Quick contact bar"
    >
      <div className="grid grid-cols-2 h-12">
        <a
          href={siteConfig.telHref}
          onClick={() => trackPhoneClick("mobile_sticky_bar")}
          aria-label={`Call ${siteConfig.phoneDisplay}`}
          className="h-12 flex items-center justify-center gap-2 bg-[#8BC34A] active:bg-[#7CB342] text-[#161B22] font-extrabold text-xs tracking-wide"
        >
          <Phone className="w-4 h-4 shrink-0" />
          <span>Call {siteConfig.phoneDisplay}</span>
        </a>
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick("mobile_sticky_bar")}
          aria-label={`WhatsApp ${siteConfig.name}`}
          className="h-12 flex items-center justify-center gap-2 bg-[#25D366] active:bg-[#20bd5a] text-[#161B22] font-extrabold text-xs tracking-wide border-l border-[#161B22]/20"
        >
          <MessageSquare className="w-4 h-4 shrink-0" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
