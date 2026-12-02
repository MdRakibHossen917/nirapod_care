"use client";
import React from "react";
import { MapPin, ArrowUp, Download } from "lucide-react";
import { FooterBackgroundGradient, TextHoverEffect } from "@/components/ui/hover-footer";

const FOOTER_LINK_SECTIONS = [
  {
    title: "Explore Nirapod",
    links: [
      { label: "Our Services", href: "#Feature", pulse: false },
      { label: "Why Nirapod", href: "#why-nirapod", pulse: false },
      { label: "Care Process", href: "#care-process", pulse: false },
      { label: "The Nirapod App", href: "#nirapod-app", pulse: false },
    ],
  },
  {
    title: "Helpful Links",
    links: [
      { label: "FAQs", href: "#FAQs", pulse: false },
      { label: "Family Stories", href: "#family-stories", pulse: false },
      { label: "Download App", href: "#download-app", pulse: true },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      aria-label="Site footer"
      className="footer relative m-0 w-full overflow-hidden bg-[#E9FAF5] p-0"
    >
      <div className="relative z-20 mx-auto box-border w-full px-[var(--content-gutter)] pt-[32px] pb-[3px] sm:pt-[38px] lg:px-[clamp(32px,6.75vw,130px)] lg:pt-[42px]">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-8 lg:grid-cols-[1.35fr_1fr_1fr_0.9fr] lg:gap-10">
          {/* Brand section */}
          <div className="flex flex-col items-start space-y-3.5">
            <a
              href="#home"
              aria-label="Nirapodcare Home"
              className="inline-block rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006D64]"
            >
              <img
                src="/assets/brand/nirapodcare-logo.png"
                loading="lazy"
                width={890}
                height={480}
                alt="Nirapodcare"
                className="h-auto w-32 object-contain"
              />
            </a>
            <p className="max-w-[300px] text-[14.5px] font-normal leading-relaxed text-[#355B57]">
              Helping families arrange trusted care for their loved ones in Bangladesh, wherever life takes them.
            </p>
            <a
              href="#download-app"
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#008679] to-[#00665E] px-5 text-[14px] font-semibold text-white shadow-[0_8px_20px_rgba(0,102,94,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006D64]"
            >
              <Download size={16} aria-hidden="true" />
              <span>Download App</span>
            </a>
          </div>

          {/* Footer link sections */}
          {FOOTER_LINK_SECTIONS.map((section) => (
            <nav key={section.title} aria-label={section.title}>
              <h2 className="mb-4 text-[17px] font-semibold tracking-[-0.01em] text-[#07534F]">
                {section.title}
              </h2>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="relative inline-flex items-center text-[15px] font-normal text-[#355B57] transition-colors duration-200 hover:text-[#008F82] focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006D64]"
                    >
                      <span>{link.label}</span>
                      {link.pulse && (
                        <span
                          aria-hidden="true"
                          className="ml-2 inline-block h-2 w-2 rounded-full bg-[#008F82] animate-pulse"
                        />
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Location section */}
          <div>
            <h2 className="mb-4 text-[17px] font-semibold tracking-[-0.01em] text-[#07534F]">
              Location
            </h2>
            <div className="flex items-center gap-2.5 text-[15px] text-[#355B57]">
              <MapPin size={18} className="shrink-0 text-[#006D64]" aria-hidden="true" />
              <span>Bangladesh</span>
            </div>
          </div>
        </div>

        <hr className="mt-[24px] mb-[16px] border-0 border-t border-[#006D64]/15 md:mt-[28px] md:mb-[18px]" />

        {/* Footer bottom */}
        <div className="flex w-full flex-row items-center justify-between gap-3 text-[13.5px] font-normal text-[#426761]">
          <p className="min-w-0 text-left font-normal">
            &copy; {year} Nirapod. All rights reserved.
          </p>

          <button
            type="button"
            data-np-scroll-top="true"
            aria-label="Back to top"
            className="group inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border-0 bg-transparent p-0.5 text-[13.5px] font-semibold text-[#006D64] transition-colors duration-200 hover:text-[#008F82] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006D64]"
          >
            <span className="hidden md:inline">Back to top</span>
            <span
              aria-hidden="true"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#006D64] text-white shadow-[0_6px_14px_rgba(0,109,100,0.22)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:bg-[#008F82]"
            >
              <ArrowUp size={16} />
            </span>
          </button>
        </div>

        {/* Interactive TextHoverEffect aligned to inner container edges */}
        <div className="relative z-10 mt-[14px] mb-0 w-full pb-0 md:mt-[18px]">
          <TextHoverEffect text="NIRAPODCARE" />
        </div>
      </div>

      <FooterBackgroundGradient />
    </footer>
  );
}

export default Footer;
