import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar, MapPin, Star } from "lucide-react";
import { IDestination } from "@/types/destinationsType";

export function DestinationCard({
  destination,
}: {
  destination: IDestination;
}) {
  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[3/2] overflow-hidden rounded-md">
        <Image
          src={destination.imageUrl}
          alt={destination.destinationName}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {/* <div className="absolute top-3 right-3 flex items-center gap-1.5 rounded-sm bg-white/85 px-2.5 py-1 text-xs font-semibold text-neutral-900 backdrop-blur-sm">
          {destination.price.toFixed(1)}
          <Star className="size-3.5 fill-neutral-900 text-neutral-900" />
        </div> */}
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <p className="flex items-center gap-1.5 text-sm text-neutral-500">
          <MapPin className="size-4" />
          {destination.country}
        </p>

        <div className="mt-2 flex items-baseline justify-between gap-2">
          <h3 className="text-lg font-medium text-neutral-900">
            {destination.destinationName}
          </h3>
          <p className="shrink-0 text-xl text-neutral-900">
            ${destination.price}
            <span className="text-xs text-neutral-500">/Person</span>
          </p>
        </div>

        <p className="mt-2 flex items-center gap-1.5 text-sm text-neutral-500">
          <Calendar className="size-4" />
          {destination.duration}
        </p>

        <Link
          href={`/destinations/${destination._id}`}
          className="mt-4 inline-flex w-fit items-center gap-1.5 text-sm tracking-[0.08em] text-brand uppercase"
        >
          <span className="border-b border-brand pb-0.5">Book Now</span>
          <ArrowUpRight className="size-4" />
        </Link>
      </div>
    </article>
  );
}
