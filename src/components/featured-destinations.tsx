import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FeaturedDestinationsCarousel } from "@/components/featured-destinations-carousel";
import { IDestination } from "@/types/destinationsType";

const FeaturedDestinations = async () => {
  const res = await fetch("http://localhost:6969/featured-destinations", {
    cache: "no-store",
  });

  if (!res.ok) {
    return null;
  }

  const destinations: IDestination[] = await res.json();

  if (destinations.length === 0) {
    return null;
  }

  return (
    <section className="bg-white py-12 sm:py-14 lg:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-heading text-3xl font-light tracking-tight text-neutral-900 sm:text-4xl">
              Featured Destinations
            </h2>
            <p className="mt-2 text-xs text-neutral-500 sm:text-sm">
              Handpicked travel experiences for the adventure seekers
            </p>
          </div>

          <Link
            href="/destinations"
            className="hidden h-10 shrink-0 items-center gap-2 border border-brand/30 px-4 text-[11px] font-medium tracking-[0.08em] text-brand uppercase sm:inline-flex"
          >
            All Destinations
            <ArrowRight className="size-3.5" />
          </Link>
        </div>

        <FeaturedDestinationsCarousel destinations={destinations} />
      </div>
    </section>
  );
};

export default FeaturedDestinations;
