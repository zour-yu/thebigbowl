"use client";

import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import Image from "next/image";
import {
  ArrowUp,
  Clock,
  Eye,
  Leaf,
  Sparkles,
  UtensilsCrossed,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import {
  A_LA_CARTE_CATEGORIES,
  LUNCH_MENU_ITEMS,
  RESTAURANT_INFO,
  SUMMER_ROLL_DIPS,
  type MenuCategory,
} from "@/data/restaurant";

const CATEGORY_TABS: Array<"All" | MenuCategory> = [
  "All",
  "Starters",
  "Pho",
  "Rice Dishes",
  "House Specials",
];

export function MenuSection() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | MenuCategory>("All");
  const [vegOnly, setVegOnly] = useState(false);
  const [isModalMounted, setIsModalMounted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const triggerButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const openRafRef = useRef<number | null>(null);

  const openOriginalMenu = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setIsZoomed(false);
    setShowBackToTop(false);
    setIsModalMounted(true);

    // Double rAF ensures initial closed state paints before transitioning open
    openRafRef.current = window.requestAnimationFrame(() => {
      openRafRef.current = window.requestAnimationFrame(() => {
        setIsModalOpen(true);
        openRafRef.current = null;
        closeButtonRef.current?.focus({ preventScroll: true });
      });
    });
  }, []);

  const closeOriginalMenu = useCallback(() => {
    if (openRafRef.current !== null) {
      window.cancelAnimationFrame(openRafRef.current);
      openRafRef.current = null;
    }
    setIsModalOpen(false);
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setIsModalMounted(false);
      setIsZoomed(false);
      setShowBackToTop(false);
      closeTimerRef.current = null;
      triggerButtonRef.current?.focus({ preventScroll: true });
    }, 240);
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
      if (openRafRef.current !== null) {
        window.cancelAnimationFrame(openRafRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isModalMounted) return;

    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeOriginalMenu();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
    };
  }, [isModalMounted, closeOriginalMenu]);

  const handleModalScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setShowBackToTop(el.scrollTop > 180);
  };

  const scrollSheetToTop = () => {
    scrollContainerRef.current?.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const filteredItems = useMemo(() => {
    return LUNCH_MENU_ITEMS.filter((item) => {
      if (selectedCategory !== "All" && item.category !== selectedCategory) {
        return false;
      }
      if (vegOnly && !item.isVegFriendly) {
        return false;
      }
      return true;
    });
  }, [selectedCategory, vegOnly]);

  const groupedSections = useMemo(() => {
    const order: MenuCategory[] = [
      "Starters",
      "Pho",
      "Rice Dishes",
      "House Specials",
    ];
    return order
      .map((cat) => ({
        category: cat,
        priceLabel: cat === "Starters" ? "£3.50" : "£10.00",
        items: filteredItems.filter((item) => item.category === cat),
      }))
      .filter((group) => group.items.length > 0);
  }, [filteredItems]);

  return (
    <section
      id="menu"
      className="relative bg-plaster py-20 sm:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-navy px-3.5 py-1.5 text-xs font-semibold text-cream">
              <Clock className="h-3.5 w-3.5 text-plaster" />
              <span>{RESTAURANT_INFO.lunchSchedule.timing}</span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl lg:text-[2.75rem]">
              {RESTAURANT_INFO.lunchSchedule.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-navy/80 sm:text-base">
              {RESTAURANT_INFO.lunchSchedule.note}
            </p>
          </div>

          <button
            ref={triggerButtonRef}
            type="button"
            onClick={openOriginalMenu}
            className="group inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full border-2 border-navy bg-transparent px-5 py-2.5 text-sm font-semibold text-navy transition-all duration-300 hover:bg-navy hover:text-cream hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 lg:self-auto"
          >
            <Eye className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
            View Original Menu Sheet
          </button>
        </div>

        {/* Framed printed-menu style card */}
        <div className="mt-10 rounded-[1.75rem] border-2 border-navy bg-plaster-light/70 p-5 shadow-sm sm:p-8 lg:p-10">
          {/* Controls */}
          <div className="flex flex-col gap-4 border-b border-navy/15 pb-6 md:flex-row md:items-center md:justify-between">
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter menu by category"
            >
              {CATEGORY_TABS.map((tab) => {
                const active = selectedCategory === tab;
                const count =
                  tab === "All"
                    ? LUNCH_MENU_ITEMS.filter((i) => !vegOnly || i.isVegFriendly).length
                    : LUNCH_MENU_ITEMS.filter(
                        (i) => i.category === tab && (!vegOnly || i.isVegFriendly)
                      ).length;

                return (
                  <button
                    key={tab}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(tab)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                      active
                        ? "bg-navy text-cream shadow-xs"
                        : "bg-white/80 text-navy hover:bg-white"
                    }`}
                  >
                    <span>{tab}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[11px] leading-none ${
                        active
                          ? "bg-cream/20 text-cream"
                          : "bg-plaster text-navy/80"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              aria-pressed={vegOnly}
              onClick={() => setVegOnly((prev) => !prev)}
              className={`inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full border px-4 py-2 text-xs font-semibold transition-all sm:text-sm md:self-auto ${
                vegOnly
                  ? "border-herb bg-herb text-white shadow-xs"
                  : "border-herb/35 bg-white/85 text-herb-dark hover:bg-herb-soft"
              }`}
            >
              <Leaf className="h-4 w-4" />
              Veggie / Vegan Only
            </button>
          </div>

          {/* Menu Groups */}
          <div className="mt-8 space-y-10">
            {groupedSections.map((group) => (
              <div key={group.category}>
                <div className="flex items-baseline justify-between gap-4 border-b border-navy/20 pb-2.5">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-display text-2xl font-semibold text-navy sm:text-[1.7rem]">
                      {group.category}.
                    </h3>
                    {group.category === "Pho" && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-navy/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-navy">
                        <Sparkles className="h-3 w-3 text-herb" />
                        National Dish
                      </span>
                    )}
                    {group.category === "Starters" && (
                      <span className="text-xs font-medium text-navy/70">
                        Summer Rolls (1 roll)
                      </span>
                    )}
                  </div>
                  <span className="font-display text-2xl font-semibold text-navy tabular-nums">
                    {group.priceLabel}
                  </span>
                </div>

                {group.category === "Starters" && (
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-navy/80">
                    <span className="font-semibold">Dip choice:</span>
                    {SUMMER_ROLL_DIPS.map((dip) => (
                      <span
                        key={dip}
                        className="rounded-full border border-navy/15 bg-white/75 px-2.5 py-0.5 font-medium text-navy"
                      >
                        {dip}
                      </span>
                    ))}
                  </div>
                )}

                <div
                  key={`${group.category}-${selectedCategory}-${vegOnly}`}
                  className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {group.items.map((item, idx) => (
                    <article
                      key={item.id}
                      style={{ animationDelay: `${Math.min(idx * 45, 180)}ms` }}
                      className="animate-menu-card flex flex-col justify-between rounded-2xl border border-border-warm bg-white/90 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-navy/30 hover:shadow-sm"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-display text-lg font-semibold leading-snug text-navy">
                            {item.name}
                          </h4>
                          {item.isVegFriendly && (
                            <span
                              title="Vegetarian / Vegan option marked on menu"
                              className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-herb text-[11px] font-bold text-white"
                              aria-label="Vegetarian or vegan option"
                            >
                              V
                            </span>
                          )}
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-muted">
                          {item.description}
                        </p>
                      </div>
                      <div className="mt-4 flex items-center justify-between border-t border-border-warm/80 pt-3 text-xs font-semibold">
                        <span className="text-navy/65 uppercase tracking-wider">
                          {item.category}
                        </span>
                        <span className="text-sm text-navy tabular-nums">
                          {item.price}
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Dietary legend */}
          <div className="mt-8 flex flex-col gap-2 border-t border-navy/15 pt-5 text-xs text-navy/80 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-herb text-[10px] font-bold text-white">
                V
              </span>
              <span>
                Marked vegetarian / vegan-friendly on our Friday Lunch Menu.
              </span>
            </div>
            <a
              href="#contact"
              className="font-semibold text-navy underline decoration-navy/35 underline-offset-4 hover:decoration-navy"
            >
              Have allergies or dietary questions? Ask us →
            </a>
          </div>
        </div>

        {/* Full A La Carte Overview (verified categories from storefront window poster) */}
        <div className="mt-10 rounded-3xl bg-navy p-6 text-cream sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-plaster">
                <UtensilsCrossed className="h-3.5 w-3.5" />
                <span>Also Served In-Store</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                A La Carte Menu Categories
              </h3>
              <p className="mt-1.5 max-w-xl text-sm text-cream/75">
                Looking for our full portions beyond Friday lunch? Visit us on
                Preston Street or check Google & Uber Eats for the latest A La
                Carte dishes and pricing.
              </p>
            </div>
            <a
              href={RESTAURANT_INFO.links.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-plaster px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-white"
            >
              Check on Google
            </a>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {A_LA_CARTE_CATEGORIES.map((category) => (
              <div
                key={category.name}
                className="rounded-xl border border-white/12 bg-white/6 px-4 py-3"
              >
                <p className="font-display text-base font-semibold text-white">
                  {category.name}
                </p>
                <p className="mt-0.5 text-xs text-cream/70">{category.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Original menu animated lightbox */}
      {isModalMounted && (
        <div
          className={`menu-modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 ${
            isModalOpen
              ? "bg-navy-deep/80 opacity-100 backdrop-blur-sm"
              : "bg-navy-deep/0 opacity-0 backdrop-blur-none pointer-events-none"
          }`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="original-menu-dialog-title"
          onClick={closeOriginalMenu}
        >
          <div
            data-state={isModalOpen ? "open" : "closed"}
            className="menu-modal-panel relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-white/25 bg-plaster shadow-[0_32px_90px_-20px_rgba(10,20,35,0.6)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky modal header */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-navy/15 bg-plaster/95 px-4 py-3 backdrop-blur-sm sm:px-5">
              <div className="min-w-0">
                <h3
                  id="original-menu-dialog-title"
                  className="truncate font-display text-base font-semibold text-navy sm:text-lg"
                >
                  Original Friday Lunch Menu
                </h3>
                <p className="text-[11px] text-navy/70">
                  Scroll smoothly to browse · Click zoom to inspect details
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsZoomed((prev) => !prev)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-navy/20 bg-white/80 px-3 text-xs font-semibold text-navy transition-colors hover:bg-white"
                  aria-label={isZoomed ? "Fit menu to width" : "Zoom into menu"}
                  aria-pressed={isZoomed}
                >
                  {isZoomed ? (
                    <>
                      <ZoomOut className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Fit</span>
                    </>
                  ) : (
                    <>
                      <ZoomIn className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Zoom</span>
                    </>
                  )}
                </button>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeOriginalMenu}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy text-cream shadow-sm transition-all duration-200 hover:bg-navy-soft hover:rotate-90"
                  aria-label="Close original menu view"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>
            </div>

            {/* Smooth-scrolling menu image viewport */}
            <div
              ref={scrollContainerRef}
              onScroll={handleModalScroll}
              className="menu-sheet-scroll relative flex-1 overflow-auto p-3 sm:p-4"
            >
              <div
                className={`mx-auto overflow-hidden rounded-2xl shadow-md transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isZoomed ? "w-[145%] max-w-none cursor-zoom-out" : "w-full cursor-zoom-in"
                }`}
                onClick={() => setIsZoomed((prev) => !prev)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setIsZoomed((prev) => !prev);
                  }
                }}
                aria-label={isZoomed ? "Click to zoom out menu sheet" : "Click to zoom in menu sheet"}
              >
                <Image
                  src="/images/lunch-menu.png"
                  alt="The Big Bowl original printed Friday Lunch Menu"
                  width={900}
                  height={1200}
                  priority
                  className="h-auto w-full select-none"
                />
              </div>
            </div>

            {/* Smooth scroll-to-top pill inside sheet */}
            <button
              type="button"
              onClick={scrollSheetToTop}
              aria-label="Scroll menu sheet back to top"
              className={`absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-navy px-3.5 py-2 text-xs font-semibold text-cream shadow-lg transition-all duration-300 hover:bg-navy-soft ${
                showBackToTop
                  ? "translate-y-0 opacity-100"
                  : "pointer-events-none translate-y-3 opacity-0"
              }`}
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
