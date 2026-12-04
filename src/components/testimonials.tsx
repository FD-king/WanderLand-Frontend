import Image from "next/image";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials = [
  {
    quote:
      "The Bali Trip Was Absolutely Magical! Every Detail Was Perfectly Planned. The Resorts Were Luxurious And The Cultural Experiences Were Unforgettable.",
    name: "Michael Chen",
    location: "Singapore",
    image: "/person2.png",
  },
  {
    quote:
      "Swiss Alps Adventure Exceeded All Expectations. The Mountain Views Were Breathtaking And Our Guide Was Incredibly Knowledgeable. Highly Recommend!",
    name: "Sarah Johnson",
    location: "New York, USA",
    image: "/person1.png",
  },
];

// Repeated so the carousel always has enough slides to scroll.
const slides = Array.from({ length: 4 }, () => testimonials).flat();

export function Testimonials() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="bg-white py-16 md:py-20 lg:py-[120px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-20">
        <Carousel
          aria-label="Traveler testimonials"
          opts={{ align: "start", loop: true }}
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2
                id="testimonials-heading"
                className="font-heading text-4xl font-light tracking-tight text-neutral-950 sm:text-5xl lg:text-[56px]"
              >
                What Travelers Say
              </h2>
              <p className="mt-2 text-sm text-neutral-500 sm:text-base">
                Real experiences from our happy travelers
              </p>
            </div>

            <div className="flex gap-3 lg:gap-5">
              <CarouselPrevious
                size="icon-lg"
                className="static size-10 rounded-full border-neutral-200 text-neutral-500 hover:bg-neutral-50 lg:size-14"
              />
              <CarouselNext
                size="icon-lg"
                className="static size-10 rounded-full border-neutral-200 text-neutral-500 hover:bg-neutral-50 lg:size-14"
              />
            </div>
          </div>

          <CarouselContent className="-ml-4 mt-10 lg:-ml-[30px] lg:mt-12">
            {slides.map((testimonial, index) => (
              <CarouselItem
                key={`${testimonial.name}-${index}`}
                className="basis-full pl-4 md:basis-1/2 lg:pl-[30px]"
              >
                <article className="flex h-full gap-4 border border-neutral-200 bg-white p-5 sm:gap-6 sm:p-6 lg:min-h-[315px]">
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <blockquote className="text-sm leading-6 text-neutral-700 sm:text-base sm:leading-7">
                      &quot;{testimonial.quote}&quot;
                    </blockquote>
                    <div className="mt-6">
                      <p className="text-sm text-brand sm:text-base">
                        <span className="mr-1.5">—</span>
                        {testimonial.name}
                      </p>
                      <p className="mt-1 text-xs text-neutral-500 sm:text-sm">
                        {testimonial.location}
                      </p>
                    </div>
                  </div>

                  <div className="relative w-[36%] shrink-0 overflow-hidden md:w-[37%]">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      sizes="(min-width: 768px) 25vw, 36vw"
                      className="object-cover"
                    />
                  </div>
                </article>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}
