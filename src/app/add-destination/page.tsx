"use client";

import { useRouter } from "next/navigation";

import TravelPackageForm, {
  TravelPackageFormValues,
} from "@/components/travel-package-form";
import { authClient } from "@/lib/auth-client";

const AddDestinationPage = () => {
  const router = useRouter();

  const handleSubmit = async (values: TravelPackageFormValues) => {
    const { data, error } = await authClient.token();
    const token = data?.token;
    try {
      const res = await fetch("http://localhost:6969/add-destination", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(values),
      });

      if (!res.ok) {
        throw new Error(`POST /add-destination failed: ${res.status}`);
      }
      router.push("/destinations");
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
        <p className="mt-2 text-sm text-neutral-500 sm:text-base">
          Create a new travel package by filling in the details below
        </p>

        <div className="mx-auto mt-10 w-full max-w-[576px] border border-neutral-200 bg-white p-5 shadow-sm sm:mt-14 sm:p-7">
          <TravelPackageForm mode="add" onSubmit={handleSubmit} />
        </div>
      </div>
    </section>
  );
};

export default AddDestinationPage;
