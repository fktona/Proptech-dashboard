"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { FEATURED_LISTINGS } from "@/data/dummy";

interface FeaturedListing {
  badge: string;
  title: string;
  image: string;
  dotCount?: number;
}

interface FeaturedListingsProps {
  items?: FeaturedListing[];
}

function ListingCard({ badge, title, image, dotCount = 5 }: FeaturedListing) {
  const [activeDot, setActiveDot] = useState(0);

  return (
    <div className="relative rounded-xl overflow-hidden lg:min-w-[418px] min-w-[80vw] min-h-[286px] aspect-418/286 snap-start shrink-0">
      <div
        className="absolute inset-0"
        style={{ background: `url(${image}) lightgray 50% / cover no-repeat` }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(183deg, rgba(0, 0, 0, 0.05) 41.18%, rgba(0, 0, 0, 0.60) 100.3%)",
        }}
      />

      <div className="absolute z-10 bottom-0 left-0 right-0 flex flex-col gap-1 px-4 pb-2.5">
        <div className="flex flex-col">
          <span className="text-[14px] font-medium tracking-widest text-white uppercase">
            {badge}
          </span>
          <p className="text-[18px] font-bold text-white">{title}</p>
        </div>
        <div className="flex justify-center gap-1.5 pt-0.5" role="tablist" aria-label="Listing images">
          {Array.from({ length: dotCount }, (_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === activeDot}
              aria-label={`Image ${i + 1} of ${dotCount}`}
              onClick={() => setActiveDot(i)}
              className={cn(
                "size-1.5 shrink-0 rounded-full transition-colors",
                i === activeDot ? "bg-white" : "bg-white/35 hover:bg-white/50"
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function FeaturedListings({ items = FEATURED_LISTINGS }: FeaturedListingsProps) {
  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex w-full gap-2 overflow-x-auto snap-x snap-mandatory scrollbar-none pb-1">
        {items.map((item, i) => (
          <ListingCard key={i} {...item} />
        ))}
      </div>
    </div>
  );
}
