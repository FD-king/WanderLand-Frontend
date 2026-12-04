export interface IDestination {
  _id?: string;
  destinationName: string;
  country: string;
  category: "Beach" | "Mountain" | "City" | "Desert" | "Island" | "Adventure";
  price: number;
  duration: string;
  departureDate: string;
  imageUrl: string;
  description: string;
}
