"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  ChevronLeft,
  ChevronRight,
  MapPin,
  ArrowRight,
  MessageSquare,
} from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/lib/data/site";
import { confirmedAreas } from "@/lib/data/areas";
import { trackPhoneClick, trackWhatsAppClick } from "@/utils/analytics";

interface HeroSlide {
  id: number;
  image: string;
  alt: string;
  badge: string;
  title: string;
  subtitle: string;
}

const slides: HeroSlide[] = [
  {
    id: 1,
    image: "/images/hero/krithik-ap-hero-balcony-net.webp",
    alt: "Real apartment balcony enclosed with tensioned HDPE safety netting",
    badge: `Based at ${siteConfig.addressLine}`,
    title: "Safety Nets, Invisible Grills & Cloth Hangers in Vijayawada",
    subtitle:
      "Doorstep measurement and custom fitting for balcony nets, SS316 invisible grills, ceiling pulley cloth hangers, bird spikes, and cricket practice nets.",
  },
  {
    id: 2,
    image: "/images/hero/krithik-ap-hero-invisible-grill.webp",
    alt: "Real apartment balcony fitted with vertical SS316 stainless steel cable invisible grill",
    badge: "Marine-Grade SS316 Cable Grills",
    title: "Open Skyline Views Without Bulky Iron Bars",
    subtitle:
      "Nylon-jacketed stainless steel wire grills tensioned neatly in aluminium channels for bright, ventilated apartments and duplex staircases.",
  },
  {
    id: 3,
    image: "/images/hero/krithik-ap-hero-children-net.webp",
    alt: "Real balcony child-protection HDPE netting guarding an apartment railing",
    badge: "Family-Focused Balcony Mesh",
    title: "Child & Pet Perimeter Netting Tailored to Your Flat",
    subtitle:
      "Smooth knotted cordage anchored flush around railings, duct shafts, and side corners to keep kids and pets protected.",
  },
  {
    id: 4,
    image: "/images/hero/krithik-ap-hero-cloth-hanger.webp",
    alt: "Real ceiling pulley stainless steel cloth drying rack fitted on an apartment balcony",
    badge: "Space-Saving Ceiling Pulley Racks",
    title: "Ceiling & Balcony Cloth Hangers Leaving Floors Open",
    subtitle:
      "Independent lift-cord stainless steel drying rods mounted neatly onto balcony soffits above sliding doors and utility bays.",
  },
  {
    id: 5,
    image: "/images/hero/krithik-ap-hero-sports-net.webp",
    alt: "Real green outdoor cricket practice net cage built over synthetic practice turf",
    badge: "Box Cricket & Turf Netting",
    title: "Heavy-Duty Cricket Practice & Sports Turf Enclosures",
    subtitle:
      "Knotted HDPE boundary walls and overhead sports netting rigged for coaching academies, terraces, and multi-sport grounds.",
  },
];

// Clone first & last slides for continuous horizontal strip cycling
const extendedSlides = [slides[slides.length - 1], ...slides, slides[0]];

const featuredCityLinks = confirmedAreas.slice(0, 6);

