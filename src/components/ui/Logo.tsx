import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/data/site";

interface LogoProps {
  className?: string;
  light?: boolean;
}

export default function Logo({ className = "", light = false }: LogoProps) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center select-none group ${
        light ? "bg-[#FFFFFF] px-3 py-1.5 rounded-xl" : ""
      } ${className}`}
      aria-label={`${siteConfig.name} Home`}
    >
      <Image
        src="/images/logo/krithik-logo-PLACEHOLDER.svg"
        alt={siteConfig.name}
        width={260}
        height={52}
        className="h-10 sm:h-11 w-auto transition-transform duration-200 group-hover:scale-[1.02]"
      />
    </Link>
  );
}
