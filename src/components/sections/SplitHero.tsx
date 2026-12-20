import Image from "next/image";
import Link from "next/link";
import { Phone, MessageSquare, ArrowRight, MapPin, Ruler, ShieldCheck } from "lucide-react";
import TrackedLink from "../shared/TrackedLink";
import { siteConfig, getWhatsAppUrl } from "@/lib/data/site";
import { confirmedAreas } from "@/lib/data/areas";

export default function SplitHero() {
  return (
    <section className="bg-[#FFFFFF] border-b border-[#E5E7EB] py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Core Proposition & Actions */}
          <div className="lg:col-span-6 flex flex-col items-start gap-5 text-left">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F1F8E9] border border-[#8BC34A]/60 text-[#161B22] text-xs font-extrabold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5 text-[#161B22]" />
              <span>{siteConfig.addressLine}</span>
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#161B22] leading-[1.12] tracking-tight">
              Balcony Safety Nets &amp; SS316 Invisible Grills for Vijayawada Homes
            </h1>

            <p className="text-[#1F2933] text-base sm:text-lg leading-relaxed max-w-xl">
              {siteConfig.name} fits custom-measured HDPE balcony, children, pet, and pigeon safety nets alongside sleek SS316 stainless steel invisible grills—protecting open balconies and windows while preserving daylight and breeze.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap gap-3 pt-1 w-full sm:w-auto">
              <TrackedLink
                eventType="phone"
                trackingLocation="home_hero"
                href={siteConfig.telHref}
                className="btn-lime inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm shadow-xs"
              >
                <Phone className="w-4 h-4" />
                <span>Call {siteConfig.phoneDisplay}</span>
              </TrackedLink>

              <TrackedLink
                eventType="whatsapp"
                trackingLocation="home_hero"
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-[#161B22] font-extrabold text-sm transition-colors shadow-xs"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Quote</span>
              </TrackedLink>

              <Link
                href="#contact"
                className="btn-outline-ink inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm"
              >
                <span>Book Site Visit</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Key Factual Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 w-full border-t border-[#E5E7EB]">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#1F2933]">
                <span className="p-1.5 rounded-lg bg-[#F1F8E9] text-[#161B22]">
                  <Ruler className="w-4 h-4" />
                </span>
                <span>Doorstep measurement &amp; sample check</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#1F2933]">
                <span className="p-1.5 rounded-lg bg-[#F1F8E9] text-[#161B22]">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <span>UV HDPE nets &amp; SS316 wire cables</span>
              </div>
            </div>

            {/* Confirmed Coverage Quick Link */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#4B5563]">
              <span className="font-bold text-[#161B22]">Local Team:</span>
              {confirmedAreas.map((area) => (
                <Link
                  key={area.slug}
                  href={`/areas/${area.slug}`}
                  className="px-3 py-1 rounded-full bg-[#FAFAFA] hover:bg-[#F1F8E9] border border-[#E5E7EB] text-[#161B22] font-semibold transition-colors"
                >
                  {area.name}, {siteConfig.state}
                </Link>
              ))}
            </div>
          </div>

          {/* Right Column: Single Priority LCP Hero Image */}
          <div className="lg:col-span-6">
            <div className="relative w-full rounded-3xl overflow-hidden border border-[#E5E7EB] shadow-lg bg-[#FAFAFA]">
              <Image
                src="/images/hero/krithik-ap-hero-balcony-net.webp"
                alt="Balcony safety netting and invisible grill protection"
                width={1200}
                height={800}
                preload
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="w-full h-[300px] sm:h-[400px] lg:h-[460px] object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-[#161B22]/90 backdrop-blur-xs text-[#FFFFFF] p-4 rounded-2xl border border-[#2D333B] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#8BC34A]">
                    6 Focused Solutions
                  </span>
                  <span className="block text-sm font-bold">
                    4 Safety Net Types &bull; 2 Invisible Grill Systems
                  </span>
                </div>
                <Link
                  href="/services"
                  className="px-4 py-2 rounded-full bg-[#8BC34A] hover:bg-[#7CB342] text-[#161B22] text-xs font-extrabold transition-colors"
                >
                  Explore Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
