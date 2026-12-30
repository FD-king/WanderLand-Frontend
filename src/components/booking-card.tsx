"use client";

import Image from "next/image";
import { CalendarDays, CircleCheck, Clock, Eye, Ticket, Trash2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookingStatus, IBooking } from "@/types/bookingsType";

const statusStyles: Record<
  BookingStatus,
  { className: string; icon: typeof CircleCheck }
> = {
  Confirmed: {
    className: "border-emerald-200 bg-emerald-50 text-emerald-700",
    icon: CircleCheck,
  },
  Pending: {
    className: "border-amber-200 bg-amber-50 text-amber-700",
    icon: Clock,
  },
  Cancelled: {
    className: "border-red-200 bg-red-50 text-red-600",
    icon: XCircle,
  },
};

const formatDate = (value: string) => {
  const date = new Date(value.length === 10 ? `${value}T00:00:00Z` : value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
};

const getImageUrl = (imageUrl: string) =>
  !imageUrl || imageUrl.includes("example.com")
    ? "/destinations/image6.png"
    : imageUrl;

export function BookingCard({ booking }: { booking: IBooking }) {
  const price = Number(booking.price);
  const displayPrice = Number.isFinite(price)
    ? price.toLocaleString("en-US")
    : booking.price;

  const status = booking.status ?? "Confirmed";
  const { className: statusClassName, icon: StatusIcon } = statusStyles[status];

  return (
    <article className="overflow-hidden border border-neutral-200 bg-white sm:flex">
      <div className="relative aspect-[16/9] w-full shrink-0 sm:aspect-auto sm:w-52 lg:w-56">
        <Image
          src={getImageUrl(booking.imageUrl)}
          alt={booking.destinationName}
          fill
          sizes="(min-width: 1024px) 224px, (min-width: 640px) 208px, 100vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-6">
        <div className="min-w-0">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium ${statusClassName}`}
          >
            <StatusIcon className="size-3.5" />
            {status}
          </span>

          <h2 className="mt-3 font-heading text-2xl font-light text-neutral-900 sm:text-[28px]">
            {booking.destinationName}
          </h2>

          <p className="mt-3 flex items-center gap-2 text-xs text-neutral-500 sm:text-sm">
            <CalendarDays className="size-4 text-neutral-400" />
            Departure: {formatDate(booking.departureDate)}
          </p>
          <p className="mt-1.5 flex items-center gap-2 text-xs text-neutral-500 sm:text-sm">
            <Ticket className="size-4 text-neutral-400" />
            Booking ID: {booking._id}
          </p>

          <p className="mt-3 font-heading text-3xl font-light text-brand">
            ${displayPrice}
          </p>
        </div>

        <div className="flex gap-2 sm:shrink-0">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-9 flex-1 rounded-[2px] border-red-200 px-3 text-xs font-medium text-red-500 hover:bg-red-50 hover:text-red-600 sm:flex-none"
          >
            <Trash2 className="size-3.5" />
            Cancel
          </Button>
          <Button
            type="button"
            size="sm"
            className="h-9 flex-1 rounded-[2px] bg-brand px-3 text-xs font-medium text-white hover:bg-brand/90 sm:flex-none"
          >
            <Eye className="size-3.5" />
            View
          </Button>
        </div>
      </div>
    </article>
  );
}
