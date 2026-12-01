import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqSection from "@/components/ui/FaqSection";
import Reveal from "@/components/ui/Reveal";
import SectionTitle, { Eyebrow, container } from "@/components/ui/SectionTitle";
import { hrefFor } from "@/lib/navigation";
import { categoryGroups, faqs, type Category } from "@/components/by-service-category/data";

export const metadata: Metadata = {
  title: "Browse Services by Category — DriverXtra",
  description: "Choose the work you need, then compare provider information and service terms.",
};

function CategoryCard({ name, text, image, alt }: Category) {
  const href = hrefFor(name);
  const body = (
    <>
      <div className="relative aspect-[235/147] overflow-hidden">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
      </div>
      <div className="p-3.5">
        <h3 className="text-[13px] font-bold text-ink transition-colors group-hover:text-gold">{name}</h3>
        <p className="mt-1.5 text-[12px] leading-relaxed text-slate-600">{text}</p>
      </div>
    </>
  );
  const card =
    "group block h-full overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-500 hover:-translate-y-1.5 hover:border-brand/60 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]";

  // Categories without their own page yet render as plain cards rather than dead links.
  return href === "#" ? (
    <div className={card}>{body}</div>
  ) : (
    <Link href={href} className={`${card} focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none`}>
      {body}
    </Link>
  );
}

export default function BrowseByServiceCategoryPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute -top-24 right-1/3 h-72 w-72 rounded-full bg-brand/10 blur-3xl" />
        <div className={`${container} relative grid items-center gap-10 py-14 lg:grid-cols-[1.3fr_1fr] lg:py-16`}>
          <div>
            <Reveal>
              <Eyebrow dark>
                <span className="text-xs uppercase">
                  <Link href={hrefFor("Maintenance & Repair")} className="transition-colors hover:text-white">
                    Services
                  </Link>{" "}
                  / Find providers
                </span>
              </Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl">Browse Services by Category</h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">Choose the work you need, then compare provider information and service terms.</p>
            </Reveal>
          </div>
          <Reveal direction="left" delay={200}>
            <div className="group relative aspect-[422/264] overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
              <Image
                src="/images/by-service-category/hero-car-coastal-road.webp"
                alt="A silver sports car on a coastal road at sunset"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="categories" className="scroll-mt-28 bg-white py-16">
        <div className={container}>
          <Reveal>
            <h2 className="text-3xl leading-tight font-extrabold tracking-tight text-ink">Service categories</h2>
          </Reveal>
          {categoryGroups.map((group) => (
            <div key={group.title} className="mt-6">
              <Reveal>
                <h3 className="text-[15px] font-bold text-ink">{group.title}</h3>
              </Reveal>
              <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {group.categories.map((c, i) => (
                  <Reveal as="li" key={c.name} delay={i * 80} className="h-full">
                    <CategoryCard {...c} />
                  </Reveal>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <FaqSection id="category-faqs" eyebrow="FAQ" title="Browsing by category" faqs={faqs} />
    </>
  );
}
