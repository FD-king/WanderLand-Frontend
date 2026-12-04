import Image from "next/image"

const features = [
  {
    icon: "/ShieldCheck.png",
    title: "Safe & Secure",
    description:
      "Your safety is our priority with comprehensive travel insurance and 24/7 support.",
  },
  {
    icon: "/MapTrifold.png",
    title: "Expert Guides",
    description:
      "Local experts who bring destinations to life with authentic cultural insights.",
  },
  {
    icon: "/Headset.png",
    title: "24/7 Support",
    description:
      "Round-the-clock customer service to assist you wherever your journey takes you.",
  },
]

export function WhyChooseUs() {
  return (
    <section className="bg-[#EDFCFF] py-16 md:py-20 lg:py-[120px]">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-20">
        <div className="text-center">
          <h2 className="font-heading text-4xl font-light tracking-tight text-neutral-950 sm:text-5xl lg:text-[56px]">
            Why Choose Wanderlust
          </h2>
          <p className="mt-2 text-sm text-neutral-500 sm:text-base">
            Your trusted partner for exceptional travel experiences
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 md:grid-cols-3 lg:gap-[25px]">
          {features.map((feature) => (
            <div key={feature.title} className="bg-white p-6 sm:p-8 lg:p-10">
              <Image
                src={feature.icon}
                alt=""
                width={48}
                height={48}
                className="size-[30px]"
              />
              <h3 className="mt-8 font-heading text-xl font-normal text-neutral-900 sm:mt-9 lg:mt-10 lg:text-2xl">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-neutral-500">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
