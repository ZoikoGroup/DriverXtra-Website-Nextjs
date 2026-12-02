"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { container } from "@/components/ui/SectionTitle";

type ReviewAServiceYouveHadSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  promptText?: ReactNode;
  ctaLabel?: string;
  ctaHref?: string;
  onSignInToReview?: () => void;
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
};

export default function ReviewAServiceYouveHadSection({
  id = "review-a-service-youve-had",
  eyebrow = "Write a review",
  title = "Review a service you've had",
  description = "Only completed, confirmed services can be reviewed. Submitting isn't the same as publishing.",
  promptText = "Sign in to see services you can review. Reading reviews doesn't need an account.",
  ctaLabel = "Sign in to review",
  ctaHref = "#sign-in-to-review",
  onSignInToReview,
  imageSrc = "/images/reviews/2.png",
  imageAlt = "Classic dark car inside workshop bay with open door and glowing taillight",
  className = "bg-white",
}: ReviewAServiceYouveHadSectionProps) {
  return (
    <section id={id} className={`scroll-mt-28 py-16 md:py-20 ${className}`}>
      <div className={container}>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Eyebrow, Title, Description & Sign-In Prompt */}
          <Reveal delay={45} className="lg:col-span-6">
            <div className="max-w-lg">
              <SectionTitle
                eyebrow={eyebrow}
                title={title}
                description={description}
              />

              {promptText && (
                <p className="mt-10 text-xs leading-relaxed text-slate-500 sm:mt-12">
                  {promptText}
                </p>
              )}

              {ctaLabel && (
                <div className="mt-3.5">
                  {onSignInToReview ? (
                    <button
                      type="button"
                      onClick={onSignInToReview}
                      className="rounded-full bg-[#F5B400] px-5 py-2.5 text-xs font-extrabold text-ink shadow-2xs transition-colors hover:bg-[#e0a400]"
                    >
                      {ctaLabel}
                    </button>
                  ) : (
                    <a
                      href={ctaHref}
                      className="inline-block rounded-full bg-[#F5B400] px-5 py-2.5 text-xs font-extrabold text-ink shadow-2xs transition-colors hover:bg-[#e0a400]"
                    >
                      {ctaLabel}
                    </a>
                  )}
                </div>
              )}
            </div>
          </Reveal>

          {/* Right Column: Edge-to-Edge Zero-Padding Workshop Visual */}
          <Reveal direction="zoom" delay={110} className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl bg-slate-900 p-0 m-0 shadow-xs">
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-full w-full object-cover p-0 m-0"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
