import Link from "next/link";
import { Phone, Mail, MapPin, Clock, ArrowRight, ShieldCheck } from "lucide-react";
import Logo from "../ui/Logo";
import TrackedLink from "../shared/TrackedLink";
import { siteConfig } from "@/lib/data/site";
import { claimsConfig } from "@/lib/data/claims";
import { servicesList } from "@/lib/data/services";
import { confirmedAreas } from "@/lib/data/areas";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#161B22] text-[#E5E7EB] pt-16 pb-20 md:pb-8 border-t border-[#2D333B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="flex flex-col gap-5">
            <Logo light={true} />
            <p className="text-[#E5E7EB] text-sm leading-relaxed mt-2">
              {siteConfig.name} fits UV-stabilized HDPE safety nets and nylon-coated SS316 invisible grills with doorstep measurements from {siteConfig.addressLine}.
            </p>
            {siteConfig.hours && (
              <div className="flex items-center gap-3 text-sm text-[#E5E7EB]">
                <Clock className="w-4 h-4 text-[#8BC34A] shrink-0" />
                <span>{siteConfig.hours}</span>
              </div>
            )}
            {(claimsConfig.yearsExperience || claimsConfig.warrantyYears) && (
              <div className="flex items-center gap-3 text-sm text-[#E5E7EB]">
                <ShieldCheck className="w-4 h-4 text-[#8BC34A] shrink-0" />
                <span>
                  {[
                    claimsConfig.yearsExperience ? `${claimsConfig.yearsExperience} Experience` : null,
                    claimsConfig.warrantyYears ? `${claimsConfig.warrantyYears} Years Warranty` : null,
                  ]
                    .filter(Boolean)
                    .join(" • ")}
                </span>
              </div>
            )}
          </div>

          <div>
            <h3 className="text-[#FFFFFF] font-extrabold text-base mb-6 tracking-wide relative after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-12 after:h-0.5 after:bg-[#8BC34A]">
              Explore Pages
            </h3>
            <ul className="space-y-3 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "About", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Service Areas", href: "/areas" },
                { label: "Safety Guides", href: "/blog" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-[#E5E7EB] hover:text-[#8BC34A] transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-[#8BC34A] shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[#FFFFFF] font-extrabold text-base mb-6 tracking-wide relative after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-12 after:h-0.5 after:bg-[#8BC34A]">
              Installations
            </h3>
            <ul className="space-y-2.5 text-sm">
              {servicesList.slice(0, 8).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-[#E5E7EB] hover:text-[#8BC34A] transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-[#8BC34A] shrink-0" />
                    <span>{service.name}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="text-[#8BC34A] font-bold hover:underline inline-flex items-center gap-1.5 pt-1 text-xs uppercase tracking-wider"
                >
                  <span>View All {servicesList.length} Services</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[#FFFFFF] font-extrabold text-base mb-6 tracking-wide relative after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-12 after:h-0.5 after:bg-[#8BC34A]">
              Contact Details
            </h3>
            <ul className="space-y-4 text-sm text-[#E5E7EB]">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#8BC34A] shrink-0 mt-1" />
                <div>
                  <span className="font-bold text-[#FFFFFF] block">Locality</span>
                  <span className="block text-sm text-[#E5E7EB] mt-1">
                    {siteConfig.addressLine}
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#8BC34A] shrink-0 mt-1" />
                <div>
                  <span className="font-bold text-[#FFFFFF] block">Phone &amp; WhatsApp</span>
                  <TrackedLink
                    eventType="phone"
                    trackingLocation="footer"
                    href={siteConfig.telHref}
                    className="hover:text-[#8BC34A] transition-colors text-[#FFFFFF] font-semibold block mt-1"
                  >
                    {siteConfig.phoneDisplay}
                  </TrackedLink>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#8BC34A] shrink-0 mt-1" />
                <div>
                  <span className="font-bold text-[#FFFFFF] block">Email</span>
                  <a href={siteConfig.emailHref} className="hover:text-[#8BC34A] transition-colors break-all block mt-1">
                    {siteConfig.email}
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="py-6 border-t border-[#2D333B] flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2 text-[#FFFFFF] font-bold shrink-0">
            <MapPin className="w-4 h-4 text-[#8BC34A]" />
            <span>Office &amp; Service Areas:</span>
          </div>
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-4 gap-y-2 text-[#E5E7EB]">
            {confirmedAreas.map((city) => (
              <Link
                key={city.slug}
                href={`/areas/${city.slug}`}
                className="hover:text-[#8BC34A] transition-colors"
              >
                {city.name} Safety Nets &amp; Invisible Grills
              </Link>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-[#2D333B] flex flex-col sm:flex-row items-center justify-between text-xs text-[#E5E7EB] gap-4">
          <p>&copy; {currentYear} {siteConfig.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-[#8BC34A] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-[#8BC34A] transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
