"use client";

import { useState } from "react";
import Image from "next/image";
import { BRAND_INFO, buildWhatsAppUrl } from "@/data/farmData";
import {
  ExternalLinkIcon,
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from "./Icons";
import { WaterWaveDivider } from "./WaterWaveDivider";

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
      className="scroll-mt-20 bg-teal-abyss text-white"
    >
      <WaterWaveDivider fillClassName="fill-teal-abyss" className="bg-cream" />

      <div className="mx-auto max-w-7xl px-4 pb-12 pt-14 sm:px-6 sm:pt-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left: Farm Identity & Verified Contact Details */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-4">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-white/20 bg-teal-deep">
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
                <p className="text-xs font-mono uppercase tracking-widest text-[#F7B9A6]">
                  Contact &amp; Visit
                </p>
                <h2 className="font-serif text-3xl font-semibold text-white">
                  {BRAND_INFO.name}
                </h2>
              </div>
            </div>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-cream/85 sm:text-base">
              Ornamental &amp; edible fish breeding farm in Thrissur, Kerala —
              sharing fish varieties, natural live feeds, and practical care
              with aquarium lovers across India.
            </p>

            {/* Verified Contact List */}
            <dl className="mt-8 space-y-4 text-sm">
              <div className="flex items-start gap-3.5">
                <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-coral" />
                <div>
                  <dt className="text-xs font-mono uppercase tracking-wider text-cream/65">
                    Farm Address
                  </dt>
                  <dd className="mt-1 text-cream/95 leading-relaxed">
                    {BRAND_INFO.address}
                  </dd>
                  <div className="mt-2 flex flex-wrap gap-3">
                    <a
                      href={BRAND_INFO.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F7B9A6] hover:underline"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLinkIcon className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={BRAND_INFO.googleBusinessUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-cream/80 hover:text-white hover:underline"
                    >
                      <span>Google Business Profile</span>
                      <ExternalLinkIcon className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <PhoneIcon className="mt-0.5 h-5 w-5 shrink-0 text-coral" />
                <div>
                  <dt className="text-xs font-mono uppercase tracking-wider text-cream/65">
                    Phone &amp; WhatsApp
                  </dt>
                  <dd className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                    <a
                      href={BRAND_INFO.primaryPhoneHref}
                      className="font-mono text-base font-semibold text-white hover:text-[#F7B9A6]"
                    >
                      {BRAND_INFO.primaryPhoneDisplay}
                    </a>
                    <span className="text-white/30" aria-hidden="true">
                      /
                    </span>
                    <a
                      href={BRAND_INFO.secondaryPhoneHref}
                      className="font-mono text-sm text-cream/85 hover:text-white"
                    >
                      {BRAND_INFO.secondaryPhoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MailIcon className="mt-0.5 h-5 w-5 shrink-0 text-coral" />
                <div>
                  <dt className="text-xs font-mono uppercase tracking-wider text-cream/65">
                    Email
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={BRAND_INFO.emailHref}
                      className="text-cream/95 hover:text-[#F7B9A6]"
                    >
                      {BRAND_INFO.email}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            {/* Social Links */}
            <div className="mt-8 flex flex-wrap gap-2.5">
              <a
                href={BRAND_INFO.social.youtube.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/15"
              >
                <YouTubeIcon className="h-4 w-4 text-coral" />
                <span>YouTube</span>
              </a>
              <a
                href={BRAND_INFO.social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/15"
              >
                <InstagramIcon className="h-4 w-4 text-[#F7B9A6]" />
                <span>Instagram</span>
              </a>
              <a
                href={BRAND_INFO.social.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/15"
              >
                <FacebookIcon className="h-4 w-4 text-[#93c5fd]" />
                <span>Facebook</span>
              </a>
              <a
                href={BRAND_INFO.social.youtubeShorts.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/15"
              >
                <YouTubeIcon className="h-4 w-4 text-cream/80" />
                <span>Shorts</span>
              </a>
            </div>
          </div>

          {/* Right: Direct WhatsApp Enquiry Card */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-white/15 bg-teal-deep/85 p-6 shadow-2xl sm:p-8">
              <p className="text-xs font-mono uppercase tracking-widest text-[#6ee7b7]">
                Quick Enquiry
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-white">
                Send a Direct WhatsApp Message
              </h3>
              <p className="mt-2 text-sm text-cream/80">
                Select what you&apos;re looking for and open WhatsApp with a
                pre-filled message to {BRAND_INFO.primaryPhoneDisplay}.
              </p>

              {/* Topic Selector */}
              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-cream/70">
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
                        className={`min-h-[40px] rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                          active
                            ? "border-coral bg-coral text-white"
                            : "border-white/20 bg-white/5 text-cream/85 hover:bg-white/10"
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
                  className="block text-xs font-semibold uppercase tracking-wider text-cream/70"
                >
                  Species, Quantity or City (Optional)
                </label>
                <textarea
                  id="footer-enquiry-note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. Looking for Fancy Guppies and Moina culture — delivery to Thrissur / Kochi"
                  className="mt-2 w-full rounded-2xl border border-white/20 bg-teal-abyss/85 px-4 py-3 text-sm text-white placeholder:text-cream/45 focus:border-coral focus:outline-none"
                />
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={customWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-whatsapp-hover"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Enquire on WhatsApp</span>
                </a>

                <a
                  href={BRAND_INFO.primaryPhoneHref}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15"
                >
                  <PhoneIcon className="h-4 w-4" />
                  <span>Call Farm</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Navigation Strip */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-cream/65 sm:flex-row sm:items-center">
          <p>
            Midhula Farm Hut · Nooluvally, Chembuchira, Thrissur – 680684,
            Kerala · Founder{" "}
            <a
              href={BRAND_INFO.founderInstagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream/90 underline-offset-2 hover:underline"
            >
              {BRAND_INFO.founderHandle}
            </a>
          </p>

          <div className="flex flex-wrap gap-5">
            <a href="#home" className="hover:text-white">
              Home
            </a>
            <a href="#collection" className="hover:text-white">
              Collection
            </a>
            <a href="#our-farm" className="hover:text-white">
              Our Farm
            </a>
            <a href="#guides" className="hover:text-white">
              Guides
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
