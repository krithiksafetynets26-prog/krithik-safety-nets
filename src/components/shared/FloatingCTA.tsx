"use client";

import { Phone, ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { siteConfig, getWhatsAppUrl } from "@/lib/data/site";
import { trackPhoneClick, trackWhatsAppClick } from "@/utils/analytics";

function isFormField(el: Element | null): boolean {
  if (!el) return false;
  const tag = el.tagName.toUpperCase();
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
}

export default function FloatingCTA() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [inputFocused, setInputFocused] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 200);
    };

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

    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("focusin", handleFocusIn, true);
    document.addEventListener("focusout", handleFocusOut, true);
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("focusin", handleFocusIn, true);
      document.removeEventListener("focusout", handleFocusOut, true);
    };
  }, []);

  return (
    <div
      className={`${
        inputFocused ? "hidden md:flex" : "flex"
      } fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-4 md:bottom-8 md:right-8 z-40 flex-col gap-3 items-end`}
    >
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          className="flex items-center justify-center w-11 h-11 md:w-12 md:h-12 bg-[#161B22] text-[#FFFFFF] rounded-full shadow-xl hover:bg-[#8BC34A] hover:text-[#161B22] border border-[#2D333B] transition-all duration-200 active:scale-95 relative group cursor-pointer focus:outline-hidden"
        >
          <ArrowUp className="w-5 h-5" />
          <span className="hidden md:block absolute right-14 bg-[#161B22] text-[#FFFFFF] text-xs font-semibold px-3 py-1.5 rounded-md shadow-md opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
            Scroll to Top
          </span>
        </button>
      )}

      <a
        href={siteConfig.telHref}
        onClick={() => trackPhoneClick("floating_cta")}
        aria-label={`Call ${siteConfig.name}`}
        className="flex items-center justify-center w-12 h-12 md:w-13 md:h-13 bg-[#8BC34A] hover:bg-[#7CB342] text-[#161B22] rounded-full shadow-xl ring-2 ring-[#161B22]/15 transition-all duration-200 active:scale-95 relative group cursor-pointer"
      >
        <Phone className="w-5 h-5 md:w-6 md:h-6 text-[#161B22]" />
        <span className="hidden md:block absolute right-16 bg-[#161B22] text-[#FFFFFF] text-xs font-semibold px-3 py-1.5 rounded-md shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
          Call {siteConfig.phoneDisplay}
        </span>
      </a>

      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick("floating_cta")}
        aria-label={`Chat on WhatsApp with ${siteConfig.name}`}
        className="flex items-center justify-center w-12 h-12 md:w-13 md:h-13 bg-[#25D366] text-[#161B22] rounded-full shadow-2xl ring-2 ring-[#161B22]/15 hover:bg-[#20bd5a] transition-all duration-200 active:scale-95 relative group cursor-pointer"
      >
        <svg className="w-5 h-5 md:w-6 md:h-6 fill-current text-[#161B22]" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.005 5.277 5.282 0 11.782 0c3.148.001 6.107 1.227 8.331 3.454 2.224 2.227 3.447 5.189 3.445 8.34-.005 6.505-5.282 11.783-11.784 11.783-2.001-.001-3.973-.513-5.733-1.488L0 24zm6.49-4.22c1.674.993 3.328 1.52 5.232 1.522 5.344 0 9.69-4.346 9.693-9.693.002-2.593-1.002-5.029-2.827-6.856-1.825-1.826-4.26-2.83-6.853-2.83-5.348 0-9.695 4.345-9.698 9.692-.001 1.954.513 3.619 1.547 5.247l-.99 3.614 3.738-.98l.161.096zm12.39-7.142c-.27-.135-1.597-.788-1.848-.88-.25-.091-.433-.135-.615.135-.183.27-.707.88-.867 1.064-.16.183-.32.206-.59.072-1.353-.679-2.355-1.196-3.149-2.55-.213-.364.213-.338.61-.1.356.208.4.27.6.4.2.13.1.25.05.35-.05.1-.515 1.24-.635 1.53-.12.285-.24.3-.51.185-.27-.135-1.144-.421-2.18-1.346-.806-.717-1.35-1.605-1.508-1.876-.158-.27-.017-.417.118-.551.121-.12.27-.315.405-.473.134-.158.18-.27.27-.45.09-.18.045-.337-.023-.472-.067-.135-.615-1.485-.84-2.03-.22-.53-.443-.457-.615-.466-.16-.008-.344-.01-.527-.01-.183 0-.482.068-.733.338-.25.27-.954.934-.954 2.279s.977 2.639 1.114 2.82c.137.18 1.921 2.934 4.654 4.114.65.28 1.157.447 1.554.573.653.208 1.248.179 1.718.109.523-.078 1.598-.654 1.825-1.254.227-.6.227-1.114.159-1.224-.069-.11-.25-.18-.52-.315z" />
        </svg>
        <span className="hidden md:block absolute right-16 bg-[#161B22] text-[#FFFFFF] text-xs font-semibold px-3 py-1.5 rounded-md shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
          WhatsApp Quote
        </span>
      </a>
    </div>
  );
}
