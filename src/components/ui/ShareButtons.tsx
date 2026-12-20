"use client";

import { useState } from "react";
import { Send, Share2, Copy, Check } from "lucide-react";
import { buildAbsoluteUrl } from "@/lib/data/site";

interface ShareButtonsProps {
  title: string;
  slug: string;
}

export default function ShareButtons({ title, slug }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);
  const shareUrl = buildAbsoluteUrl(`/blog/${slug}`);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy link:", err);
    }
  };

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${title} - ${shareUrl}`)}`;
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(shareUrl)}`;
  const linkedinUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(title)}`;

  return (
    <div className="flex flex-col gap-3 py-6 border-t border-b border-[#E5E7EB]">
      <span className="text-[11px] uppercase font-bold text-[#4B5563] tracking-wider flex items-center gap-1.5">
        <Share2 className="w-3.5 h-3.5" />
        <span>Share This Guide</span>
      </span>

      <div className="flex flex-wrap gap-2.5">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 bg-[#F1F8E9] hover:bg-[#8BC34A] text-[#161B22] px-3.5 py-2 rounded-xl text-xs font-bold transition-colors border border-[#E5E7EB]"
          aria-label="Share on WhatsApp"
        >
          <Send className="w-4 h-4 rotate-45 shrink-0" />
          <span>WhatsApp</span>
        </a>

        <a
          href={facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 bg-[#FAFAFA] hover:bg-[#F1F8E9] text-[#161B22] px-3.5 py-2 rounded-xl text-xs font-bold transition-colors border border-[#E5E7EB]"
          aria-label="Share on Facebook"
        >
          <span>Facebook</span>
        </a>

        <a
          href={twitterUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 bg-[#FAFAFA] hover:bg-[#F1F8E9] text-[#161B22] px-3.5 py-2 rounded-xl text-xs font-bold transition-colors border border-[#E5E7EB]"
          aria-label="Share on X"
        >
          <span>X / Twitter</span>
        </a>

        <a
          href={linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 bg-[#FAFAFA] hover:bg-[#F1F8E9] text-[#161B22] px-3.5 py-2 rounded-xl text-xs font-bold transition-colors border border-[#E5E7EB]"
          aria-label="Share on LinkedIn"
        >
          <span>LinkedIn</span>
        </a>

        <button
          onClick={handleCopyLink}
          className="flex items-center gap-1.5 bg-[#FAFAFA] hover:bg-[#F1F8E9] text-[#161B22] border border-[#E5E7EB] px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer"
          aria-label="Copy article link to clipboard"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-[#161B22]" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span>Copy Link</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
