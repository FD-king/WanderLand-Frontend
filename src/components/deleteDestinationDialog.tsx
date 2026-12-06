"use client";

import { Trash2, TriangleAlert, X } from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { redirect } from "next/navigation";
import { IDestination } from "@/types/destinationsType";

const DeleteDestinationDialog = ({
  destination,
}: {
  destination: IDestination;
}) => {
  const handleDelete = async () => {
    const res = await fetch(
      `http://localhost:6969/destinations/${destination._id}`,
      {
        method: "DELETE",
      },
    );
    const data = await res.json();
    if (data.acknowledged) {
      redirect("/destinations");
    }
  };
  return (
    <AlertDialog>
      <AlertDialogTrigger
        render={
          <Button
            variant="outline"
            className="h-9 gap-2 rounded-[2px] border-red-300 px-4 text-[13px] font-medium text-red-500 hover:bg-red-50 hover:text-red-500"
          />
        }
      >
        <X className="size-4" />
        Delete
      </AlertDialogTrigger>

      <AlertDialogContent
        size="default"
        className="w-[calc(100%-1.5rem)] gap-0 rounded-[4px] p-6 data-[size=default]:max-w-[440px] data-[size=default]:sm:max-w-[440px] sm:w-full"
      >
        <AlertDialogCancel
          variant="ghost"
          size="icon-sm"
          aria-label="Close"
          className="absolute top-4 right-4 border-0 text-neutral-400 hover:bg-transparent hover:text-neutral-600"
        >
          <X className="size-4" />
        </AlertDialogCancel>

        <AlertDialogHeader className="place-items-start gap-4 text-left">
          <div className="flex items-start gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-500">
              <TriangleAlert className="size-6" />
            </div>
            <AlertDialogTitle className="pt-2 font-heading text-xl font-normal tracking-tight text-neutral-900">
              Delete Travel Package
            </AlertDialogTitle>
          </div>

          <AlertDialogDescription className="text-left text-sm leading-6 text-neutral-500">
            Are you sure you want to delete{" "}
            <span className="font-semibold text-neutral-900">
              &quot;{destination.destinationName}&quot;
            </span>
            ? This action cannot be undone and will permanently remove this
            travel package from the system.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter className="mx-0 mt-6 mb-0 flex-row justify-end gap-3 rounded-none border-0 bg-transparent p-0">
          <AlertDialogCancel className="h-11 rounded-[2px] border-neutral-200 bg-white px-6 text-sm font-medium text-neutral-700 shadow-none hover:bg-neutral-50">
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            className="h-11 gap-2 rounded-[2px] bg-red-500 px-5 text-sm font-medium text-white hover:bg-red-600"
          >
            <Trash2 className="size-4" />
            Delete Package
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteDestinationDialog;
