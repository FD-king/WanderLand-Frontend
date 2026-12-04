"use client";

import Link from "next/link";
import { Save, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import React from "react";

const fieldClass =
  "h-9 rounded-[2px] border border-neutral-200 bg-[#F8FAFC] px-3 text-sm text-neutral-900 shadow-none placeholder:text-neutral-400 focus-visible:border-brand focus-visible:ring-3 focus-visible:ring-brand/20";

const categories = [
  "Beach",
  "Mountain",
  "City",
  "Desert",
  "Island",
  "Adventure",
];

const AddDestinationPage = () => {
  const handleSubmit = async (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log("submit fired");

    const data = Object.fromEntries(
      new FormData(event.currentTarget).entries(),
    );
    console.log("form data:", data);

    try {
      const res = await fetch("http://localhost:6969/add-destination", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      console.log("status:", res.status);
      const json = await res.json();
      console.log("response:", json);
    } catch (error) {
      console.error("POST /add-destination failed:", error);
    }
  };

  return (
    <section className="bg-white py-12 sm:py-14 lg:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-20">
        <h1 className="font-heading text-3xl font-light tracking-tight text-neutral-900 sm:text-4xl lg:text-[40px]">
          Add New Travel Package
        </h1>

        <div className="mx-auto mt-10 w-full max-w-[576px] border border-neutral-200 bg-white p-5 shadow-sm sm:mt-14 sm:p-7">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <Label
                htmlFor="destination-name"
                className="text-[13px] font-medium text-neutral-900"
              >
                Destination Name
              </Label>
              <Input
                id="destination-name"
                name="destinationName"
                placeholder="Bali Paradise"
                className={`mt-2 ${fieldClass}`}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label
                  htmlFor="country"
                  className="text-[13px] font-medium text-neutral-900"
                >
                  Country
                </Label>
                <Input
                  id="country"
                  name="country"
                  placeholder="Indonesia"
                  className={`mt-2 ${fieldClass}`}
                />
              </div>

              <div>
                <Label
                  htmlFor="category"
                  className="text-[13px] font-medium text-neutral-900"
                >
                  Category
                </Label>
                <Select name="category">
                  <SelectTrigger
                    id="category"
                    className={`mt-2 data-[size=default]:h-9 ${fieldClass}`}
                  >
                    <SelectValue placeholder="Beach" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label
                  htmlFor="price"
                  className="text-[13px] font-medium text-neutral-900"
                >
                  Price (USD)
                </Label>
                <Input
                  id="price"
                  name="price"
                  inputMode="numeric"
                  placeholder="e.g., 1299"
                  className={`mt-2 ${fieldClass}`}
                />
              </div>

              <div>
                <Label
                  htmlFor="duration"
                  className="text-[13px] font-medium text-neutral-900"
                >
                  Duration
                </Label>
                <Input
                  id="duration"
                  name="duration"
                  placeholder="e.g., 7 Days/6 Nights"
                  className={`mt-2 ${fieldClass}`}
                />
              </div>
            </div>

            <div>
              <Label
                htmlFor="departure-date"
                className="text-[13px] font-medium text-neutral-900"
              >
                Departure Date
              </Label>
              <Input
                id="departure-date"
                name="departureDate"
                type="date"
                className={`mt-2 ${fieldClass} [&::-webkit-calendar-picker-indicator]:hidden`}
              />
            </div>

            <div>
              <Label
                htmlFor="image-url"
                className="text-[13px] font-medium text-neutral-900"
              >
                Image URL
              </Label>
              <Input
                id="image-url"
                name="imageUrl"
                type="url"
                placeholder="https://example.com/image.jpg"
                className={`mt-2 ${fieldClass}`}
              />
            </div>

            <div>
              <Label
                htmlFor="description"
                className="text-[13px] font-medium text-neutral-900"
              >
                Description
              </Label>
              <Textarea
                id="description"
                name="description"
                placeholder="Describe the travel experience..."
                className="mt-2 min-h-[120px] resize-none rounded-[2px] border border-neutral-200 bg-[#F8FAFC] px-3 py-2.5 text-sm text-neutral-900 shadow-none placeholder:text-neutral-400 focus-visible:border-brand focus-visible:ring-3 focus-visible:ring-brand/20"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <Button
                nativeButton={false}
                variant="outline"
                render={<Link href="/destinations" />}
                className="h-9 gap-2 rounded-[2px] border-red-300 px-4 text-[13px] font-medium text-red-500 hover:bg-red-50 hover:text-red-500"
              >
                <Trash2 className="size-4" />
                Cancel
              </Button>
              <Button
                type="submit"
                className="h-9 gap-2 rounded-[2px] bg-brand px-4 text-[13px] font-medium text-white hover:bg-brand/90"
              >
                <Save className="size-4" />
                Add Travel Package
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default AddDestinationPage;
