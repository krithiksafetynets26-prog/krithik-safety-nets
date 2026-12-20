"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, MessageSquare, ArrowRight, ShieldCheck, Ruler, Clock, Wrench, MapPin, CheckCircle2 } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/lib/data/site";
import { trackPhoneClick, trackWhatsAppClick } from "@/utils/analytics";

interface HeroProps {
  name: string;
  categoryName: string;
  title: string;
  subtitle: string;
  summary: string;
  image: string;
  alt: string;
}

export function ServiceHero({ name, categoryName, title, subtitle, summary, image, alt }: HeroProps) {
  return (
    <section className="relative bg-[#161B22] text-[#FFFFFF] overflow-hidden py-16 lg:py-24">
      <div className="absolute inset-0 z-0 opacity-85">
        <Image
          src={image}
          alt={alt}
          width={1200}
          height={800}
          quality={60}
          preload
          fetchPriority="high"
          sizes="(max-width: 768px) 180px, 1200px"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#161B22]/80 via-[#161B22]/40 to-transparent pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl flex flex-col gap-5 items-start">
          <span className="bg-[#8BC34A] text-[#161B22] text-xs font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full">
            {categoryName}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#FFFFFF] leading-tight tracking-tight">
            {title}
          </h1>
          <p className="text-[#E5E7EB] text-sm sm:text-base leading-relaxed">
            {subtitle}
          </p>

          <div className="bg-[#1F2933]/90 rounded-2xl p-5 border border-[#2D333B] flex flex-col gap-2">
            <span className="text-xs font-extrabold text-[#8BC34A] tracking-wider uppercase">
              {siteConfig.shortName} Overview
            </span>
            <p className="text-xs sm:text-sm text-[#FFFFFF] leading-relaxed">
              {summary}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2 w-full sm:w-auto">
            <a
              href={siteConfig.telHref}
              onClick={() => trackPhoneClick(`service_hero_${name}`)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#8BC34A] hover:bg-[#7CB342] text-[#161B22] font-extrabold px-6 py-3.5 rounded-full transition-colors text-sm"
            >
              <Phone className="w-4 h-4" />
              <span>Call {siteConfig.phoneDisplay}</span>
            </a>

            <a
              href={getWhatsAppUrl(`Hello ${siteConfig.name}, I would like to arrange a site measurement for ${name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick(`service_hero_${name}`)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-[#161B22] font-extrabold px-6 py-3.5 rounded-full transition-colors text-sm"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Quote</span>
            </a>

            <Link
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#161B22]/85 hover:bg-[#FFFFFF] text-[#FFFFFF] hover:text-[#161B22] font-bold px-6 py-3.5 rounded-full transition-colors border-2 border-[#FFFFFF]/80 text-sm"
            >
              <span>Book Site Visit</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceStickyBar({ name }: { name: string }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="hidden md:block fixed bottom-0 left-0 right-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-md shadow-2xl border-t border-[#E5E7EB] py-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <span className="hidden md:inline text-sm font-bold text-[#161B22] tracking-tight">
          Arrange Measurement for {name}
        </span>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <a
            href={siteConfig.telHref}
            onClick={() => trackPhoneClick(`service_sticky_${name}`)}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-[#8BC34A] text-[#161B22] font-extrabold px-5 py-3 rounded-full hover:bg-[#7CB342] text-xs sm:text-sm transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call Now</span>
          </a>

          <a
            href={getWhatsAppUrl(`Hello ${siteConfig.name}, I would like to inquire about ${name}.`)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick(`service_sticky_${name}`)}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-[#25D366] text-[#161B22] font-extrabold px-5 py-3 rounded-full hover:bg-[#20bd5a] text-xs sm:text-sm transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>

          <Link
            href="#contact"
            className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-[#161B22] hover:bg-[#1F2933] text-[#FFFFFF] font-bold px-5 py-3 rounded-full text-xs sm:text-sm transition-colors"
          >
            <span>Site Visit</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export function ServiceTrustBar() {
  const trustBadges = [
    { label: "Doorstep Measurement", icon: <Ruler className="w-4 h-4 text-[#161B22]" /> },
    { label: "UV HDPE & SS316", icon: <ShieldCheck className="w-4 h-4 text-[#161B22]" /> },
    { label: "Sample Inspection", icon: <Wrench className="w-4 h-4 text-[#161B22]" /> },
    { label: `${siteConfig.locality}, ${siteConfig.city}`, icon: <MapPin className="w-4 h-4 text-[#161B22]" /> },
    { label: "Single-Visit Setup", icon: <Clock className="w-4 h-4 text-[#161B22]" /> },
    { label: "Tidy Dust Cleanup", icon: <CheckCircle2 className="w-4 h-4 text-[#161B22]" /> },
  ];

  return (
    <div className="bg-[#FAFAFA] py-6 border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {trustBadges.map((badge, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 p-2.5 bg-[#FFFFFF] rounded-xl border border-[#E5E7EB] justify-center md:justify-start"
            >
              <div className="p-1.5 bg-[#F1F8E9] rounded-lg shrink-0">{badge.icon}</div>
              <span className="text-[11px] font-bold text-[#161B22] truncate">
                {badge.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
