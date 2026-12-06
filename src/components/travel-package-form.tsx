"use client";

import * as React from "react";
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
import { IDestination } from "@/types/destinationsType";

export const travelPackageCategories = [
  "Beach",
  "Mountain",
  "City",
  "Desert",
  "Island",
  "Adventure",
] as const;

export type TravelPackageFormValues = Omit<IDestination, "_id">;

const fieldClass =
  "h-9 rounded-[2px] border border-neutral-200 bg-[#F8FAFC] px-3 text-sm text-neutral-900 shadow-none placeholder:text-neutral-400 focus-visible:border-brand focus-visible:ring-3 focus-visible:ring-brand/20";

const labelClass = "text-[13px] font-medium text-neutral-900";

interface TravelPackageFormProps {
  mode: "add" | "edit";
  destination?: Partial<TravelPackageFormValues>;
  onSubmit: (values: TravelPackageFormValues) => void | Promise<void>;
  onCancel?: () => void;
  cancelHref?: string;
  submitLabel?: string;
  className?: string;
}

const TravelPackageForm = ({
  mode,
  destination,
  onSubmit,
  onCancel,
  cancelHref = "/destinations",
  submitLabel,
  className,
}: TravelPackageFormProps) => {
  const formId = React.useId();
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const fieldId = (name: string) => `${formId}-${name}`;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const data = Object.fromEntries(
      new FormData(event.currentTarget).entries(),
    );

    const values: TravelPackageFormValues = {
      destinationName: String(data.destinationName ?? ""),
      country: String(data.country ?? ""),
      category: String(data.category ?? "") as TravelPackageFormValues["category"],
      price: Number(data.price) || 0,
      duration: String(data.duration ?? ""),
      departureDate: String(data.departureDate ?? ""),
      imageUrl: String(data.imageUrl ?? ""),
      description: String(data.description ?? ""),
    };

    setIsSubmitting(true);

    try {
      await onSubmit(values);
    } finally {
      setIsSubmitting(false);
    }
  };

  const departureDate = destination?.departureDate?.slice(0, 10) ?? "";

  return (
    <form
      onSubmit={handleSubmit}
      className={className ?? "space-y-5"}
      noValidate
    >
      <div>
        <Label htmlFor={fieldId("destination-name")} className={labelClass}>
          Destination Name
        </Label>
        <Input
          id={fieldId("destination-name")}
          name="destinationName"
          placeholder="Bali Paradise"
          defaultValue={destination?.destinationName ?? ""}
          className={`mt-2 ${fieldClass}`}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor={fieldId("country")} className={labelClass}>
            Country
          </Label>
          <Input
            id={fieldId("country")}
            name="country"
            placeholder="Indonesia"
            defaultValue={destination?.country ?? ""}
            className={`mt-2 ${fieldClass}`}
          />
        </div>

        <div>
          <Label htmlFor={fieldId("category")} className={labelClass}>
            Category
          </Label>
          <Select name="category" defaultValue={destination?.category ?? null}>
            <SelectTrigger
              id={fieldId("category")}
              className={`mt-2 data-[size=default]:h-9 ${fieldClass}`}
            >
              <SelectValue placeholder="Beach" />
            </SelectTrigger>
            <SelectContent>
              {travelPackageCategories.map((category) => (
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
          <Label htmlFor={fieldId("price")} className={labelClass}>
            Price (USD)
          </Label>
          <Input
            id={fieldId("price")}
            name="price"
            inputMode="numeric"
            placeholder="e.g., 1299"
            defaultValue={destination?.price ?? ""}
            className={`mt-2 ${fieldClass}`}
          />
        </div>

        <div>
          <Label htmlFor={fieldId("duration")} className={labelClass}>
            Duration
          </Label>
          <Input
            id={fieldId("duration")}
            name="duration"
            placeholder="e.g., 7 Days/6 Nights"
            defaultValue={destination?.duration ?? ""}
            className={`mt-2 ${fieldClass}`}
          />
        </div>
      </div>

      <div>
        <Label htmlFor={fieldId("departure-date")} className={labelClass}>
          Departure Date
        </Label>
        <Input
          id={fieldId("departure-date")}
          name="departureDate"
          type="date"
          defaultValue={departureDate}
          className={`mt-2 ${fieldClass} [&::-webkit-calendar-picker-indicator]:hidden`}
        />
      </div>

      <div>
        <Label htmlFor={fieldId("image-url")} className={labelClass}>
          Image URL
        </Label>
        <Input
          id={fieldId("image-url")}
          name="imageUrl"
          type="url"
          placeholder="https://example.com/image.jpg"
          defaultValue={destination?.imageUrl ?? ""}
          className={`mt-2 ${fieldClass}`}
        />
      </div>

      <div>
        <Label htmlFor={fieldId("description")} className={labelClass}>
          Description
        </Label>
        <Textarea
          id={fieldId("description")}
          name="description"
          placeholder="Describe the travel experience..."
          defaultValue={destination?.description ?? ""}
          className="mt-2 min-h-[120px] resize-none rounded-[2px] border border-neutral-200 bg-[#F8FAFC] px-3 py-2.5 text-sm text-neutral-900 shadow-none placeholder:text-neutral-400 focus-visible:border-brand focus-visible:ring-3 focus-visible:ring-brand/20"
        />
      </div>

      <div className="flex justify-end gap-3 pt-2">
        {onCancel ? (
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            className="h-9 gap-2 rounded-[2px] border-red-300 px-4 text-[13px] font-medium text-red-500 hover:bg-red-50 hover:text-red-500"
          >
            <Trash2 className="size-4" />
            Cancel
          </Button>
        ) : (
          <Button
            nativeButton={false}
            variant="outline"
            render={<Link href={cancelHref} />}
            className="h-9 gap-2 rounded-[2px] border-red-300 px-4 text-[13px] font-medium text-red-500 hover:bg-red-50 hover:text-red-500"
          >
            <Trash2 className="size-4" />
            Cancel
          </Button>
        )}

        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-9 gap-2 rounded-[2px] bg-brand px-4 text-[13px] font-medium text-white hover:bg-brand/90"
        >
          <Save className="size-4" />
          {submitLabel ?? (mode === "edit" ? "Save Changes" : "Add Travel Package")}
        </Button>
      </div>
    </form>
  );
};

export default TravelPackageForm;
