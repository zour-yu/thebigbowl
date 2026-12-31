import Link from "next/link";
import { Instagram, Lock, MapPin } from "lucide-react";
import { BowlLogo } from "@/components/BowlLogo";
import { RESTAURANT_INFO } from "@/data/restaurant";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-cream">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3 text-white">
              <BowlLogo
                className="h-10 w-10"
                bowlColor="#3DA35D"
                strokeColor="#FFFFFF"
                steamColor="#F4D8C2"
              />
              <div>
                <span className="block font-display text-xl font-semibold leading-none">
                  The Big Bowl
                </span>
                <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.22em] text-plaster">
                  Vietnamese Cuisine
                </span>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/70">
              Family-run Vietnamese kitchen by {RESTAURANT_INFO.owners}. Recipes
              passed down through generations, served on Preston Street,
              Brighton.
            </p>
            <p className="mt-4 font-display text-sm italic text-plaster">
              {RESTAURANT_INFO.links.hashtag}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-plaster">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/75">
              <li>
                <a href="#menu" className="transition-colors hover:text-white">
                  Friday Lunch Menu
                </a>
              </li>
              <li>
                <a href="#story" className="transition-colors hover:text-white">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#visit" className="transition-colors hover:text-white">
                  Visit & Map
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-white">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-plaster">
              Find Us
            </h3>
            <div className="mt-4 space-y-3 text-sm text-cream/75">
              <a
                href={RESTAURANT_INFO.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 transition-colors hover:text-white"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-plaster" />
                <span>{RESTAURANT_INFO.address.full}</span>
              </a>
              <a
                href={RESTAURANT_INFO.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 transition-colors hover:text-white"
              >
                <Instagram className="h-4 w-4 shrink-0 text-plaster" />
                <span>{RESTAURANT_INFO.links.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-cream/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {RESTAURANT_INFO.name}, Brighton. All
            rights reserved.
          </p>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-cream/65 transition-colors hover:text-plaster"
          >
            <Lock className="h-3.5 w-3.5" />
            <span>Staff Enquiries</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
