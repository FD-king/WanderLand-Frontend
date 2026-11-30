import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const searchFields = [
  { id: "location", label: "Location", placeholder: "Address, City Or Zip" },
  { id: "date", label: "Date/Duration", placeholder: "Anytime/3 Days" },
  { id: "budget", label: "Budget", placeholder: "$0-$3000" },
  { id: "people", label: "People", placeholder: "5-10" },
]

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[560px] w-full flex-col overflow-hidden md:min-h-[640px] xl:min-h-[720px]">
      <Image
        src="/Wanderlust (1)/Rectangle 1.png"
        alt="Aerial view of a turquoise bay surrounded by forested hills"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-black/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />

      <div className="relative z-10 mx-auto flex w-full min-w-0 max-w-[1440px] flex-1 flex-col px-4 sm:px-8">
        <div className="flex w-full min-w-0 flex-1 flex-col items-center justify-center px-2 pt-12 pb-10 text-center sm:px-6 md:pb-14">
          <h1 className="font-heading text-[40px] leading-[1.08] font-light tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-[88px]">
            <span className="block">Discover Your</span>
            <span className="block">Next Adventure</span>
          </h1>

          <p className="mt-4 w-full max-w-[580px] text-sm leading-6 text-white/90 sm:mt-6 sm:text-base sm:leading-7">
            Explore breathtaking destinations and create unforgettable memories
            with our curated travel experiences.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:mt-8 sm:gap-3">
            <Button
              nativeButton={false}
              render={<Link href="/destinations" />}
              className="group/button h-10 rounded-none bg-brand px-4 text-[11px] font-semibold tracking-[0.12em] text-white uppercase hover:bg-brand/90 sm:px-5 sm:text-xs"
            >
              Explore Now
              <ArrowRight className="size-4 transition-transform group-hover/button:translate-x-0.5" />
            </Button>
            <Button
              nativeButton={false}
              render={<Link href="/destinations" />}
              variant="outline"
              className="h-10 rounded-none border-white/30 bg-white/20 px-4 text-[11px] font-semibold tracking-[0.12em] text-white uppercase backdrop-blur-sm hover:bg-white/30 hover:text-white sm:px-5 sm:text-xs"
            >
              View Destination
            </Button>
          </div>
        </div>

        <div
          role="search"
          className="grid w-full grid-cols-2 overflow-hidden border border-white/20 bg-white/30 backdrop-blur-md lg:grid-cols-[repeat(4,1fr)_auto]"
        >
          {searchFields.map((field) => (
            <div
              key={field.id}
              className="flex min-w-0 flex-col justify-center gap-1 border-b border-white/25 px-4 py-3 text-left even:border-l sm:px-6 lg:border-b-0 lg:border-l lg:first:border-l-0"
            >
              <Label
                htmlFor={`hero-search-${field.id}`}
                className="text-[11px] font-semibold text-white sm:text-xs"
              >
                {field.label}
              </Label>
              <Input
                id={`hero-search-${field.id}`}
                placeholder={field.placeholder}
                className="h-5 rounded-none border-0 bg-transparent p-0 text-[11px] text-white shadow-none placeholder:text-white/80 focus-visible:border-0 focus-visible:ring-0 sm:text-xs"
              />
            </div>
          ))}

          <Button
            type="button"
            className="col-span-2 h-14 rounded-none bg-brand px-8 text-sm font-medium text-white hover:bg-brand/90 lg:col-span-1 lg:h-auto"
          >
            Search
          </Button>
        </div>
      </div>
    </section>
  )
}
