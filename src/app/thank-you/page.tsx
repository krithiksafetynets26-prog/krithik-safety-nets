import { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Phone, MessageSquare } from "lucide-react";
import TrackedLink from "@/components/shared/TrackedLink";
import { siteConfig, getWhatsAppUrl } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Inquiry Received",
  description: `Your site measurement inquiry has been logged with ${siteConfig.name}.`,
  robots: {
    index: false,
    follow: true,
  },
};

export default function ThankYouPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center p-6 text-center select-none">
      <div className="max-w-md bg-[#FFFFFF] rounded-3xl p-8 sm:p-12 border border-[#E5E7EB] shadow-md flex flex-col items-center gap-6">
        <div className="p-4 bg-[#F1F8E9] text-[#161B22] rounded-full border border-[#8BC34A]/60">
          <CheckCircle2 className="w-12 h-12" />
        </div>

        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-extrabold text-[#161B22] tracking-tight leading-none">
            Inquiry Received
          </h1>
          <h2 className="text-xs font-bold text-[#4B5563] uppercase tracking-wider">
            Thank You for Reaching Out
          </h2>
        </div>

        <p className="text-[#4B5563] text-xs sm:text-sm leading-relaxed">
          {siteConfig.name} has received your request. We will follow up shortly to confirm a convenient measurement time in {siteConfig.city}.
        </p>

        <div className="flex flex-col gap-3 w-full border-t border-[#E5E7EB] pt-6">
          <span className="text-[11px] uppercase font-bold text-[#4B5563] tracking-wider">
            Prefer Calling Directly?
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <TrackedLink
              eventType="phone"
              trackingLocation="thank_you"
              href={siteConfig.telHref}
              className="flex items-center justify-center gap-1.5 bg-[#8BC34A] hover:bg-[#7CB342] text-[#161B22] py-2.5 rounded-xl text-xs font-extrabold transition-colors cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call {siteConfig.phoneDisplay}</span>
            </TrackedLink>
            <TrackedLink
              eventType="whatsapp"
              trackingLocation="thank_you"
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#20bd5a] text-[#161B22] py-2.5 rounded-xl text-xs font-extrabold transition-colors cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </TrackedLink>
          </div>
        </div>

        <Link
          href="/"
          className="w-full flex items-center justify-center gap-2 bg-[#161B22] hover:bg-[#1F2933] text-[#FFFFFF] font-bold py-3.5 rounded-xl transition-colors text-xs"
        >
          <span>Return Home</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
