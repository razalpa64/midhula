"use client";

import { useState } from "react";
import Image from "next/image";
import { BRAND_INFO, buildWhatsAppUrl } from "@/data/farmData";
import {
  ArrowUpRightIcon,
  ExternalLinkIcon,
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from "./Icons";

const ENQUIRY_TOPICS = [
  "Live Fish Availability & Prices",
  "Kerala / All-India Courier Enquiry",
  "Moina Culture & Artemia Feeds",
  "Visiting the Farm in Thrissur",
] as const;

export function ContactFooter() {
  const [selectedTopic, setSelectedTopic] = useState<string>(ENQUIRY_TOPICS[0]);
  const [note, setNote] = useState("");

  const customMessage = note.trim()
    ? `Hello Midhula Farm Hut, I would like to enquire about: ${selectedTopic}.\n\nDetails: ${note.trim()}`
    : `Hello Midhula Farm Hut, I would like to enquire about: ${selectedTopic}. Could you please share more details?`;

  const customWhatsappUrl = buildWhatsAppUrl(customMessage);

  return (
    <footer
      id="contact"
      className="scroll-mt-20 px-3 pb-4 pt-4 sm:px-6 sm:pb-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1380px] overflow-hidden rounded-[26px] bg-[#0b0d0c] px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-12 text-[#f4f5f2] sm:rounded-[36px] sm:px-10 sm:pb-8 sm:pt-16 lg:px-16">
        {/* Monumental Footer Headline */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-9 lg:flex-row lg:items-end lg:pb-10">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#d0ff71] sm:text-[11px]">
              Contact &amp; Visit
            </p>
            <h2 className="mt-2 text-[clamp(2.4rem,5.5vw,4.8rem)] font-medium leading-[0.95] tracking-[-0.045em] text-white">
              Let&apos;s talk{" "}
              <span className="font-serif italic font-normal text-[#d0ff71]">
                live fish
              </span>
            </h2>
          </div>

          <a
            href={BRAND_INFO.defaultWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="MESSAGE"
            className="group inline-flex min-h-[52px] w-full items-center justify-between gap-4 rounded-full bg-[#d0ff71] pl-6 pr-2 text-sm font-semibold text-[#0b0d0c] transition-colors hover:bg-[#befa45] sm:min-h-[56px] sm:w-fit sm:text-base"
          >
            <span>Start WhatsApp Chat</span>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0b0d0c] text-[#d0ff71] transition-transform duration-500 ease-shape group-hover:rotate-45 sm:h-11 sm:w-11">
              <ArrowUpRightIcon className="h-5 w-5" />
            </span>
          </a>
        </div>

        {/* Main Footer Grid */}
        <div className="grid gap-10 pt-10 lg:grid-cols-12">
          {/* Left: Farm Identity & Verified Contact Details */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-4">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-white/15 bg-[#141715]">
                <Image
                  src="/images/brand/logo-transparent.png"
                  alt="Midhula Farm Hut logo"
                  fill
                  loading="lazy"
                  sizes="56px"
                  className="object-contain p-0.5"
                />
              </div>
              <div>
                <p className="text-2xl font-medium tracking-[-0.03em] text-white">
                  {BRAND_INFO.name}
                </p>
                <p className="font-mono text-[11px] uppercase tracking-wider text-white/55">
                  {BRAND_INFO.tagline}
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/80 sm:text-base">
              Ornamental fish breeding farm in Thrissur, Kerala — sharing fish
              varieties, natural live feeds, and practical care with aquarium
              lovers across India.
            </p>

            {/* Verified Contact List */}
            <dl className="mt-8 space-y-5 text-sm">
              <div className="flex items-start gap-3.5">
                <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#d0ff71]" />
                <div>
                  <dt className="font-mono text-xs uppercase tracking-[0.12em] text-white/75">
                    Farm Address
                  </dt>
                  <dd className="mt-1 leading-relaxed text-white/90">
                    {BRAND_INFO.address}
                  </dd>
                  <div className="mt-2 flex flex-wrap gap-4">
                    <a
                      href={BRAND_INFO.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-[#d0ff71] hover:underline"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLinkIcon className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={BRAND_INFO.googleBusinessUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-white/80 hover:text-white hover:underline"
                    >
                      <span>Google Business Profile</span>
                      <ExternalLinkIcon className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <PhoneIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#d0ff71]" />
                <div>
                  <dt className="font-mono text-xs uppercase tracking-[0.12em] text-white/75">
                    Phone &amp; WhatsApp
                  </dt>
                  <dd className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                    <a
                      href={BRAND_INFO.primaryPhoneHref}
                      className="font-mono text-base font-semibold text-white transition-colors hover:text-[#d0ff71]"
                    >
                      {BRAND_INFO.primaryPhoneDisplay}
                    </a>
                    <span className="text-white/25" aria-hidden="true">
                      /
                    </span>
                    <a
                      href={BRAND_INFO.secondaryPhoneHref}
                      className="font-mono text-sm text-white/80 transition-colors hover:text-[#d0ff71]"
                    >
                      {BRAND_INFO.secondaryPhoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MailIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#d0ff71]" />
                <div>
                  <dt className="font-mono text-xs uppercase tracking-[0.12em] text-white/75">
                    Email
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={BRAND_INFO.emailHref}
                      className="text-white/90 transition-colors hover:text-[#d0ff71]"
                    >
                      {BRAND_INFO.email}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            {/* Social Links — Clean 2x2 grid on mobile */}
            <div className="mt-7 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap">
              <a
                href={BRAND_INFO.social.youtube.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-all hover:border-[#d0ff71] hover:bg-[#d0ff71] hover:text-[#0b0d0c] sm:justify-start"
              >
                <YouTubeIcon className="h-4 w-4" />
                <span>YouTube</span>
              </a>
              <a
                href={BRAND_INFO.social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-all hover:border-[#d0ff71] hover:bg-[#d0ff71] hover:text-[#0b0d0c] sm:justify-start"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>Instagram</span>
              </a>
              <a
                href={BRAND_INFO.social.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-all hover:border-[#d0ff71] hover:bg-[#d0ff71] hover:text-[#0b0d0c] sm:justify-start"
              >
                <FacebookIcon className="h-4 w-4" />
                <span>Facebook</span>
              </a>
              <a
                href={BRAND_INFO.social.youtubeShorts.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-all hover:border-[#d0ff71] hover:bg-[#d0ff71] hover:text-[#0b0d0c] sm:justify-start"
              >
                <YouTubeIcon className="h-4 w-4" />
                <span>Shorts</span>
              </a>
            </div>
          </div>

          {/* Right: Direct WhatsApp Enquiry Card */}
          <div className="lg:col-span-6">
            <div className="rounded-[28px] border border-white/10 bg-[#141715] p-6 sm:p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#d0ff71]">
                Quick Enquiry
              </p>
              <h3 className="mt-2 text-2xl font-medium tracking-[-0.03em] text-white sm:text-3xl">
                Send a Direct WhatsApp Message
              </h3>
              <p className="mt-2 text-sm text-white/70">
                Select what you&apos;re looking for and open WhatsApp with a
                pre-filled message to {BRAND_INFO.primaryPhoneDisplay}.
              </p>

              {/* Topic Selector */}
              <div className="mt-6">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white/75">
                  Enquiry Topic
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {ENQUIRY_TOPICS.map((topic) => {
                    const active = selectedTopic === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedTopic(topic)}
                        className={`min-h-[44px] rounded-full border px-4 py-2 text-xs font-medium transition-all duration-300 ${
                          active
                            ? "border-[#d0ff71] bg-[#d0ff71] text-[#0b0d0c] font-semibold"
                            : "border-white/20 bg-white/5 text-white/85 hover:border-white/40 hover:text-white"
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Details Input */}
              <div className="mt-5">
                <label
                  htmlFor="footer-enquiry-note"
                  className="block font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white/75"
                >
                  Species, Quantity or City (Optional)
                </label>
                <textarea
                  id="footer-enquiry-note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. Looking for Fancy Guppies and Moina culture — delivery to Thrissur / Kochi"
                  className="mt-2 w-full resize-none rounded-2xl border border-white/20 bg-[#0b0d0c] px-4 py-3 text-sm text-white placeholder:text-white/50 focus:border-[#d0ff71] focus:outline-none"
                />
              </div>

              <div className="mt-6 grid grid-cols-2 gap-2.5 sm:flex sm:flex-row sm:gap-3">
                <a
                  href={customWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#d0ff71] px-4 py-3 text-sm font-semibold text-[#0b0d0c] transition-colors hover:bg-[#befa45] sm:flex-1 sm:px-6"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={BRAND_INFO.primaryPhoneHref}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15 sm:px-5"
                >
                  <PhoneIcon className="h-4 w-4 shrink-0" />
                  <span>Call Farm</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Monumental Subtle Footer Wordmark */}
        <div
          aria-hidden="true"
          className="mt-10 select-none overflow-hidden border-t border-white/10 pt-6 text-center"
        >
          <p className="whitespace-nowrap text-[clamp(1.9rem,9.2vw,8.4rem)] font-semibold leading-[0.9] tracking-[-0.05em] text-white/[0.06]">
            Midhula Farm Hut
          </p>
        </div>

        {/* Bottom Copyright & Navigation Strip */}
        <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-5 text-xs text-white/75 sm:flex-row sm:items-center">
          <p>
            Midhula Farm Hut · Nooluvally, Chembuchira, Thrissur – 680684,
            Kerala · Founder{" "}
            <a
              href={BRAND_INFO.founderInstagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/90 underline-offset-2 hover:text-[#d0ff71] hover:underline"
            >
              {BRAND_INFO.founderHandle}
            </a>
          </p>

          <div className="flex flex-wrap gap-5">
            <a href="#home" className="transition-colors hover:text-[#d0ff71]">
              Home
            </a>
            <a
              href="#collection"
              className="transition-colors hover:text-[#d0ff71]"
            >
              Collection
            </a>
            <a
              href="#our-farm"
              className="transition-colors hover:text-[#d0ff71]"
            >
              Our Farm
            </a>
            <a
              href="#guides"
              className="transition-colors hover:text-[#d0ff71]"
            >
              Guides
            </a>
            <a
              href="#community"
              className="transition-colors hover:text-[#d0ff71]"
            >
              Community
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
