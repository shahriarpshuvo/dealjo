import { FloatingIcons } from "@/components/sections/customer-experience/floating-icons";
import { Reveal } from "@/components/sections/lower/reveal";
import { PhoneGallery } from "@/components/sections/customer-experience/phone-gallery";

export function CustomerExperience() {
  return (
    <section
      aria-label="Customer experience"
      className="mx-auto w-full max-w-6xl scroll-mt-14 overflow-x-clip px-6 lg:px-8 py-20 md:py-28 lg:py-32"
      id="experience"
    >
      <Reveal className="mx-auto max-w-2xl text-center">
        <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
          Your shop, in your customer's pocket.
        </h2>
        <p className="mt-4 text-pretty text-base text-muted-foreground sm:text-lg">
          One scan at the counter, nothing to download. Every screen carries your name, not ours.
        </p>
      </Reveal>
      <div className="relative mt-12 lg:mt-32 lg:mb-20">
        <FloatingIcons />
        <PhoneGallery />
      </div>
    </section>
  );
}
