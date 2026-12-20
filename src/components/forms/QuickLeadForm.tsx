"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ShieldCheck, CheckCircle2, ArrowRight, Loader2, Phone, MessageSquare } from "lucide-react";
import { getStoredAttribution, trackFormSubmit, trackPhoneClick, trackWhatsAppClick } from "@/utils/analytics";
import { siteConfig, getWhatsAppUrl } from "@/lib/data/site";
import * as z from "zod";
import { leadPayloadSchema } from "@/lib/validation/lead";

const quickLeadSchema = leadPayloadSchema.pick({
  name: true,
  phone: true,
  location: true,
  botfield: true,
});

type LeadInputs = z.infer<typeof quickLeadSchema>;

interface QuickLeadFormProps {
  serviceName: string;
  serviceSlug: string;
  cityName: string;
  citySlug: string;
}

export default function QuickLeadForm({
  serviceName,
  serviceSlug,
  cityName,
}: QuickLeadFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LeadInputs>({
    resolver: zodResolver(quickLeadSchema),
    defaultValues: {
      name: "",
      phone: "",
      location: "",
      botfield: "",
    },
  });

  const onSubmit = async (data: LeadInputs) => {
    setStatus("loading");

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          phone: data.phone,
          location: `${data.location}, ${cityName}`,
          service: serviceSlug,
          message: `Measurement inquiry for ${serviceName} in ${data.location}, ${cityName}.`,
          botfield: data.botfield,
          attribution: getStoredAttribution(),
        }),
      });

      if (response.ok) {
        trackFormSubmit(serviceSlug, `${cityName} - ${data.location}`);
        setStatus("success");
        reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="bg-[#FFFFFF] rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#E5E7EB] text-[#1F2933]">
      <div className="border-b border-[#E5E7EB] pb-4 mb-5">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#F1F8E9] text-[#161B22] text-[11px] font-bold rounded-full mb-2">
          <span className="w-2 h-2 rounded-full bg-[#8BC34A]"></span>
          <span>On-Site Measurement Request</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-extrabold text-[#161B22] leading-snug">
          Book Visit in {cityName}
        </h3>
        <p className="text-xs text-[#4B5563] mt-1">
          Leave your contact details for {serviceName} measurement and a written quotation.
        </p>
      </div>

      {status === "success" ? (
        <div className="py-8 text-center space-y-4">
          <div className="w-16 h-16 bg-[#F1F8E9] text-[#161B22] rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h4 className="text-lg font-bold text-[#161B22]">Request Received</h4>
          <p className="text-xs text-[#4B5563] max-w-xs mx-auto">
            {siteConfig.name} has logged your request for <strong>{serviceName}</strong> in {cityName} and will follow up shortly.
          </p>
          <div className="pt-2">
            <a
              href={getWhatsAppUrl(
                `Hello ${siteConfig.name}, I submitted a measurement request for ${serviceName} in ${cityName}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick(`quick_lead_success_${serviceSlug}`)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#25D366] text-[#161B22] text-xs font-extrabold rounded-xl hover:bg-[#20bd5a] transition-colors"
            >
              <span>Message on WhatsApp</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <input type="text" {...register("botfield")} className="hidden" tabIndex={-1} autoComplete="off" />

          <div>
            <label className="block text-xs font-bold text-[#161B22] mb-1">Full Name *</label>
            <input
              type="text"
              placeholder="e.g. Ramesh Kumar"
              {...register("name")}
              className={`w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border ${
                errors.name ? "border-red-500" : "border-[#E5E7EB]"
              } rounded-xl text-[#1F2933] placeholder:text-[#4B5563]/70 focus:outline-none focus:ring-2 focus:ring-[#8BC34A] focus:bg-[#FFFFFF] transition-all`}
            />
            {errors.name && <p className="text-[11px] text-red-700 mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold text-[#161B22] mb-1">Mobile Number *</label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#4B5563]">
                +91
              </span>
              <input
                type="tel"
                placeholder="10-digit number"
                maxLength={10}
                {...register("phone")}
                className={`w-full pl-12 pr-3.5 py-2.5 text-sm bg-[#FAFAFA] border ${
                  errors.phone ? "border-red-500" : "border-[#E5E7EB]"
                } rounded-xl text-[#1F2933] placeholder:text-[#4B5563]/70 focus:outline-none focus:ring-2 focus:ring-[#8BC34A] focus:bg-[#FFFFFF] transition-all`}
              />
            </div>
            {errors.phone && <p className="text-[11px] text-red-700 mt-1">{errors.phone.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold text-[#161B22] mb-1">
              Neighborhood in {cityName} *
            </label>
            <input
              type="text"
              placeholder="e.g. Benz Circle, Kanuru, Apartment name"
              {...register("location")}
              className={`w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] border ${
                errors.location ? "border-red-500" : "border-[#E5E7EB]"
              } rounded-xl text-[#1F2933] placeholder:text-[#4B5563]/70 focus:outline-none focus:ring-2 focus:ring-[#8BC34A] focus:bg-[#FFFFFF] transition-all`}
            />
            {errors.location && <p className="text-[11px] text-red-700 mt-1">{errors.location.message}</p>}
          </div>

          {status === "error" && (
            <div className="text-xs text-red-900 bg-red-50 p-3 rounded-xl border border-red-200 space-y-2" role="alert">
              <p className="font-bold">
                Online form submission is temporarily unavailable. Please call or WhatsApp us.
              </p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={siteConfig.telHref}
                  onClick={() => trackPhoneClick(`quick_lead_fallback_${serviceSlug}`)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#8BC34A] hover:bg-[#7CB342] text-[#161B22] font-extrabold text-[11px]"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call {siteConfig.phoneDisplay}</span>
                </a>
                <a
                  href={getWhatsAppUrl(`Hello ${siteConfig.name}, I need ${serviceName} in ${cityName}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick(`quick_lead_fallback_${serviceSlug}`)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-[#161B22] font-extrabold text-[11px]"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full py-3 px-4 bg-[#8BC34A] hover:bg-[#7CB342] text-[#161B22] font-extrabold text-sm rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-75"
          >
            {status === "loading" ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Submitting...</span>
              </>
            ) : (
              <>
                <span>Request Site Measurement</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

          <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#4B5563] pt-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#161B22] shrink-0" />
            <span>Used solely to coordinate your site measurement.</span>
          </div>
        </form>
      )}
    </div>
  );
}
