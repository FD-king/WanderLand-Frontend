"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Pencil } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import TravelPackageForm, {
  TravelPackageFormValues,
} from "@/components/travel-package-form";
import { IDestination } from "@/types/destinationsType";

interface EditDestinationDialogProps {
  destination: IDestination;
}

const EditDestinationDialog = ({ destination }: EditDestinationDialogProps) => {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);

  const handleSubmit = async (values: TravelPackageFormValues) => {
    try {
      const res = await fetch(
        `http://localhost:6969/destinations/${destination._id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        },
      );

      if (!res.ok) {
        throw new Error(`PUT /destinations/${destination._id} failed: ${res.status}`);
      }

      setOpen(false);
      router.refresh();
    } catch (error) {
      console.error("PUT /destinations failed:", error);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            variant="outline"
            className="h-9 gap-2 rounded-[2px] border-neutral-200 px-4 text-[13px] font-medium text-neutral-900 hover:bg-neutral-50"
          />
        }
      >
        <Pencil className="size-4" />
        Edit
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] gap-0 overflow-y-auto rounded-[2px] p-0 sm:max-w-[576px]">
        <DialogHeader className="px-6 pt-6 pb-5">
          <DialogTitle className="font-heading text-xl font-normal tracking-tight text-neutral-900">
            Update Travel Package
          </DialogTitle>
          <DialogDescription className="text-[13px]">
            Make changes to the travel package details below
          </DialogDescription>
        </DialogHeader>

        <div className="px-6 pb-6">
          <TravelPackageForm
            mode="edit"
            destination={destination}
            onSubmit={handleSubmit}
            onCancel={() => setOpen(false)}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EditDestinationDialog;
