"use client";
import { Button } from "./ui/button";
import Link from "next/dist/client/link";
import { ArrowRight, Check } from "lucide-react";
import { IDestination } from "@/types/destinationsType";
import { Input } from "./ui/input";
import { authClient } from "@/lib/auth-client";

const BookingSection = ({ destination }: { destination: IDestination }) => {
  const price = Number(destination.price);
  const displayPrice = Number.isFinite(price)
    ? price.toLocaleString("en-US")
    : destination.price;

  const { data: session, error } = authClient.useSession();
  const user = session?.user;

  const handleSubmit = async (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();

    const departureDate = event.currentTarget.departureDate.value;

    const data = {
      userName: user?.name,
      email: user?.email,
      ...destination,
      bookingDate: new Date(),
      departureDate: departureDate,
    };

    const res = await fetch("http://localhost:6969/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const resData = await res.json();
    console.log("Booking response:", resData);
  };

  return (
    <aside className="h-fit border border-neutral-200 bg-white p-6 shadow-sm lg:sticky lg:top-8">
      <p className="text-sm text-neutral-500">Starting from</p>
      <p className="mt-1 font-heading text-[40px] leading-none font-light text-brand">
        ${displayPrice}
      </p>
      <p className="mt-1 text-xs text-neutral-500">per person</p>
      <form onSubmit={handleSubmit}>
        <Input
          type="date"
          name="departureDate"
          defaultValue={destination.departureDate.slice(0, 10)}
          aria-label="Departure Date"
          className="mt-6 rounded-[2px] bg-[#F8FAFC] px-3 py-3 text-sm text-neutral-900"
        />
        <Button
          type="submit"
          nativeButton={false}
          //render={<Link href="/my-bookings" />}
          className="mt-4 h-11 w-full gap-2 rounded-[2px] bg-brand text-[13px] font-semibold text-white hover:bg-brand/90"
        >
          Book Now
          <ArrowRight className="size-4" />
        </Button>
      </form>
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
          Departure on {destination.departureDate}
        </li>
      </ul>
    </aside>
  );
};

export default BookingSection;
