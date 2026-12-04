import { DestinationCard } from "@/components/destination-card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { IDestination } from "@/types/destinationsType";

const filters = [
  {
    label: "Category",
    options: ["Beach", "Mountain", "City", "Desert", "Island", "Adventure"],
  },
  {
    label: "Price Range",
    options: ["Under $1000", "$1000 - $2000", "$2000 - $3000", "Above $3000"],
  },
  {
    label: "Sort By",
    options: [
      "Price: Low to High",
      "Price: High to Low",
      "Top Rated",
      "Newest",
    ],
  },
];

export default async function DestinationsPage() {
  const res = await fetch("http://localhost:6969/destinations");
  const destinations: IDestination[] = await res.json();
  console.log(destinations);
  return (
    <section className="bg-white py-12 sm:py-14 lg:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-20">
        <h1 className="font-heading text-3xl font-light tracking-tight text-neutral-900 sm:text-4xl lg:text-[54px]">
          Explore All Destinations
        </h1>
        <p className="mt-2 text-sm text-neutral-500 sm:text-base">
          Find your perfect travel experience from our curated collection
        </p>

        <div className="mt-8 grid grid-cols-1 divide-y divide-neutral-200 border border-neutral-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {filters.map((filter) => (
            <Select key={filter.label}>
              <SelectTrigger
                aria-label={filter.label}
                className="h-12 w-full rounded-none border-0 bg-transparent px-4 text-xs font-medium tracking-[0.12em] text-neutral-600 uppercase shadow-none data-[size=default]:h-12 focus-visible:ring-0"
              >
                <SelectValue placeholder={filter.label} />
              </SelectTrigger>
              <SelectContent>
                {filter.options.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ))}
        </div>

        <p className="mt-6 text-sm text-neutral-600">
          Showing {destinations.length} destinations
        </p>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {destinations.map((destination) => (
            <DestinationCard
              key={`${destination._id}`}
              destination={destination}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
