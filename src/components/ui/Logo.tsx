import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/data/site";

interface LogoProps {
  className?: string;
  light?: boolean;
  priority?: boolean;
}

export default function Logo({
  className = "",
  light = false,
  priority = false,
}: LogoProps) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center select-none group shrink-0 ${
        light ? "bg-[#FFFFFF] px-3 py-1.5 rounded-xl shadow-xs" : ""
      } ${className}`}
      aria-label={`${siteConfig.name} Home`}
    >
      <Image
        src="/images/logo/krithin-safety-nets-logo.webp"
        alt={siteConfig.name}
        width={2172}
        height={724}
        preload={priority}
        loading={priority ? "eager" : "lazy"}
        sizes="(max-width: 640px) 135px, 165px"
        className="h-10 sm:h-12 w-auto object-contain rounded-md transition-transform duration-200 group-hover:scale-[1.02]"
      />
    </Link>
  );
}
