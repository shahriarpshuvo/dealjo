import { CountUp } from "@/components/sections/local-mission/count-up";
import { ParallaxPhoto } from "@/components/sections/local-mission/parallax-photo";
import { Rise } from "@/components/sections/local-mission/rise";

export function LocalMission() {
  return (
    <section className="mx-auto w-full max-w-6xl scroll-mt-14 px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32" id="mission">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 className="max-w-xl text-balance font-bold text-3xl leading-tight tracking-tight sm:text-4xl">
          Helping local shops survive the AI era
        </h2>
        <p className="max-w-sm text-pretty text-base text-muted-foreground leading-relaxed md:text-end">
          Big chains use AI and data to keep every customer coming back, while the corner shop is left to guess.
        </p>
      </div>

      <div className="mt-12 grid gap-3 lg:mt-16 md:auto-rows-[minmax(14rem,auto)] md:grid-cols-6 lg:auto-rows-[minmax(17rem,auto)] lg:grid-cols-12 lg:gap-4">
        <Rise className="grid md:col-span-3 md:row-span-2 lg:col-span-5">
          <ParallaxPhoto
            alt="A florist in her apron arranging stems behind the counter of her shop"
            className="aspect-[4/5] rounded-3xl border md:aspect-auto md:h-full"
            imageClassName="object-[48%_50%]"
            sizes="(min-width: 1152px) 444px, (min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
            src="/photos/flor1.jpg"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/0" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6 lg:p-8">
              <p className="font-bold text-6xl leading-none tracking-tight lg:text-7xl">
                <CountUp decimals={1} suffix="%" value={98.2} />
              </p>
              <p className="mt-3 max-w-64 text-pretty text-base text-white/85 leading-snug">
                of Canadian employers are small businesses
              </p>
            </div>
          </ParallaxPhoto>
        </Rise>

        <Rise className="grid md:col-span-3 lg:col-span-4" delay={0.08}>
          <ParallaxPhoto
            alt="A barista pouring steamed milk into takeaway cups at a neighbourhood cafe"
            className="aspect-[3/2] rounded-2xl border md:aspect-auto md:h-full"
            imageClassName="object-[45%_50%]"
            shift={3}
            sizes="(min-width: 1152px) 352px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            src="/photos/cafe5.jpg"
          />
        </Rise>

        <Rise className="grid md:col-span-3 lg:col-span-3" delay={0.16}>
          <div className="flex h-full min-h-48 flex-col justify-between gap-8 rounded-2xl bg-ink p-5 text-white md:min-h-0 lg:p-6 dark:border dark:border-white/10">
            <p className="font-bold text-6xl leading-none tracking-tight lg:text-7xl">
              <CountUp decimals={1} value={5.8} />
              <span className="mt-1 block text-2xl">million</span>
            </p>
            <p className="text-pretty text-sm text-white/75 leading-relaxed">Canadians work for a small business</p>
          </div>
        </Rise>

        <Rise className="grid md:col-span-2 lg:col-span-3" delay={0.08}>
          <div className="flex h-full min-h-48 flex-col justify-between gap-8 rounded-2xl bg-green p-5 text-ink md:min-h-0 lg:p-6">
            <p className="font-bold text-6xl leading-none tracking-tight lg:text-7xl">
              <CountUp suffix="%" value={52} />
            </p>
            <p className="text-pretty text-sm leading-relaxed">
              of small businesses say weak demand is their biggest constraint
            </p>
          </div>
        </Rise>

        <Rise className="grid md:col-span-4 lg:col-span-4" delay={0.16}>
          <ParallaxPhoto
            alt="A stylist mixing hair colour by hand in a salon"
            className="aspect-[3/2] rounded-2xl border md:aspect-auto md:h-full"
            imageClassName="object-[50%_40%]"
            shift={3}
            sizes="(min-width: 1152px) 352px, (min-width: 1024px) 33vw, (min-width: 768px) 66vw, 100vw"
            src="/photos/salon2.jpg"
          />
        </Rise>
      </div>
    </section>
  );
}
