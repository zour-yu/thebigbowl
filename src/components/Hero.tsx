import Image from "next/image";
import { ArrowRight, MapPin, ShieldCheck, Star } from "lucide-react";
import { RESTAURANT_INFO } from "@/data/restaurant";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-14 lg:pb-28">
      {/* Subtle warm plaster wash in background */}
      <div
        className="pointer-events-none absolute -top-28 right-0 h-[520px] w-[520px] rounded-full bg-plaster/45 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 -left-24 h-[340px] w-[340px] rounded-full bg-herb-soft/70 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left copy */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-border-warm bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-navy shadow-2xs">
            <MapPin className="h-3.5 w-3.5 text-herb" />
            <span>54 Preston St, Brighton</span>
            <span className="text-border-warm">•</span>
            <span className="text-herb">Family-Run</span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-navy sm:text-5xl lg:text-[3.65rem]">
            Family recipes,{" "}
            <span className="italic font-normal text-wood">served by</span>{" "}
            the bowl.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Welcome to <strong className="font-semibold text-ink">The Big Bowl</strong> —
            a family-run Vietnamese kitchen led by{" "}
            <strong className="font-semibold text-ink">
              {RESTAURANT_INFO.owners}
            </strong>
            , bringing fragrant pho, fresh summer rolls and comforting curries
            passed down through generations to the heart of Brighton.
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href="#menu"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-semibold text-cream shadow-sm transition-all hover:bg-navy-soft hover:-translate-y-0.5"
            >
              Explore Lunch Menu
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-navy/20 bg-white/85 px-7 py-3.5 text-sm font-semibold text-navy transition-all hover:border-navy/45 hover:bg-plaster-light"
            >
              Send an Enquiry
            </a>
          </div>

          {/* Trust bar */}
          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-border-warm pt-6">
            <a
              href={RESTAURANT_INFO.links.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-plaster/70 text-navy">
                <Star className="h-5 w-5 fill-amber-500 text-amber-500" />
              </div>
              <div>
                <p className="text-sm font-bold text-navy group-hover:underline">
                  {RESTAURANT_INFO.rating.score} / 5 on Google
                </p>
                <p className="text-xs text-muted">
                  From {RESTAURANT_INFO.rating.label}
                </p>
              </div>
            </a>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-herb-soft text-herb">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-navy">
                  Hygiene Rating {RESTAURANT_INFO.hygieneRating}/5
                </p>
                <p className="text-xs text-muted">Very Good · Displayed in-store</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right visual */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-lg lg:max-w-none">
            <div className="relative aspect-[4/4.3] overflow-hidden rounded-[2rem] border-4 border-white bg-plaster-light shadow-[0_24px_60px_-20px_rgba(22,41,61,0.28)]">
              <Image
                src="/images/hero-spread.png"
                alt="Freshly served bowls of Vietnamese pho, curry with rice, and hand-rolled summer rolls with dipping sauces at The Big Bowl Brighton"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-navy-deep/55 via-navy-deep/15 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                <div className="rounded-2xl bg-cream/95 px-4 py-2.5 backdrop-blur-sm shadow-sm">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-herb">
                    Friday Lunch Special
                  </p>
                  <p className="font-display text-sm font-semibold text-navy sm:text-base">
                    Starters £3.50 · Mains £10.00
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative stamp card */}
            <div className="mt-4 flex items-center justify-between rounded-2xl border border-border-warm bg-plaster px-5 py-3.5 shadow-sm lg:absolute lg:-left-7 lg:bottom-20 lg:mt-0 lg:block lg:max-w-[180px]">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-navy/75">
                Every Friday
              </p>
              <p className="font-display text-base font-semibold text-navy lg:mt-0.5">
                12:00 – 2:00 PM
              </p>
              <p className="hidden text-xs text-navy/75 lg:mt-1 lg:block">
                Fresh herbs, hot broth & summer rolls.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
