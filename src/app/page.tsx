import { CallToAction } from "@/components/cta";
import { Hero } from "@/components/hero";
import { Testimonials } from "@/components/testimonials";
import { WhyChooseUs } from "@/components/why-choose-us";

export default function Home() {
  return (
    <>
      <Hero />
      <WhyChooseUs />
      <Testimonials />
      <CallToAction />
    </>
  );
}
