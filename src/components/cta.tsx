import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"

export function CallToAction() {
  return (
    <section className="relative isolate flex min-h-[320px] w-full items-center justify-center overflow-hidden py-16 sm:min-h-[380px] md:min-h-[440px] lg:min-h-[484px]">
      <Image
        src="/CTA.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-black/55" />

      <div className="relative z-10 mx-auto flex w-full max-w-[760px] flex-col items-center px-4 text-center">
        <h2 className="font-heading text-4xl leading-tight font-light tracking-tight text-white sm:text-5xl lg:text-[54px]">
          Ready To Start Your Journey?
        </h2>
        <p className="mt-3 text-sm text-white/90 sm:text-base">
          Join thousands of travelers who have discovered the world with us
        </p>
        <Button
          nativeButton={false}
          render={<Link href="/destinations" />}
          className="mt-10 h-12 gap-2 rounded-none bg-white px-8 text-xs font-semibold tracking-[0.1em] text-neutral-900 uppercase hover:bg-neutral-100 lg:mt-14 lg:text-sm"
        >
          Book Your Trip Today
          <ArrowRight className="size-4" />
        </Button>
      </div>
    </section>
  )
}
