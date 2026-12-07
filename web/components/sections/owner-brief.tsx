import { GlobeIcon, LockIcon, MailIcon, MessageSquareIcon, PercentIcon, WalletIcon } from "lucide-react";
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
      <div className="mx-auto flex min-h-[640px] w-full max-w-6xl flex-col justify-end gap-10 px-4 py-20 sm:px-6 md:min-h-[640px] md:justify-center lg:min-h-[740px] lg:px-8 lg:py-28">
        <div className="max-w-md">
          <h2 className="text-balance font-bold text-3xl leading-tight tracking-tight sm:text-4xl">
            You set the rules. DealJo does the rest.
          </h2>
          <p className="mt-3 text-base text-white/80">
            Written in your voice, inside your limits. Nothing goes out until you tap approve.
          </p>
        </div>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
          <BriefMessages
            broughtBack={shop.broughtBack}
            drifting={shop.drifting}
            ownerFirstName={shop.owner.split(" ")[0]}
            revenue="$3,120"
            shopName={shop.name}
          />
          <div className="w-full max-w-sm rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
            <p className="font-bold text-sm">Your rules</p>
            <ul className="mt-3 flex flex-col gap-2.5 text-sm">
              <li className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2.5 text-white/80">
                  <PercentIcon aria-hidden className="size-4" />
                  Maximum discount
                </span>
                <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-bold tabular-nums">10%</span>
              </li>
              <li className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2.5 text-white/80">
                  <LockIcon aria-hidden className="size-4" />
                  Loyal regulars
                </span>
                <span className="rounded-full bg-white/15 px-2.5 py-0.5">Never discounted</span>
              </li>
            </ul>
            <p className="mt-4 text-white/60 text-xs">Where DealJo may reach customers</p>
            <ul className="mt-2 grid grid-cols-2 gap-2 text-sm">
              {[
                { icon: MessageSquareIcon, label: "SMS" },
                { icon: MailIcon, label: "Email" },
                { icon: WalletIcon, label: "Wallet pass" },
                { icon: GlobeIcon, label: "Customer page" },
              ].map((channel) => (
                <li className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2" key={channel.label}>
                  <channel.icon aria-hidden className="size-4 text-green" />
                  {channel.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
