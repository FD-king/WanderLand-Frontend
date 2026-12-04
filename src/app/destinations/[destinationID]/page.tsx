import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  MapPin,
  Pencil,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { IDestination } from "@/types/destinationsType";

const formatDate = (value: string) => {
  const date = new Date(`${value}T00:00:00Z`);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString("en-US", {
    month: "2-digit",
    day: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  });
};

const DetailDestinationPage = async ({
  params,
}: {
  params: Promise<{ destinationID: string }>;
}) => {
  const { destinationID } = await params;

  const res = await fetch(
    `http://localhost:6969/destinations/${destinationID}`,
  );

  if (!res.ok) {
    notFound();
  }

  const destination: IDestination = await res.json();

  const price = Number(destination.price);
  const displayPrice = Number.isFinite(price)
    ? price.toLocaleString("en-US")
    : destination.price;

  const heroImage =
    !destination.imageUrl || destination.imageUrl.includes("example.com")
      ? "/destinations/image6.png"
      : destination.imageUrl;

  return (
    <section className="bg-white py-8 sm:py-10 lg:py-12">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-20">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/destinations"
            className="inline-flex items-center gap-2 text-sm text-neutral-500 transition-colors hover:text-neutral-900"
          >
            <ArrowLeft className="size-4" />
            Back to Destinations
          </Link>

          <div className="flex items-center gap-3">
            <Button
              nativeButton={false}
              variant="outline"
              render={<Link href={`/destinations/${destination._id}/edit`} />}
              className="h-9 gap-2 rounded-[2px] border-neutral-200 px-4 text-[13px] font-medium text-neutral-900 hover:bg-neutral-50"
            >
              <Pencil className="size-4" />
              Edit
            </Button>
            <Button
              nativeButton={false}
              variant="outline"
              render={<Link href="/destinations" />}
              className="h-9 gap-2 rounded-[2px] border-red-300 px-4 text-[13px] font-medium text-red-500 hover:bg-red-50 hover:text-red-500"
            >
              <X className="size-4" />
              Cancel
            </Button>
          </div>
        </div>

        <div className="relative mt-6 h-[220px] w-full overflow-hidden sm:h-[340px] lg:h-[420px]">
          <Image
            src={destination.imageUrl}
            alt={`Aerial view of ${destination.destinationName}`}
            fill
            priority
            sizes="(min-width: 1440px) 1280px, 100vw"
            className="object-cover object-center"
          />
        </div>

        <div className="mt-10 grid gap-12 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16 xl:gap-24">
          <div>
            <p className="flex items-center gap-1.5 text-sm text-neutral-500">
              <MapPin className="size-4" />
              {destination.country}
            </p>

            <h1 className="mt-3 font-heading text-[42px] leading-none font-light tracking-tight text-neutral-900 sm:text-5xl lg:text-[56px]">
              {destination.destinationName}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-neutral-600">
              <span className="rounded-sm bg-brand/10 px-2 py-0.5 text-xs font-medium text-brand">
                {destination.category}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="size-4" />
                {destination.duration}
              </span>
            </div>

            <h2 className="mt-10 font-heading text-2xl font-normal text-neutral-900">
              Overview
            </h2>
            <p className="mt-3 max-w-[680px] text-sm leading-6 text-neutral-600">
              {destination.description}
            </p>

            <h2 className="mt-10 font-heading text-2xl font-normal text-neutral-900">
              Trip Details
            </h2>
            <ul className="mt-5 grid gap-x-10 gap-y-4 sm:grid-cols-2">
              <li className="flex items-start gap-2 text-sm text-neutral-600">
                <Check className="mt-0.5 size-4 shrink-0 text-brand" />
                <span>
                  <span className="font-medium text-neutral-900">
                    Category:
                  </span>{" "}
                  {destination.category}
                </span>
              </li>
              <li className="flex items-start gap-2 text-sm text-neutral-600">
                <Check className="mt-0.5 size-4 shrink-0 text-brand" />
                <span>
                  <span className="font-medium text-neutral-900">
                    Duration:
                  </span>{" "}
                  {destination.duration}
                </span>
              </li>
              <li className="flex items-start gap-2 text-sm text-neutral-600">
                <Check className="mt-0.5 size-4 shrink-0 text-brand" />
                <span>
                  <span className="font-medium text-neutral-900">
                    Departure:
                  </span>{" "}
                  {formatDate(destination.departureDate)}
                </span>
              </li>
              <li className="flex items-start gap-2 text-sm text-neutral-600">
                <Check className="mt-0.5 size-4 shrink-0 text-brand" />
                <span>
                  <span className="font-medium text-neutral-900">Country:</span>{" "}
                  {destination.country}
                </span>
              </li>
            </ul>
          </div>

          <aside className="h-fit border border-neutral-200 bg-white p-6 shadow-sm lg:sticky lg:top-8">
            <p className="text-sm text-neutral-500">Starting from</p>
            <p className="mt-1 font-heading text-[40px] leading-none font-light text-brand">
              ${displayPrice}
            </p>
            <p className="mt-1 text-xs text-neutral-500">per person</p>

            <div className="mt-6 rounded-[2px] bg-[#F8FAFC] px-3 py-3 text-sm text-neutral-900">
              {formatDate(destination.departureDate)}
            </div>

            <Button
              nativeButton={false}
              render={<Link href="/bookings" />}
              className="mt-4 h-11 w-full gap-2 rounded-[2px] bg-brand text-[13px] font-semibold text-white hover:bg-brand/90"
            >
              Book Now
              <ArrowRight className="size-4" />
            </Button>

            <ul className="mt-5 space-y-2.5 text-xs text-neutral-600">
              <li className="flex items-center gap-2">
                <Check className="size-3.5 text-brand" />
                {destination.category} trip
              </li>
              <li className="flex items-center gap-2">
                <Check className="size-3.5 text-brand" />
                {destination.duration}
              </li>
              <li className="flex items-center gap-2">
                <Check className="size-3.5 text-brand" />
                Departure on {formatDate(destination.departureDate)}
              </li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default DetailDestinationPage;
