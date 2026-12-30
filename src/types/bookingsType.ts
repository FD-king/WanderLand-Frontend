import { IDestination } from "./destinationsType";

export type BookingStatus = "Confirmed" | "Pending" | "Cancelled";

export interface IBooking extends IDestination {
  userName: string;
  email: string;
  bookingDate: string;
  status?: BookingStatus;
}
