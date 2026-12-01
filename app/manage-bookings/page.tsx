import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import { container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import { faqs, img } from "@/components/manage-bookings/data";

export const metadata: Metadata = {
  title: "Manage Bookings — DriverXtra",
  description: "Review requests, confirm times and keep customers updated. For provider staff.",
};

export default function ManageBookingsPage() {
  return (
    <>
      <section className="bg-navy py-10 text-white md:py-12">
        <div className={container}>
          <Reveal>
            <h1 className="text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl">Manage Bookings</h1>
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-slate-300 sm:text-base">
              Review requests, confirm times and keep customers updated. For provider staff.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="sign-in" className="bg-white py-12 md:py-16">
        <div className={`${container} grid items-center gap-10 lg:grid-cols-2`}>
          <Reveal>
            <h2 className="text-xl font-bold text-ink">Sign in to manage bookings</h2>
            <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-slate-700">
              Booking records are private to your organization and branch. Nothing is shown until you sign in.
            </p>
            <Link
              href="/sign-in"
              className="mt-3 inline-flex h-11 items-center rounded-full bg-brand px-5 text-sm font-bold text-ink transition-all hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-lg"
            >
              Sign in as provider staff
            </Link>
            <p className="mt-3 text-[12px] text-slate-500">
              Not a provider yet?{" "}
              <Link
                href={hrefFor("Become a Service Provider")}
                className="underline underline-offset-2 transition-colors hover:text-gold"
              >
                Become a service provider
              </Link>
              .
            </p>
          </Reveal>

          <Reveal direction="zoom" delay={150}>
            <div className="group relative aspect-[602/377] overflow-hidden rounded-2xl bg-slate-200">
              <Image
                src={img("red-estate-mountain-road.webp")}
                alt="A red estate car on a wet mountain road at sunset"
                fill
                priority
                sizes="(min-width: 1024px) 600px, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <FaqSection id="manage-bookings-faqs" eyebrow="FAQ" title="Manage Bookings questions" faqs={faqs} />
    </>
  );
}
