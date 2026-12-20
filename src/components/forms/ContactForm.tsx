"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Phone, Mail, Send, CheckCircle2, AlertCircle, MessageSquare } from "lucide-react";
import { getStoredAttribution, trackFormSubmit, trackPhoneClick, trackWhatsAppClick } from "@/utils/analytics";
import { siteConfig, getWhatsAppUrl } from "@/lib/data/site";
import { servicesList } from "@/lib/data/services";
import * as z from "zod";
import { leadPayloadSchema } from "@/lib/validation/lead";

const contactFormSchema = leadPayloadSchema.omit({ attribution: true });
type ContactFormInputs = z.infer<typeof contactFormSchema>;

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormInputs>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      location: "",
      service: "",
      message: "",
      botfield: "",
    },
  });

  const onSubmit = async (data: ContactFormInputs) => {
    setStatus("loading");

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          phone: data.phone,
          location: data.location,
          service: data.service,
          message: data.message,
          botfield: data.botfield,
          attribution: getStoredAttribution(),
        }),
      });

      if (response.ok) {
        trackFormSubmit(data.service, data.location);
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
    <section className="bg-[#161B22] text-[#FFFFFF] py-20 scroll-mt-12" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#161B22] bg-[#8BC34A] px-3.5 py-1.5 rounded-full inline-block self-start">
                Site Visit Booking
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#FFFFFF] tracking-tight leading-tight">
                Arrange an On-Site Balcony or Window Measurement
              </h2>
              <p className="text-[#E5E7EB] text-sm leading-relaxed">
                Share your apartment locality and preferred installation below. From our {siteConfig.addressLine} base, we bring HDPE netting and SS316 cable samples to measure your openings and prepare a written quote.
              </p>
            </div>

            <div className="flex flex-col gap-4 mt-2">
              <div className="flex items-center gap-4 bg-[#1F2933] p-5 rounded-2xl border border-[#2D333B] hover:border-[#8BC34A] transition-colors">
                <div className="p-3 bg-[#8BC34A] text-[#161B22] rounded-xl shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase font-bold text-[#E5E7EB] block tracking-wider">
                    Direct Phone &amp; WhatsApp
                  </span>
                  <a
                    href={siteConfig.telHref}
                    onClick={() => trackPhoneClick("contact_form_sidebar")}
                    className="text-sm sm:text-base font-bold text-[#FFFFFF] hover:text-[#8BC34A] transition-colors"
                  >
                    {siteConfig.phoneDisplay}
                  </a>
                </div>
              </div>

              <a
                href={siteConfig.emailHref}
                className="flex items-center gap-4 bg-[#1F2933] p-5 rounded-2xl border border-[#2D333B] hover:border-[#8BC34A] transition-colors group"
              >
                <div className="p-3 bg-[#8BC34A] text-[#161B22] rounded-xl shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#E5E7EB] block tracking-wider">
                    Email Inquiry
                  </span>
                  <span className="text-sm sm:text-base font-bold text-[#FFFFFF] group-hover:text-[#8BC34A] transition-colors truncate block max-w-[240px] sm:max-w-none">
                    {siteConfig.email}
                  </span>
                </div>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#FFFFFF] text-[#1F2933] rounded-3xl p-6 sm:p-10 shadow-xl border border-[#E5E7EB]">
            {status === "success" ? (
              <div className="text-center py-10 flex flex-col items-center justify-center gap-4">
                <div className="p-4 bg-[#F1F8E9] rounded-full text-[#161B22]">
                  <CheckCircle2 className="w-16 h-16" />
                </div>
                <h3 className="text-2xl font-bold text-[#161B22]">Visit Request Submitted</h3>
                <p className="text-[#4B5563] text-sm max-w-md leading-relaxed">
                  Thank you for contacting {siteConfig.name}. We will reach out shortly to confirm your measurement timing and discuss material choices.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-4 bg-[#161B22] hover:bg-[#1F2933] text-[#FFFFFF] text-xs font-bold px-6 py-3 rounded-full cursor-pointer transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6" noValidate>
                {status === "error" && (
                  <div
                    className="p-4 bg-red-50 border border-red-200 text-red-900 rounded-xl text-xs space-y-3"
                    role="alert"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="w-5 h-5 shrink-0 text-red-700 mt-0.5" />
                      <div className="space-y-1">
                        <p className="font-bold text-red-900">
                          Online form submission is currently unavailable. Please call or WhatsApp us.
                        </p>
                        <p className="text-red-800">
                          Reach {siteConfig.shortName} directly at {siteConfig.phoneDisplay} for an immediate site measurement slot.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      <a
                        href={siteConfig.telHref}
                        onClick={() => trackPhoneClick("contact_form_fallback")}
                        className="inline-flex items-center gap-1.5 bg-[#8BC34A] hover:bg-[#7CB342] text-[#161B22] font-extrabold px-4 py-2 rounded-lg text-xs transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Call {siteConfig.phoneDisplay}</span>
                      </a>
                      <a
                        href={getWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackWhatsAppClick("contact_form_fallback")}
                        className="inline-flex items-center gap-1.5 bg-[#25D366] hover:bg-[#20bd5a] text-[#161B22] font-extrabold px-4 py-2 rounded-lg text-xs transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>WhatsApp Us</span>
                      </a>
                    </div>
                  </div>
                )}

                <input
                  type="text"
                  autoComplete="off"
                  {...register("botfield")}
                  className="hidden"
                  tabIndex={-1}
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-xs font-bold text-[#161B22] tracking-wide">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      placeholder="e.g. Suresh Babu"
                      aria-required="true"
                      aria-invalid={errors.name ? "true" : "false"}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      {...register("name")}
                      className={`w-full bg-[#FAFAFA] border px-4 py-3 rounded-xl text-sm text-[#1F2933] focus:outline-hidden focus:ring-2 focus:ring-[#8BC34A]/50 transition-all ${
                        errors.name ? "border-red-500" : "border-[#E5E7EB] focus:border-[#8BC34A]"
                      }`}
                    />
                    {errors.name && (
                      <span id="name-error" className="text-[11px] text-red-700 font-semibold" role="alert">
                        {errors.name.message}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="phone" className="text-xs font-bold text-[#161B22] tracking-wide">
                      Mobile Number (Call / WhatsApp) *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      placeholder="10-digit mobile number"
                      aria-required="true"
                      aria-invalid={errors.phone ? "true" : "false"}
                      aria-describedby={errors.phone ? "phone-error" : undefined}
                      {...register("phone")}
                      className={`w-full bg-[#FAFAFA] border px-4 py-3 rounded-xl text-sm text-[#1F2933] focus:outline-hidden focus:ring-2 focus:ring-[#8BC34A]/50 transition-all ${
                        errors.phone ? "border-red-500" : "border-[#E5E7EB] focus:border-[#8BC34A]"
                      }`}
                    />
                    {errors.phone && (
                      <span id="phone-error" className="text-[11px] text-red-700 font-semibold" role="alert">
                        {errors.phone.message}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="location" className="text-xs font-bold text-[#161B22] tracking-wide">
                      Locality / Apartment Area *
                    </label>
                    <input
                      type="text"
                      id="location"
                      placeholder="e.g. Benz Circle, Kanuru, Poranki..."
                      aria-required="true"
                      aria-invalid={errors.location ? "true" : "false"}
                      aria-describedby={errors.location ? "location-error" : undefined}
                      {...register("location")}
                      className={`w-full bg-[#FAFAFA] border px-4 py-3 rounded-xl text-sm text-[#1F2933] focus:outline-hidden focus:ring-2 focus:ring-[#8BC34A]/50 transition-all ${
                        errors.location ? "border-red-500" : "border-[#E5E7EB] focus:border-[#8BC34A]"
                      }`}
                    />
                    {errors.location && (
                      <span id="location-error" className="text-[11px] text-red-700 font-semibold" role="alert">
                        {errors.location.message}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="service" className="text-xs font-bold text-[#161B22] tracking-wide">
                      Required Service *
                    </label>
                    <div className="relative">
                      <select
                        id="service"
                        aria-required="true"
                        aria-invalid={errors.service ? "true" : "false"}
                        aria-describedby={errors.service ? "service-error" : undefined}
                        {...register("service")}
                        className={`w-full bg-[#FAFAFA] border px-4 py-3 rounded-xl text-sm text-[#1F2933] focus:outline-hidden focus:ring-2 focus:ring-[#8BC34A]/50 transition-all appearance-none cursor-pointer ${
                          errors.service ? "border-red-500" : "border-[#E5E7EB] focus:border-[#8BC34A]"
                        }`}
                      >
                        <option value="">-- Select Installation --</option>
                        {servicesList.map((item) => (
                          <option key={item.slug} value={item.slug}>
                            {item.name}
                          </option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-[#4B5563]">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                          <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                        </svg>
                      </div>
                    </div>
                    {errors.service && (
                      <span id="service-error" className="text-[11px] text-red-700 font-semibold" role="alert">
                        {errors.service.message}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-xs font-bold text-[#161B22] tracking-wide">
                    Notes or Opening Count (Optional)
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Mention balcony count, window openings, or preferred visit time"
                    {...register("message")}
                    className="w-full bg-[#FAFAFA] border border-[#E5E7EB] focus:border-[#8BC34A] px-4 py-3 rounded-xl text-sm text-[#1F2933] focus:outline-hidden focus:ring-2 focus:ring-[#8BC34A]/50 transition-all resize-y"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full bg-[#8BC34A] hover:bg-[#7CB342] text-[#161B22] font-extrabold py-4 rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-sm focus:outline-hidden focus:ring-2 focus:ring-[#161B22] focus:ring-offset-2"
                >
                  {status === "loading" ? (
                    <>
                      <div className="w-5 h-5 border-2 border-[#161B22] border-t-transparent rounded-full animate-spin" aria-hidden="true"></div>
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Book Site Measurement</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
