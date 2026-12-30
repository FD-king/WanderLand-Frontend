import { CallToAction } from "@/components/cta";
import FeaturedDestinations from "@/components/featured-destinations";
import { Hero } from "@/components/hero";
import { Testimonials } from "@/components/testimonials";
import { WhyChooseUs } from "@/components/why-choose-us";
import { Suspense } from "react";

export default function Home() {
  return (
    <>
      <Hero />
      <Suspense>
        <FeaturedDestinations />
      </Suspense>
      <WhyChooseUs />
      <Testimonials />
      <CallToAction />
    </>
  );
}