export default function HeroCarousel() {
  const [sliderIdx, setSliderIdx] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [slidesReady, setSlidesReady] = useState(false);

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const activeSlideIndex =
    sliderIdx === 0
      ? slides.length - 1
      : sliderIdx === extendedSlides.length - 1
        ? 0
        : sliderIdx - 1;

  const nextSlide = useCallback(() => {
    setSlidesReady(true);
    setIsTransitioning(true);
    setSliderIdx((prev) => (prev >= extendedSlides.length - 1 ? 1 : prev + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setSlidesReady(true);
    setIsTransitioning(true);
    setSliderIdx((prev) => (prev <= 0 ? slides.length : prev - 1));
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setSlidesReady(true), 2500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (sliderIdx === extendedSlides.length - 1) {
      const t = setTimeout(() => {
        setIsTransitioning(false);
        setSliderIdx(1);
      }, 700);
      return () => clearTimeout(t);
    }
    if (sliderIdx === 0) {
      const t = setTimeout(() => {
        setIsTransitioning(false);
        setSliderIdx(slides.length);
      }, 700);
      return () => clearTimeout(t);
    }
  }, [sliderIdx]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 4000);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current !== null && touchEndX.current !== null) {
      const distance = touchStartX.current - touchEndX.current;
      if (distance > 50) nextSlide();
      else if (distance < -50) prevSlide();
    }
    touchStartX.current = null;
    touchEndX.current = null;
    setIsPaused(false);
  };

  const currentSlide = slides[activeSlideIndex];

  return (
    <section
      className="relative w-full md:min-h-[600px] lg:min-h-[640px] overflow-hidden bg-[#161B22] flex flex-col md:flex-row md:items-center"
      aria-label="Featured Balcony Safety Nets and Invisible Grills"
      onMouseEnter={() => {
        setSlidesReady(true);
        setIsPaused(true);
      }}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={(e) => {
        setSlidesReady(true);
        handleTouchStart(e);
      }}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
    >
      {/* Clean un-cropped 3:2 visual stage on mobile; full-bleed background on desktop */}
      <div className="relative w-full aspect-[3/2] md:aspect-auto md:absolute md:inset-0 md:h-full overflow-hidden shrink-0">
        {/* Horizontal sliding strip */}
        <div
          className="flex h-full w-full"
          style={{
            transform: `translate3d(-${sliderIdx * 100}%, 0, 0)`,
            transition: isTransitioning
              ? "transform 700ms cubic-bezier(0.25, 1, 0.5, 1)"
              : "none",
          }}
        >
          {extendedSlides.map((slide, idx) => (
            <div key={`${slide.id}-${idx}`} className="relative h-full w-full shrink-0">
              {(idx === 1 || slidesReady) && (
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  quality={85}
                  preload={idx === 1}
                  fetchPriority={idx === 1 ? "high" : "auto"}
                  loading={idx === 1 ? "eager" : "lazy"}
                  sizes="(max-width: 767px) 100vw, 1200px"
                  className="object-cover object-center"
                />
              )}
              <div
                className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#161B22]/75 via-[#161B22]/35 to-transparent"
                aria-hidden="true"
              />
            </div>
          ))}
        </div>

        {/* Mobile navigation arrows positioned cleanly on the photo frame */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Show previous slide"
          className="flex md:hidden absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-[#161B22]/75 active:bg-[#8BC34A] text-[#FFFFFF] active:text-[#161B22] border border-[#FFFFFF]/25 transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Show next slide"
          className="flex md:hidden absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-[#161B22]/75 active:bg-[#8BC34A] text-[#FFFFFF] active:text-[#161B22] border border-[#FFFFFF]/25 transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Desktop left & right navigation arrows */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Show previous slide"
        className="hidden md:flex absolute left-5 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-[#161B22]/75 hover:bg-[#8BC34A] text-[#FFFFFF] hover:text-[#161B22] border border-[#FFFFFF]/20 transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Show next slide"
        className="hidden md:flex absolute right-5 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-[#161B22]/75 hover:bg-[#8BC34A] text-[#FFFFFF] hover:text-[#161B22] border border-[#FFFFFF]/20 transition-colors cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Foreground content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-14 pt-6 pb-14 md:py-16">
        <div
          key={currentSlide.id}
          className="max-w-3xl flex flex-col gap-5 transition-opacity duration-300"
        >
          <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-[#8BC34A] text-[#161B22] text-xs font-extrabold tracking-wide uppercase">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span>{currentSlide.badge}</span>
          </div>

          {activeSlideIndex === 0 ? (
            <h1 className="text-3xl sm:text-5xl lg:text-5xl font-extrabold text-[#FFFFFF] tracking-tight leading-[1.12] drop-shadow-sm">
              {currentSlide.title}
            </h1>
          ) : (
            <h2 className="text-3xl sm:text-5xl lg:text-5xl font-extrabold text-[#FFFFFF] tracking-tight leading-[1.12] drop-shadow-sm">
              {currentSlide.title}
            </h2>
          )}

          <p className="text-sm sm:text-lg text-[#FFFFFF] leading-relaxed max-w-2xl font-medium drop-shadow-sm">
            {currentSlide.subtitle}
          </p>

          {/* Single direct action row */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={siteConfig.telHref}
              onClick={() => trackPhoneClick("hero_carousel_call")}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#8BC34A] hover:bg-[#7CB342] text-[#161B22] font-extrabold text-sm shadow-lg transition-colors"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span>Call {siteConfig.phoneDisplay}</span>
            </a>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("hero_carousel_whatsapp")}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-[#161B22] font-extrabold text-sm shadow-lg transition-colors"
            >
              <MessageSquare className="w-4 h-4 shrink-0" />
              <span>WhatsApp Us</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#161B22]/85 hover:bg-[#FFFFFF] border-2 border-[#FFFFFF] text-[#FFFFFF] hover:text-[#161B22] font-bold text-sm shadow-lg transition-colors"
            >
              <span>Book Site Visit</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>
          </div>

          {/* Confirmed coverage quick pills */}
          <div className="flex flex-wrap items-center gap-2 pt-2 text-xs">
            <span className="px-2.5 py-1 rounded-full bg-[#161B22]/80 text-[#FFFFFF] font-semibold mr-1">
              Head Office &amp; AP Service Areas:
            </span>
            {featuredCityLinks.map((area) => (
              <Link
                key={area.slug}
                href={`/areas/${area.slug}`}
                className="px-2.5 py-1 rounded-full bg-[#1F2933] hover:bg-[#8BC34A] text-[#FFFFFF] hover:text-[#161B22] border border-[#2D333B] font-semibold transition-colors"
              >
                {area.name}
              </Link>
            ))}
            <Link
              href="/areas"
              className="px-2.5 py-1 rounded-full text-[#8BC34A] hover:underline font-bold"
            >
              +{confirmedAreas.length - featuredCityLinks.length} more towns
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom dot indicators */}
      <div
        className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1"
        aria-label="Slide selector"
      >
        {slides.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => {
              setSlidesReady(true);
              setIsTransitioning(true);
              setSliderIdx(idx + 1);
            }}
            aria-label={`View slide ${idx + 1}: ${slide.badge}`}
            className="flex items-center justify-center min-w-[28px] min-h-[28px] cursor-pointer"
          >
            <span
              className={`block h-2.5 rounded-full transition-all ${
                activeSlideIndex === idx
                  ? "w-7 bg-[#8BC34A]"
                  : "w-2.5 bg-[#FFFFFF]/55 hover:bg-[#FFFFFF]"
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
