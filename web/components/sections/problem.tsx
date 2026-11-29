import { CountStats } from "@/components/sections/problem/count-stats";

export function Problem() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24" id="problem">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-balance font-bold text-3xl leading-tight tracking-tight sm:text-4xl">
          Most first visits never get a second.
        </h2>
        <p className="mt-4 text-pretty text-base text-muted-foreground sm:text-lg">
          Regulars slip from weekly to monthly, then stop. Loyalty cards wait for them to come back on their own.
        </p>
      </div>
      <div className="mt-10 lg:mt-14">
        <CountStats />
      </div>
    </section>
  );
}
