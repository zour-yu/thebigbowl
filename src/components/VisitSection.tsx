import Image from "next/image";
import {
  ExternalLink,
  Instagram,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Star,
} from "lucide-react";
import { RESTAURANT_INFO } from "@/data/restaurant";

export function VisitSection() {
  return (
    <section
      id="visit"
      className="relative border-y border-border-warm bg-plaster-light/65 py-20 sm:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-herb">
              Find Us in Brighton
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
              Visit The Big Bowl
            </h2>
            <p className="mt-2 text-sm text-muted sm:text-base">
              Spot the deep navy sign with the green bowl on Preston Street —
              just steps from Brighton&apos;s seafront and town centre.
            </p>
          </div>
          <a
            href={RESTAURANT_INFO.links.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-navy-soft sm:self-auto"
          >
            <span>Open in Google Maps</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        {/* Highlights row */}
        <div className="mt-9 grid gap-4 sm:grid-cols-3">
          <a
            href={RESTAURANT_INFO.links.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-border-warm bg-white p-5 transition-all hover:border-navy/30 hover:shadow-xs"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-muted">
                Google Rating
              </span>
              <Star className="h-5 w-5 fill-amber-500 text-amber-500" />
            </div>
            <p className="mt-2 font-display text-3xl font-semibold text-navy tabular-nums">
              {RESTAURANT_INFO.rating.score}
              <span className="text-lg font-normal text-muted"> / 5</span>
            </p>
            <p className="mt-1 text-xs text-muted group-hover:text-navy">
              Based on {RESTAURANT_INFO.rating.label} →
            </p>
          </a>

          <div className="rounded-2xl border border-border-warm bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-muted">
                Address
              </span>
              <MapPin className="h-5 w-5 text-herb" />
            </div>
            <p className="mt-2 font-display text-xl font-semibold leading-snug text-navy">
              {RESTAURANT_INFO.address.street}
            </p>
            <p className="mt-1 text-xs text-muted">
              {RESTAURANT_INFO.address.city} {RESTAURANT_INFO.address.postcode},{" "}
              {RESTAURANT_INFO.address.country}
            </p>
          </div>

          <div className="rounded-2xl border border-border-warm bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-muted">
                Good to Know
              </span>
              <ShieldCheck className="h-5 w-5 text-herb" />
            </div>
            <p className="mt-2 font-display text-xl font-semibold text-navy">
              Food Hygiene Rating {RESTAURANT_INFO.hygieneRating}
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
              <ShoppingBag className="h-3.5 w-3.5 text-herb" />
              <span>Uber Eats partner window sticker in-store</span>
            </p>
          </div>
        </div>

        {/* Storefront + Map grid */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="relative aspect-[4/3.6] overflow-hidden rounded-3xl border-4 border-white bg-navy lg:col-span-5 lg:aspect-auto lg:min-h-[380px]">
            <Image
              src="/images/storefront.png"
              alt="The Big Bowl storefront at 54 Preston Street, Brighton with navy signage, green bowl emblem, and Food Hygiene Rating 5 sticker"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col overflow-hidden rounded-3xl border-4 border-white bg-white shadow-xs lg:col-span-7">
            <div className="relative min-h-[320px] flex-1 bg-plaster-light">
              <iframe
                title="Map showing The Big Bowl at 54 Preston St, Brighton BN1 2HE"
                src={RESTAURANT_INFO.links.googleMapsEmbed}
                className="h-full min-h-[320px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-warm bg-white px-5 py-3.5 text-xs sm:text-sm">
              <span className="font-medium text-ink">
                {RESTAURANT_INFO.address.full}
              </span>
              <a
                href={RESTAURANT_INFO.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-navy hover:text-herb"
              >
                <Instagram className="h-4 w-4" />
                <span>Follow {RESTAURANT_INFO.links.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        <p className="mt-5 text-center text-xs text-muted">
          For today&apos;s exact opening hours and walk-in availability, please check
          our{" "}
          <a
            href={RESTAURANT_INFO.links.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-navy underline decoration-navy/30 underline-offset-2 hover:decoration-navy"
          >
            Google Business Profile
          </a>{" "}
          or send us a message below.
        </p>
      </div>
    </section>
  );
}
