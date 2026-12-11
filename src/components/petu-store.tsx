import { useState } from "react";
import { ArrowDown, ArrowRight, Instagram, Sparkles } from "lucide-react";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { PetuOrderBuilder } from "@/components/petu-order-builder";
import petuBirthdayGold from "@/assets/petu-birthday-gold.asset.json";
import petuBowCake from "@/assets/petu-bow-cake.asset.json";
import petuFloralGold from "@/assets/petu-floral-gold.asset.json";
import petuSafariCupcakes from "@/assets/petu-safari-cupcakes.asset.json";
import petuTieredCelebration from "@/assets/petu-tiered-celebration.asset.json";

interface PetuStoreProps {
  galleryFilter: string;
  onGalleryFilterChange: (value: string) => void;
}

const galleryTabs = [
  { id: "all", label: "All" },
  { id: "birthdays", label: "Birthdays" },
  { id: "weddings", label: "Weddings" },
  { id: "cupcakes", label: "Cupcakes" },
  { id: "custom", label: "Custom themes" },
] as const;

const creations = [
  {
    id: "golden-milestone",
    title: "A golden milestone",
    category: "birthdays",
    size: "Two-tier cake",
    image: petuBirthdayGold.url,
    alt: "Two-tier celebration cake with gold detailing and a birthday topper",
    aspect: "aspect-[4/5]",
  },
  {
    id: "blush-florals",
    title: "Blush florals & gold leaf",
    category: "custom",
    size: "Custom single-tier cake",
    image: petuFloralGold.url,
    alt: "Tall white cake decorated with blush flowers and gold leaf",
    aspect: "aspect-[4/5]",
  },
  {
    id: "tiered-celebration",
    title: "A little golden sparkle",
    category: "birthdays",
    size: "Two-tier cake",
    image: petuTieredCelebration.url,
    alt: "Two-tier ivory cake decorated with gold details and flowers",
    aspect: "aspect-[4/5]",
  },
  {
    id: "safari-cupcakes",
    title: "Safari cupcake friends",
    category: "cupcakes",
    size: "Box of six shown",
    image: petuSafariCupcakes.url,
    alt: "Six cupcakes decorated with colorful safari animal faces",
    aspect: "aspect-[4/5]",
  },
  {
    id: "golden-bow",
    title: "A bow-tied birthday",
    category: "birthdays",
    size: "Custom cake",
    image: petuBowCake.url,
    alt: "Ivory birthday cake with gold lettering and a sculpted bow",
    aspect: "aspect-[4/5]",
  },
] as const;

type Creation = (typeof creations)[number];

