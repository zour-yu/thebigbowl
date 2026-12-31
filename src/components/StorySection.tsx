import Image from "next/image";
import { Heart, Instagram, Leaf, Users } from "lucide-react";
import { RESTAURANT_INFO } from "@/data/restaurant";

const PILLARS = [
  {
    icon: Users,
    title: "Family-Run Kitchen",
    body: "Run by Chris and Brandon Vu, keeping the warmth and hospitality of a neighbourhood family table.",
  },
  {
    icon: Heart,
    title: "Recipes Across Generations",
    body: "Traditional Vietnamese dishes crafted from recipes passed down through generations of their family.",
  },
  {
    icon: Leaf,
    title: "Fresh & Inclusive",
    body: "Fresh herbs, bright dipping sauces, and clearly marked vegetarian and vegan-friendly options across the menu.",
  },
];

export function StorySection() {
  return (
    <section id="story" className="relative bg-cream py-20 sm:py-28 scroll-mt-16">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* Image side */}
        <div className="relative lg:col-span-5">
          <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] border-4 border-white bg-plaster-light shadow-[0_24px_60px_-24px_rgba(22,41,61,0.28)]">
            <Image
              src="/images/interior.png"
              alt="Inside The Big Bowl on Preston Street showing warm plaster walls, hanging ivy, pendant lights and wooden window seating"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-border-warm bg-white px-4 py-2 text-xs font-semibold text-navy shadow-xs lg:absolute lg:-right-6 lg:bottom-8 lg:mt-0">
            <span className="h-2 w-2 rounded-full bg-herb" aria-hidden="true" />
            <span>Preston Street · Brighton</span>
          </div>
        </div>

        {/* Copy side */}
        <div className="lg:col-span-7">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-herb">
            Our Story
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-navy sm:text-4xl lg:text-[2.75rem]">
            From family kitchens to a cosy corner on{" "}
            <span className="italic font-normal text-wood">Preston Street.</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted">
            The Big Bowl is a family-run Vietnamese restaurant led by{" "}
            <strong className="font-semibold text-ink">
              {RESTAURANT_INFO.owners}
            </strong>
            . Every bowl of pho, curry and hand-rolled summer roll draws on
            recipes passed down through generations — served in an intimate,
            relaxed space with warm lighting and window seats overlooking
            Brighton&apos;s Preston Street.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Whether you&apos;re stopping by for a quick Friday lunch bowl or
            bringing friends along for dinner, our goal is simple: honest
            Vietnamese comfort food made with care and shared warmly.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-border-warm bg-white/85 p-5"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-plaster text-navy">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold text-navy">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {pillar.body}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={RESTAURANT_INFO.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-navy/20 bg-plaster-light px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-navy/45 hover:bg-plaster"
            >
              <Instagram className="h-4 w-4 text-wood" />
              <span>{RESTAURANT_INFO.links.instagramHandle}</span>
            </a>
            <span className="font-display text-sm italic text-wood">
              {RESTAURANT_INFO.links.hashtag}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
