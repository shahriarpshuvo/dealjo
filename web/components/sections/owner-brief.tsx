import Image from "next/image";

import { BriefMessages } from "@/components/sections/owner-brief/brief-messages";
import { shop } from "@/lib/dashboard-data";

import photo from "@/public/images/brief/owner-phone.jpg";

export function OwnerBrief() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-ink text-white" id="owner-brief">
      <Image
        alt="A cafe owner on the phone, jotting notes in a notebook"
        className="-z-10 object-cover object-[62%_center]"
        fill
        placeholder="blur"
        sizes="100vw"
        src={photo}
      />
      <div className="-z-10 absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/20 md:bg-gradient-to-r md:from-black/85 md:via-black/45 md:to-transparent" />
      <div className="mx-auto flex min-h-[640px] w-full max-w-6xl flex-col justify-end gap-8 px-4 py-16 sm:px-6 md:min-h-[600px] md:justify-center lg:min-h-[680px] lg:px-8 lg:py-24">
        <div className="max-w-md">
          <h2 className="text-balance font-bold text-3xl leading-tight tracking-tight sm:text-4xl">
            Written in your voice. Sent when you say so.
          </h2>
          <p className="mt-3 text-base text-white/80">Nothing goes out until you tap approve.</p>
        </div>
        <BriefMessages
          broughtBack={shop.broughtBack}
          drifting={shop.drifting}
          ownerFirstName={shop.owner.split(" ")[0]}
          revenue="$3,120"
          shopName={shop.name}
        />
      </div>
    </section>
  );
}