export function PetuStore({ galleryFilter, onGalleryFilterChange }: PetuStoreProps) {
  const [selectedCreation, setSelectedCreation] = useState<Creation | null>(null);
  const visibleCreations =
    galleryFilter === "all"
      ? creations
      : creations.filter((creation) => creation.category === galleryFilter);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="bg-brand-blush px-4 py-2 text-center text-xs font-medium tracking-wide text-foreground">
        Handcrafted for life's sweetest moments
      </div>

      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-8">
          <a href="#home" className="min-w-0 leading-none" aria-label="Cakes by Petu home">
            <span className="block font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Cakes <span className="text-primary">by Petu</span>
            </span>
            <span className="mt-1 block text-[0.62rem] tracking-[0.2em] text-muted-foreground">
              MADE FOR YOUR MOMENTS
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex" aria-label="Main">
            <a className="transition-colors hover:text-foreground" href="#portfolio">
              Creations
            </a>
            <a className="transition-colors hover:text-foreground" href="#order">
              Custom orders
            </a>
          </nav>

          <a
            href="#order"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5 sm:px-5"
          >
            <span className="hidden sm:inline">Start an order</span>
            <span className="sm:hidden">Order</span>
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </header>

      <main id="home">
        <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-16 lg:grid-cols-[1.04fr_0.96fr] lg:gap-16 lg:py-20">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-gold/40 bg-card px-4 py-2 text-xs font-semibold tracking-wide text-muted-foreground">
              <Sparkles aria-hidden="true" className="size-4 text-brand-gold" />
              CUSTOM CAKES & CUPCAKES
            </div>
            <h1 className="font-display text-5xl font-semibold leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
              Handcrafted sweetness for your <em className="font-medium text-primary">big moments.</em>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              Custom cakes and cupcakes, thoughtfully made for the celebrations you want to remember.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#order"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5"
              >
                Customize your order <ArrowRight aria-hidden="true" className="size-4" />
              </a>
              <a
                href="#portfolio"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border bg-card px-6 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                View my creations <ArrowDown aria-hidden="true" className="size-4" />
              </a>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <span className="size-2 rounded-full bg-brand-gold" /> Made for your celebration
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="size-2 rounded-full bg-brand-olive" /> Pickup & local delivery
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="petu-photo-frame absolute -inset-3 rotate-2 rounded-[2rem] opacity-70" />
            <div className="relative overflow-hidden rounded-[1.75rem] border-[7px] border-card bg-card shadow-xl">
              <img
                src={petuFloralGold.url}
                alt="A Cakes by Petu cake finished with blush flowers and gold leaf"
                width={640}
                height={640}
                fetchPriority="high"
                className="aspect-[4/4.5] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 left-4 rounded-2xl border border-border bg-card px-4 py-3 shadow-lg sm:bottom-5 sm:-left-7 sm:px-5 sm:py-4">
              <span className="block font-display text-xl font-semibold">A little extra magic</span>
              <span className="mt-1 block text-xs text-muted-foreground">In every thoughtful detail</span>
            </div>
          </div>
        </section>

        <section className="border-y border-border/70 bg-card" aria-label="Our approach">
          <div className="mx-auto grid max-w-7xl gap-5 px-4 py-6 text-center sm:grid-cols-3 sm:px-8">
            <p className="font-display text-xl font-semibold">Made for your moment</p>
            <p className="font-display text-xl font-semibold">Custom details, your way</p>
            <p className="font-display text-xl font-semibold">Cakes, cupcakes & more</p>
          </div>
        </section>

        <section id="portfolio" className="petu-section-anchor mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="petu-kicker text-xs font-bold text-primary">A peek into Petu's kitchen</p>
            <h2 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">Cakes I've done</h2>
            <p className="mt-4 leading-7 text-muted-foreground">
              A few real creations from the Cakes by Petu Instagram gallery. Choose a style to browse.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter cake creations">
            {galleryTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={galleryFilter === tab.id}
                onClick={() => onGalleryFilterChange(tab.id)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  galleryFilter === tab.id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {visibleCreations.length > 0 ? (
            <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visibleCreations.map((creation) => (
                <article key={creation.id} className="group overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
                  <button
                    type="button"
                    onClick={() => setSelectedCreation(creation)}
                    aria-label={`View details for ${creation.title}`}
                    className={`block w-full overflow-hidden bg-muted text-left ${creation.aspect}`}
                  >
                    <img
                      src={creation.image}
                      alt={creation.alt}
                      width={640}
                      height={800}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </button>
                  <div className="p-5">
                    <p className="petu-kicker text-[0.65rem] font-bold text-primary">
                      {galleryTabs.find((tab) => tab.id === creation.category)?.label ?? "Custom"}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold">{creation.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{creation.size} · Flavor details available on request</p>
                    <button
                      type="button"
                      onClick={() => setSelectedCreation(creation)}
                      className="mt-4 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                    >
                      See cake details
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-9 rounded-3xl border border-dashed border-brand-gold/60 bg-card px-6 py-12 text-center">
              <h3 className="font-display text-2xl font-semibold">Wedding creations are coming soon</h3>
              <p className="mt-2 text-sm text-muted-foreground">Browse all creations for more ideas in the meantime.</p>
              <button
                type="button"
                onClick={() => onGalleryFilterChange("all")}
                className="mt-5 rounded-full bg-secondary px-5 py-2.5 text-sm font-semibold text-secondary-foreground"
              >
                Show all creations
              </button>
            </div>
          )}
        </section>

        <PetuOrderBuilder />
      </main>

      <Dialog open={Boolean(selectedCreation)} onOpenChange={(open) => !open && setSelectedCreation(null)}>
        {selectedCreation ? (
          <DialogContent className="max-h-[90vh] overflow-y-auto rounded-3xl p-5 sm:max-w-xl sm:p-7">
            <DialogHeader className="pr-8 text-left">
              <p className="petu-kicker text-[0.65rem] font-bold text-primary">
                {galleryTabs.find((tab) => tab.id === selectedCreation.category)?.label ?? "Custom"}
              </p>
              <DialogTitle className="font-display text-3xl">{selectedCreation.title}</DialogTitle>
              <DialogDescription>{selectedCreation.size}</DialogDescription>
            </DialogHeader>
            <img
              src={selectedCreation.image}
              alt={selectedCreation.alt}
              className="max-h-[42vh] w-full rounded-2xl object-cover"
            />
            <div className="rounded-2xl bg-secondary/60 p-4 text-sm leading-6">
              <p><span className="font-semibold">Size:</span> {selectedCreation.size}</p>
              <p className="mt-1 text-muted-foreground">
                Flavour details for this past creation are not listed; ask Petu about options for your order.
              </p>
            </div>
            <a
              href="#order"
              onClick={() => setSelectedCreation(null)}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Order something similar <ArrowRight aria-hidden="true" className="size-4" />
            </a>
          </DialogContent>
        ) : null}
      </Dialog>

      <footer className="border-t border-border bg-background px-4 py-8 text-center text-sm text-muted-foreground sm:px-8">
        <p className="font-display text-xl font-semibold text-foreground">Cakes by Petu</p>
        <p className="mt-2">Handcrafted cakes & cupcakes for your sweetest moments.</p>
      </footer>
    </div>
  );
}