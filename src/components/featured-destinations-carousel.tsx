"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, MapPin, Star } from "lucide-react";
import { useState } from "react";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { IDestination } from "@/types/destinationsType";

const FeaturedDestinationCard = ({
  destination,
}: {
  destination: IDestination;
}) => {
  const price = Number(destination.price);
  const displayPrice = Number.isFinite(price)
    ? price.toLocaleString("en-US")
    : destination.price;
  const imageUrl =
    !destination.imageUrl || destination.imageUrl.includes("example.com")
      ? "/destinations/image6.png"
      : destination.imageUrl;

  return (
    <article className="min-w-0">
      <div className="relative aspect-[1.55/1] overflow-hidden bg-neutral-100">
        <Image
          src={imageUrl}
          alt={destination.destinationName}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
        <span className="absolute top-3 right-3 flex items-center gap-1.5 rounded-[2px] bg-white/90 px-2.5 py-1.5 text-xs font-semibold text-neutral-800 backdrop-blur-sm">
          4.5
          <Star className="size-3.5 fill-neutral-800 text-neutral-800" />
        </span>
      </div>

      <div className="pt-4">
        <p className="flex items-center gap-1.5 text-xs text-neutral-500">
          <MapPin className="size-3.5" />
          {destination.country}
        </p>

        <div className="mt-1.5 flex items-start justify-between gap-3">
          <h3 className="font-heading text-lg font-medium text-neutral-900 sm:text-xl">
            {destination.destinationName}
          </h3>
          <p className="shrink-0 font-heading text-xl leading-none text-neutral-900">
            ${displayPrice}
            <span className="ml-1 text-[9px] font-normal text-neutral-500">
              /Person
            </span>
          </p>
        </div>

        <p className="mt-2 flex items-center gap-1.5 text-xs text-neutral-500">
          <Calendar className="size-3.5" />
          {destination.duration}
        </p>

        <Link
          href={`/destinations/${destination._id}`}
          className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.08em] text-brand uppercase"
        >
          Book Now
          <ArrowRight className="size-3.5" />
        </Link>
      </div>
    </article>
  );
};

export function FeaturedDestinationsCarousel({
  destinations,
}: {
  destinations: IDestination[];
}) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(1);

  return (
    <Carousel
      opts={{ align: "start", loop: false }}
      setApi={(carouselApi) => {
        if (!carouselApi) return;

        setApi(carouselApi);
        setCurrent(carouselApi.selectedScrollSnap() + 1);
        carouselApi.on("select", () => {
          setCurrent(carouselApi.selectedScrollSnap() + 1);
        });
      }}
      className="mt-8"
    >
      <CarouselContent className="-ml-4">
        {destinations.map((destination) => (
          <CarouselItem
            key={destination._id ?? destination.destinationName}
            className="basis-full pl-4 md:basis-1/2"
          >
            <FeaturedDestinationCard destination={destination} />
          </CarouselItem>
        ))}
      </CarouselContent>

      <div className="mt-8 flex items-end gap-4">
        <p className="shrink-0 text-sm text-neutral-800">
          {current}/{api?.scrollSnapList().length ?? destinations.length}
        </p>
        <div className="h-px flex-1 self-center bg-neutral-200" />
        <div className="flex shrink-0 gap-2">
          <CarouselPrevious
            variant="outline"
            size="icon-sm"
            className="static translate-x-0 rounded-full border-brand/20 bg-white text-brand disabled:opacity-40"
          />
          <CarouselNext
            variant="outline"
            size="icon-sm"
            className="static translate-x-0 rounded-full border-brand/20 bg-white text-brand disabled:opacity-40"
          />
        </div>
      </div>
    </Carousel>
  );
}
