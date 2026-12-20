"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Phone,
  Mail,
  ChevronDown,
  Shield,
  Eye,
  Layers,
  ArrowRight,
  MapPin,
} from "lucide-react";
import Logo from "../ui/Logo";
import { siteConfig, getWhatsAppUrl } from "@/lib/data/site";
import { getServicesByCategory } from "@/lib/data/services";
import { trackPhoneClick, trackWhatsAppClick } from "@/utils/analytics";

const safetyNetsServices = getServicesByCategory("safety-nets");
const invisibleGrillsServices = getServicesByCategory("invisible-grills");
const clothHangersServices = getServicesByCategory("cloth-hangers");
const sportsNetsServices = getServicesByCategory("sports-nets");

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", isMegaMenu: true },
  { label: "Vijayawada", href: "/areas/vijayawada" },
  { label: "About", href: "/about" },
  { label: "Guides", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const megaMenuRef = useRef<HTMLDivElement>(null);
  const megaMenuHoverTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (megaMenuRef.current && !megaMenuRef.current.contains(event.target as Node)) {
        setIsMegaMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMouseEnterServices = () => {
    if (megaMenuHoverTimeout.current) clearTimeout(megaMenuHoverTimeout.current);
    setIsMegaMenuOpen(true);
  };

  const handleMouseLeaveServices = () => {
    megaMenuHoverTimeout.current = setTimeout(() => {
      setIsMegaMenuOpen(false);
    }, 200);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setMobileServicesOpen(false);
  };

  return (
    <>
      {/* TOP BAR */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-[#161B22] text-[#FFFFFF] text-xs font-medium py-1.5 px-3 sm:px-4 border-b border-[#2D333B]">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a
              href={siteConfig.telHref}
              onClick={() => trackPhoneClick("navbar_topbar")}
              className="flex items-center gap-1.5 hover:text-[#8BC34A] transition-colors"
              aria-label={`Call ${siteConfig.phoneDisplay} - ${siteConfig.name}`}
            >
              <Phone className="w-3.5 h-3.5 text-[#8BC34A]" />
              <span className="font-bold text-xs sm:text-sm text-[#FFFFFF]">{siteConfig.phoneDisplay}</span>
            </a>
          </div>

          <div className="hidden lg:flex items-center gap-2 text-[11px] font-semibold text-[#E5E7EB] tracking-wide uppercase">
            <MapPin className="w-3.5 h-3.5 text-[#8BC34A]" />
            <span>{siteConfig.addressLine} &bull; On-Site Balcony &amp; Window Measurement</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("navbar_topbar_mobile")}
              className="flex sm:hidden items-center gap-1 bg-[#25D366] text-[#161B22] px-2.5 py-0.5 rounded text-[11px] font-extrabold transition-all"
            >
              <span>WhatsApp Quote</span>
            </a>

            <a
              href={siteConfig.emailHref}
              className="hidden sm:flex items-center gap-1.5 hover:text-[#8BC34A] transition-colors text-[#E5E7EB]"
              aria-label={`Email ${siteConfig.name}`}
            >
              <Mail className="w-3.5 h-3.5 text-[#8BC34A]" />
              <span className="truncate max-w-[220px] md:max-w-none">{siteConfig.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* MAIN STICKY NAVBAR */}
      <header
        className={`fixed top-[34px] left-0 right-0 z-40 transition-all duration-200 bg-[#FFFFFF] border-b border-[#E5E7EB] ${
          isScrolled ? "shadow-md py-2.5" : "py-3.5"
        }`}
        ref={megaMenuRef}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center shrink-0">
              <Logo priority />
            </div>

            <nav className="hidden xl:flex items-center gap-7" aria-label="Main Navigation">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;

                if (link.isMegaMenu) {
                  return (
                    <div
                      key={link.label}
                      className="relative py-2 group"
                      onMouseEnter={handleMouseEnterServices}
                      onMouseLeave={handleMouseLeaveServices}
                    >
                      <button
                        onClick={() => setIsMegaMenuOpen(!isMegaMenuOpen)}
                        className={`flex items-center gap-1 text-sm font-bold tracking-wide transition-colors cursor-pointer py-1 ${
                          isMegaMenuOpen || pathname?.startsWith("/services")
                            ? "text-[#161B22]"
                            : "text-[#1F2933] hover:text-[#161B22]"
                        }`}
                        aria-expanded={isMegaMenuOpen}
                      >
                        <span>{link.label}</span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isMegaMenuOpen ? "rotate-180 text-[#161B22]" : "text-[#4B5563]"
                          }`}
                        />
                      </button>
                      <span
                        className={`absolute bottom-0 left-0 h-0.5 bg-[#8BC34A] transition-all duration-200 ${
                          isMegaMenuOpen || pathname?.startsWith("/services") ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      ></span>

                      {isMegaMenuOpen && (
                        <div className="fixed left-0 right-0 top-[100%] w-full bg-[#FFFFFF] shadow-2xl border-t border-[#E5E7EB] py-8 px-4 sm:px-8 rounded-b-3xl z-50 pointer-events-auto">
                          <div className="max-w-7xl mx-auto grid grid-cols-12 gap-6 text-left">
                            <div className="col-span-3 bg-[#FAFAFA] p-5 rounded-2xl border border-[#E5E7EB]">
                              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#E5E7EB]">
                                <Shield className="w-4 h-4 text-[#161B22]" />
                                <h3 className="text-sm font-extrabold text-[#161B22]">
                                  Safety Nets{" "}
                                  <span className="text-xs font-semibold text-[#4B5563]">
                                    ({safetyNetsServices.length})
                                  </span>
                                </h3>
                              </div>
                              <div className="flex flex-col gap-2">
                                {safetyNetsServices.map((item) => (
                                  <Link
                                    key={item.slug}
                                    href={`/services/${item.slug}`}
                                    onClick={() => setIsMegaMenuOpen(false)}
                                    className="text-xs font-semibold text-[#1F2933] hover:text-[#161B22] hover:translate-x-1 transition-all duration-150 py-0.5 flex items-center gap-2"
                                  >
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#8BC34A] shrink-0"></span>
                                    <span>{item.name}</span>
                                  </Link>
                                ))}
                              </div>
                            </div>

                            <div className="col-span-3 bg-[#FAFAFA] p-5 rounded-2xl border border-[#E5E7EB]">
                              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#E5E7EB]">
                                <Eye className="w-4 h-4 text-[#161B22]" />
                                <h3 className="text-sm font-extrabold text-[#161B22]">
                                  Invisible Grills{" "}
                                  <span className="text-xs font-semibold text-[#4B5563]">
                                    ({invisibleGrillsServices.length})
                                  </span>
                                </h3>
                              </div>
                              <div className="flex flex-col gap-2.5">
                                {invisibleGrillsServices.map((item) => (
                                  <Link
                                    key={item.slug}
                                    href={`/services/${item.slug}`}
                                    onClick={() => setIsMegaMenuOpen(false)}
                                    className="text-xs font-semibold text-[#1F2933] hover:text-[#161B22] hover:translate-x-1 transition-all duration-150 py-0.5 flex items-center gap-2"
                                  >
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#8BC34A] shrink-0"></span>
                                    <span>{item.name}</span>
                                  </Link>
                                ))}
                              </div>
                            </div>

                            <div className="col-span-3 bg-[#FAFAFA] p-5 rounded-2xl border border-[#E5E7EB] flex flex-col gap-4">
                              <div>
                                <div className="flex items-center gap-2 mb-3 pb-2 border-b border-[#E5E7EB]">
                                  <Layers className="w-4 h-4 text-[#161B22]" />
                                  <h3 className="text-sm font-extrabold text-[#161B22]">
                                    Cloth Hangers ({clothHangersServices.length})
                                  </h3>
                                </div>
                                <div className="flex flex-col gap-2">
                                  {clothHangersServices.map((item) => (
                                    <Link
                                      key={item.slug}
                                      href={`/services/${item.slug}`}
                                      onClick={() => setIsMegaMenuOpen(false)}
                                      className="text-xs font-semibold text-[#1F2933] hover:text-[#161B22] hover:translate-x-1 transition-all duration-150 py-0.5 flex items-center gap-2"
                                    >
                                      <span className="w-1.5 h-1.5 rounded-full bg-[#8BC34A] shrink-0"></span>
                                      <span>{item.name}</span>
                                    </Link>
                                  ))}
                                </div>
                              </div>

                              <div>
                                <h3 className="text-sm font-extrabold text-[#161B22] mb-2 pt-2 border-t border-[#E5E7EB]">
                                  Sports &amp; Cricket ({sportsNetsServices.length})
                                </h3>
                                <div className="flex flex-col gap-2">
                                  {sportsNetsServices.map((item) => (
                                    <Link
                                      key={item.slug}
                                      href={`/services/${item.slug}`}
                                      onClick={() => setIsMegaMenuOpen(false)}
                                      className="text-xs font-semibold text-[#1F2933] hover:text-[#161B22] hover:translate-x-1 transition-all duration-150 py-0.5 flex items-center gap-2"
                                    >
                                      <span className="w-1.5 h-1.5 rounded-full bg-[#8BC34A] shrink-0"></span>
                                      <span>{item.name}</span>
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            </div>

                            <div className="col-span-3 bg-[#F1F8E9] p-5 rounded-2xl border border-[#8BC34A]/50 flex flex-col justify-between gap-3">
                              <div className="flex flex-col gap-2">
                                <span className="text-[11px] font-extrabold text-[#161B22] uppercase tracking-wider">
                                  Doorstep Survey
                                </span>
                                <h4 className="text-sm font-bold text-[#161B22] leading-snug">
                                  Compare HDPE Nets, SS316 Grills &amp; Cloth Hangers
                                </h4>
                                <p className="text-xs text-[#1F2933] leading-relaxed">
                                  Schedule an on-site measurement in {siteConfig.city} to examine physical mesh, cable, and pulley samples before quoting.
                                </p>
                              </div>
                              <div className="flex flex-wrap gap-2">
                                <Link
                                  href="/contact"
                                  onClick={() => setIsMegaMenuOpen(false)}
                                  className="bg-[#8BC34A] hover:bg-[#7CB342] text-[#161B22] font-extrabold rounded-xl text-xs py-2.5 px-3.5 flex items-center justify-center gap-1.5 transition-colors"
                                >
                                  <span>Book Site Visit</span>
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                                <Link
                                  href="/services"
                                  onClick={() => setIsMegaMenuOpen(false)}
                                  className="bg-[#FFFFFF] hover:bg-[#FAFAFA] text-[#161B22] border border-[#E5E7EB] font-bold rounded-xl text-xs py-2.5 px-3.5 transition-colors"
                                >
                                  All 14 Services
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <div key={link.label} className="relative py-2 group">
                    <Link
                      href={link.href}
                      className={`text-sm font-bold tracking-wide transition-colors duration-150 py-1 ${
                        isActive ? "text-[#161B22]" : "text-[#1F2933] hover:text-[#161B22]"
                      }`}
                    >
                      {link.label}
                    </Link>
                    <span
                      className={`absolute bottom-0 left-0 h-0.5 bg-[#8BC34A] transition-all duration-200 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    ></span>
                  </div>
                );
              })}
            </nav>

            <div className="hidden lg:flex items-center gap-3">
              <a
                href={siteConfig.telHref}
                onClick={() => trackPhoneClick("navbar_desktop")}
                className="bg-[#8BC34A] hover:bg-[#7CB342] text-[#161B22] font-extrabold flex items-center gap-2 px-5 py-2.5 rounded-full text-xs shadow-xs transition-colors"
                aria-label={`Call ${siteConfig.phoneDisplay}`}
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call {siteConfig.phoneDisplay}</span>
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick("navbar_desktop")}
                className="flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-[#161B22] font-extrabold px-4 py-2.5 rounded-full shadow-xs transition-colors text-xs"
                aria-label={`WhatsApp ${siteConfig.name}`}
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.005 5.277 5.282 0 11.782 0c3.148.001 6.107 1.227 8.331 3.454 2.224 2.227 3.447 5.189 3.445 8.34-.005 6.505-5.282 11.783-11.784 11.783-2.001-.001-3.973-.513-5.733-1.488L0 24zm6.49-4.22c1.674.993 3.328 1.52 5.232 1.522 5.344 0 9.69-4.346 9.693-9.693.002-2.593-1.002-5.029-2.827-6.856-1.825-1.826-4.26-2.83-6.853-2.83-5.348 0-9.695 4.345-9.698 9.692-.001 1.954.513 3.619 1.547 5.247l-.99 3.614 3.738-.98l.161.096zm12.39-7.142c-.27-.135-1.597-.788-1.848-.88-.25-.091-.433-.135-.615.135-.183.27-.707.88-.867 1.064-.16.183-.32.206-.59.072-1.353-.679-2.355-1.196-3.149-2.55-.213-.364.213-.338.61-.1.356.208.4.27.6.4.2.13.1.25.05.35-.05.1-.515 1.24-.635 1.53-.12.285-.24.3-.51.185-.27-.135-1.144-.421-2.18-1.346-.806-.717-1.35-1.605-1.508-1.876-.158-.27-.017-.417.118-.551.121-.12.27-.315.405-.473.134-.158.18-.27.27-.45.09-.18.045-.337-.023-.472-.067-.135-.615-1.485-.84-2.03-.22-.53-.443-.457-.615-.466-.16-.008-.344-.01-.527-.01-.183 0-.482.068-.733.338-.25.27-.954.934-.954 2.279s.977 2.639 1.114 2.82c.137.18 1.921 2.934 4.654 4.114.65.28 1.157.447 1.554.573.653.208 1.248.179 1.718.109.523-.078 1.598-.654 1.825-1.254.227-.6.227-1.114.159-1.224-.069-.11-.25-.18-.52-.315z" />
                </svg>
                <span>WhatsApp</span>
              </a>
            </div>

            <div className="flex xl:hidden items-center gap-2">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-xl text-[#161B22] hover:bg-[#FAFAFA] transition-colors"
                aria-label="Toggle Navigation Menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* MOBILE MENU DRAWER */}
      {isMobileMenuOpen && (
        <div className="fixed top-[92px] left-0 right-0 z-40 bg-[#FFFFFF] border-b border-[#E5E7EB] shadow-2xl xl:hidden max-h-[calc(100vh-92px)] overflow-y-auto">
            <div className="px-4 py-6 space-y-4">
              <div className="flex flex-col space-y-1">
                {navLinks.map((link) => {
                  if (link.isMegaMenu) {
                    return (
                      <div key={link.label} className="py-1">
                        <button
                          onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                          className="w-full flex items-center justify-between py-2 text-base font-bold text-[#161B22]"
                        >
                          <span>{link.label}</span>
                          <ChevronDown
                            className={`w-5 h-5 transition-transform ${
                              mobileServicesOpen ? "rotate-180 text-[#161B22]" : "text-[#4B5563]"
                            }`}
                          />
                        </button>
                        {mobileServicesOpen && (
                          <div className="pl-4 py-2 space-y-3 border-l-2 border-[#8BC34A] my-1 bg-[#FAFAFA] rounded-r-xl p-3">
                            <div className="font-bold text-xs text-[#161B22] uppercase">Safety Nets</div>
                            {safetyNetsServices.map((s) => (
                              <Link
                                key={s.slug}
                                href={`/services/${s.slug}`}
                                onClick={closeMobileMenu}
                                className="block text-xs font-semibold text-[#1F2933] py-1"
                              >
                                {s.name}
                              </Link>
                            ))}
                            <div className="font-bold text-xs text-[#161B22] uppercase pt-2">Invisible Grills</div>
                            {invisibleGrillsServices.map((s) => (
                              <Link
                                key={s.slug}
                                href={`/services/${s.slug}`}
                                onClick={closeMobileMenu}
                                className="block text-xs font-semibold text-[#1F2933] py-1"
                              >
                                {s.name}
                              </Link>
                            ))}
                            <div className="font-bold text-xs text-[#161B22] uppercase pt-2">Cloth Hangers</div>
                            {clothHangersServices.map((s) => (
                              <Link
                                key={s.slug}
                                href={`/services/${s.slug}`}
                                onClick={closeMobileMenu}
                                className="block text-xs font-semibold text-[#1F2933] py-1"
                              >
                                {s.name}
                              </Link>
                            ))}
                            <div className="font-bold text-xs text-[#161B22] uppercase pt-2">Sports &amp; Cricket Nets</div>
                            {sportsNetsServices.map((s) => (
                              <Link
                                key={s.slug}
                                href={`/services/${s.slug}`}
                                onClick={closeMobileMenu}
                                className="block text-xs font-semibold text-[#1F2933] py-1"
                              >
                                {s.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  }
                  return (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={closeMobileMenu}
                      className={`py-2 text-base font-bold transition-colors ${
                        pathname === link.href ? "text-[#161B22] underline decoration-[#8BC34A] decoration-2 underline-offset-4" : "text-[#1F2933]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-[#E5E7EB] flex flex-col gap-2.5">
                <a
                  href={siteConfig.telHref}
                  onClick={() => trackPhoneClick("navbar_mobile_drawer")}
                  className="bg-[#8BC34A] hover:bg-[#7CB342] text-[#161B22] py-3 text-center rounded-full text-sm font-extrabold flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {siteConfig.phoneDisplay}</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick("navbar_mobile_drawer")}
                  className="bg-[#25D366] text-[#161B22] py-3 text-center rounded-full text-sm font-extrabold flex items-center justify-center gap-2"
                >
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href={siteConfig.emailHref}
                  className="bg-[#FAFAFA] hover:bg-[#F1F8E9] text-[#161B22] border border-[#E5E7EB] py-3 text-center rounded-full text-sm font-bold flex items-center justify-center gap-2 transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#161B22]" />
                  <span>{siteConfig.email}</span>
                </a>
              </div>
            </div>
        </div>
      )}
    </>
  );
}
