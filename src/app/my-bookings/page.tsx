import { auth } from "@/lib/auth";
import { headers } from "next/dist/server/request/headers";
import { BookingCard } from "@/components/booking-card";
import { IBooking } from "@/types/bookingsType";

export const instant = false;

const MyBookingsPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(), // you need to pass the headers object.
  });

  const user = session?.user;

  let bookings: IBooking[] = [];
  let message = "";

  if (!user?.email) {
    message = "Sign in to see your bookings.";
  } else {
    try {
      const res = await fetch(
        `http://localhost:6969/my-bookings/${encodeURIComponent(user.email)}`,
      );

      if (!res.ok) {
        message = "Could not load your bookings right now.";
      } else {
        bookings = await res.json();
      }
    } catch {
      message = "Could not load your bookings right now.";
    }
  }

  return (
    <section className="bg-white py-12 sm:py-14 lg:py-20">
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-8">
        <h1 className="font-heading text-3xl font-light tracking-tight text-neutral-900 sm:text-4xl lg:text-[54px]">
          My Bookings
        </h1>
        <p className="mt-2 text-sm text-neutral-500 sm:text-base">
          Manage and view your upcoming travel plans
        </p>

        {message ? (
          <p className="mt-8 border border-neutral-200 bg-neutral-50 px-4 py-10 text-center text-sm text-neutral-500">
            {message}
          </p>
        ) : bookings.length === 0 ? (
          <p className="mt-8 border border-neutral-200 bg-neutral-50 px-4 py-10 text-center text-sm text-neutral-500">
            You have no bookings yet.
          </p>
        ) : (
          <div className="mt-8 space-y-5">
            {bookings.map((booking) => (
              <BookingCard
                key={booking._id ?? booking.destinationName}
                booking={booking}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default MyBookingsPage;
