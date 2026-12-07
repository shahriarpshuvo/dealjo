import { DriftVisual } from "@/components/sections/ai-engine/drift";
import { MomentVisual } from "@/components/sections/ai-engine/moment";
import { OfferVisual } from "@/components/sections/ai-engine/offer";
import { ProofVisual } from "@/components/sections/ai-engine/proof";
import { RhythmVisual } from "@/components/sections/ai-engine/rhythm";
import { Reveal, Tile } from "@/components/sections/ai-engine/shared";
import { VoiceVisual } from "@/components/sections/ai-engine/voice";

export function AiEngine() {
  return (
    <section aria-labelledby="ai-title" className="scroll-mt-14 bg-ink text-white" id="ai">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32">
        <Reveal className="flex max-w-3xl flex-col gap-5">
          <h2
            className="text-balance font-bold text-4xl leading-tight tracking-tight sm:text-5xl lg:text-6xl"
            id="ai-title"
          >
            AI demand generation for local shops
          </h2>
          <p className="max-w-xl text-pretty text-lg text-white/70 leading-relaxed">
            DealJo learns every regular's rhythm, spots who is slipping, and brings them back before they are gone.
          </p>
        </Reveal>
        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-20 lg:grid-cols-6 lg:gap-6">
          <Tile
            className="md:col-span-2 lg:col-span-4"
            index={0}
            line="Learns each regular's usual gap and spots the first missed visit."
            title="Rhythm prediction"
          >
            <RhythmVisual />
          </Tile>
          <Tile
            className="lg:col-span-2"
            index={1}
            line="Ranks who is slipping, most at risk first."
            title="Drift score"
          >
            <DriftVisual />
          </Tile>
          <Tile
            className="lg:col-span-2 lg:row-span-2"
            index={2}
            line="Short, warm messages that sound like you wrote them."
            title="Written in your voice"
          >
            <VoiceVisual />
          </Tile>
          <Tile
            className="lg:col-span-2"
            index={3}
            line="Sends at the hour each customer usually reads their messages."
            title="Best moment to send"
          >
            <MomentVisual />
          </Tile>
          <Tile
            className="lg:col-span-2"
            index={4}
            line="Picks the smallest offer that works, never past your maximum."
            title="Offers inside your limits"
          >
            <OfferVisual />
          </Tile>
          <Tile
            className="md:col-span-2 lg:col-span-4"
            index={5}
            line="Nudged customers are compared against a holdout group that got nothing."
            title="Proof, not guesses"
          >
            <ProofVisual />
          </Tile>
        </ul>
      </div>
    </section>
  );
}
