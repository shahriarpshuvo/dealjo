"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useRef } from "react";
import { easeOut, press } from "@/components/app/money-parts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectItem, SelectPopup, SelectTrigger, SelectValue } from "@/components/ui/select";
import { type ShopDetails, timezones } from "@/lib/data-settings";
import { cn } from "@/lib/utils";
import { Collapse, initials, Row, Rows, Section, useReduce } from "./parts";
import { useDark } from "./use-dark";

export type ShopDraft = ShopDetails & { logo: string | null };

export function shopErrors(draft: ShopDraft) {
  return {
    name: draft.name.trim() ? null : "Give your shop a name.",
    address: draft.address.trim().length > 5 ? null : "Add a street address so customers can find you.",
  };
}

function FieldError({ id, children }: { id: string; children: string | null }) {
  return (
    <Collapse show={Boolean(children)}>
      <p className="pt-1.5 text-destructive text-xs" id={id}>
        {children}
      </p>
    </Collapse>
  );
}

function ShopMark({ name, logo }: { name: string; logo: string | null }) {
  const reduce = useReduce();
  const text = initials(name || "?");
  return (
    <span className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-foreground font-bold text-background text-xs">
      {logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img alt="" className="size-full object-cover" src={logo} />
      ) : (
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -8 }}
            initial={{ opacity: 0, y: reduce ? 0 : 8 }}
            key={text}
            transition={{ duration: 0.18, ease: easeOut }}
          >
            {text}
          </motion.span>
        </AnimatePresence>
      )}
    </span>
  );
}

export function ShopPanel({ draft, setDraft }: { draft: ShopDraft; setDraft: (fn: (d: ShopDraft) => ShopDraft) => void }) {
  const errors = shopErrors(draft);
  const ids = useId();
  const dark = useDark();
  const fileRef = useRef<HTMLInputElement>(null);

  return (
    <Section description="Shown on texts, receipts and your review links." title="Shop details">
      <Rows>
        <Row help="Square image, at least 128px. Initials until you add one." label="Logo">
          <ShopMark logo={draft.logo} name={draft.name} />
          <input
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) setDraft((d) => ({ ...d, logo: URL.createObjectURL(file) }));
              e.target.value = "";
            }}
            ref={fileRef}
            type="file"
          />
          {draft.logo && (
            <Button className={press} onClick={() => setDraft((d) => ({ ...d, logo: null }))} size="sm" variant="ghost">
              Remove
            </Button>
          )}
          <Button className={press} onClick={() => fileRef.current?.click()} size="sm" variant="outline">
            Upload
          </Button>
        </Row>
        <Row htmlFor={`${ids}-name`} label="Shop name" wide>
          <div className="w-full">
            <Input
              aria-describedby={errors.name ? `${ids}-name-error` : undefined}
              aria-invalid={Boolean(errors.name) || undefined}
              id={`${ids}-name`}
              onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
              value={draft.name}
            />
            <FieldError id={`${ids}-name-error`}>{errors.name}</FieldError>
          </div>
        </Row>
        <Row help="Your main shop. Each branch keeps its own address." htmlFor={`${ids}-address`} label="Address" wide>
          <div className="w-full">
            <Input
              aria-describedby={errors.address ? `${ids}-address-error` : undefined}
              aria-invalid={Boolean(errors.address) || undefined}
              id={`${ids}-address`}
              onChange={(e) => setDraft((d) => ({ ...d, address: e.target.value }))}
              value={draft.address}
            />
            <FieldError id={`${ids}-address-error`}>{errors.address}</FieldError>
          </div>
        </Row>
        <Row help="Texts never go out before 8am or after 8pm local time." label="Timezone" wide>
          <Select items={timezones} onValueChange={(v) => v && setDraft((d) => ({ ...d, timezone: v as string }))} value={draft.timezone}>
            <SelectTrigger aria-label="Timezone" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectPopup portalProps={{ className: cn(dark && "dark") }}>
              {timezones.map((t) => (
                <SelectItem key={t.value} value={t.value}>
                  {t.label}
                </SelectItem>
              ))}
            </SelectPopup>
          </Select>
        </Row>
      </Rows>
    </Section>
  );
}
