"use client";

import { GlobeIcon, MailIcon, MessageSquareIcon, WalletIcon } from "lucide-react";
import { NotificationMatrix } from "@/components/notification-matrix";
import { rulesChannels, rulesDefaults, rulesFooter, rulesGroups, rulesLimit, shop } from "@/lib/sample-data";

const channels = [
  { id: rulesChannels[0].id, label: rulesChannels[0].label, icon: MessageSquareIcon },
  { id: rulesChannels[1].id, label: rulesChannels[1].label, icon: MailIcon },
  { id: rulesChannels[2].id, label: rulesChannels[2].label, shortLabel: "Wallet", icon: WalletIcon },
  { id: rulesChannels[3].id, label: rulesChannels[3].label, shortLabel: "Page", icon: GlobeIcon },
];

export function Rules() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-16 lg:px-8 lg:py-24" id="rules">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 className="max-w-xl font-bold text-3xl leading-tight tracking-tight sm:text-4xl">
          You set the rules.
          <br />
          DealJo does the rest.
        </h2>
        <p className="max-w-md text-base text-muted-foreground leading-relaxed md:text-end">
          You never design a campaign.
          <br />
          Approve suggestions, set limits, read the results.
        </p>
      </div>
      <NotificationMatrix
        channels={channels}
        className="mt-10"
        defaultValue={rulesDefaults}
        description="Choose where each automation may reach a customer."
        footer={rulesFooter}
        groups={rulesGroups}
        limit={rulesLimit}
        savedLabel="Rules saved"
        title={`Rules for ${shop.name}`}
      />
    </section>
  );
}
