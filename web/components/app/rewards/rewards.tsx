"use client";

import { CheckIcon, PlusIcon } from "lucide-react";
import { useState } from "react";
import { useDashboard } from "@/components/app/dashboard-store";
import { card, Tween } from "@/components/app/money-parts";
import { PageHeader } from "@/components/app/page-header";
import { useDark } from "@/components/app/rewards/use-dark";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogDescription, DialogFooter, DialogHeader, DialogPanel, DialogPopup, DialogTitle } from "@/components/ui/dialog";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NumberField, NumberFieldDecrement, NumberFieldGroup, NumberFieldIncrement, NumberFieldInput } from "@/components/ui/number-field";
import { Select, SelectItem, SelectPopup, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { type Reward, type RewardType, rewards as seed, rewardTypes, stampCard } from "@/lib/data-rewards";
import { cn } from "@/lib/utils";

const ord = (n: number) => `${n}${n % 10 === 1 && n !== 11 ? "st" : n % 10 === 2 && n !== 12 ? "nd" : n % 10 === 3 && n !== 13 ? "rd" : "th"}`;
const int = (n: number) => Math.round(n).toLocaleString("en-US");
const typeLabel = (t: RewardType) => rewardTypes.find((r) => r.value === t)?.label ?? t;

export function Rewards() {
  const { scale, branchName, branchId } = useDashboard();
  const dark = useDark();
  const [stamps, setStamps] = useState(stampCard.stampsNeeded);
  const [list, setList] = useState<Reward[]>(seed);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [type, setType] = useState<RewardType>("free-item");
  const [value, setValue] = useState("");

  const live = list.filter((r) => r.on);
  const redeemed = live.reduce((s, r) => s + scale(r.redeemed), 0);

  const add = () => {
    if (!name.trim()) return;
    setList((l) => [
      ...l,
      { id: `r${Date.now()}`, name: name.trim(), type, value: value.trim() || typeLabel(type), audience: "Everyone", redeemed: 0, on: true },
    ]);
    setName("");
    setValue("");
    setType("free-item");
    setOpen(false);
  };

  return (
    <>
      <PageHeader
        action={
          <Button onClick={() => setOpen(true)} size="sm">
            <PlusIcon />
            Add reward
          </Button>
        }
        title="Rewards"
      >
        The membership customers join once a nudge brings them back{branchId === "all" ? "" : ` to ${branchName}`}.{" "}
        <span className="font-medium text-foreground">{int(scale(stampCard.activeCards))} active members</span>.
      </PageHeader>

      <section className={cn(card, "flex flex-col gap-5 p-5")}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex min-w-0 flex-col gap-1">
            <h3 className="font-bold font-heading">
              Buy {stamps}, the {ord(stamps + 1)} is free
            </h3>
            <p className="text-muted-foreground text-sm">Every purchase at the till adds a stamp automatically.</p>
          </div>
          <NumberField className="w-36" max={20} min={3} onValueChange={(v) => setStamps(v ?? 3)} value={stamps}>
            <Label className="text-muted-foreground text-xs">Stamps needed</Label>
            <NumberFieldGroup>
              <NumberFieldDecrement />
              <NumberFieldInput />
              <NumberFieldIncrement />
            </NumberFieldGroup>
          </NumberField>
        </div>
        <div aria-label={`${stamps} stamps then a free drink`} className="flex flex-wrap gap-2" role="img">
          {Array.from({ length: stamps }, (_, i) => (
            <span className="flex size-9 items-center justify-center rounded-full border bg-secondary" key={i}>
              <span className="size-2.5 rounded-full bg-green" />
            </span>
          ))}
          <span className="flex size-9 items-center justify-center rounded-full border border-dashed text-muted-foreground text-xs">Free</span>
        </div>
        <div className="grid grid-cols-2 gap-4 border-t pt-4">
          <div className="flex flex-col gap-1">
            <span className="text-muted-foreground text-sm">Active cards</span>
            <span className="font-bold font-heading text-xl tabular-nums">
              <Tween format={int} value={scale(stampCard.activeCards)} />
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-muted-foreground text-sm">Redeemed this month</span>
            <span className="font-bold font-heading text-xl tabular-nums">
              <Tween format={int} value={scale(stampCard.redeemedThisMonth)} />
            </span>
          </div>
        </div>
      </section>

      <section className={cn(card, "flex flex-col")}>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b p-5">
          <h3 className="font-bold font-heading">Perks and offers</h3>
          <p className="text-muted-foreground text-sm tabular-nums">
            {live.length} of {list.length} on, {int(redeemed)} redeemed this month
          </p>
        </div>
        <ul className="divide-y">
          {list.map((r) => (
            <li className="flex items-start gap-4 p-5" key={r.id}>
              <div className="flex min-w-0 flex-1 flex-col gap-1 @2xl:flex-row @2xl:items-center @2xl:gap-6">
                <div className="flex min-w-0 flex-col gap-1 @2xl:w-64">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={cn("font-medium", !r.on && "text-muted-foreground")}>{r.name}</span>
                    <Badge variant="outline">{typeLabel(r.type)}</Badge>
                  </div>
                  <span className="text-muted-foreground text-sm">{r.value}</span>
                </div>
                <span className="min-w-0 flex-1 text-muted-foreground text-sm">{r.audience}</span>
                <span className="text-sm tabular-nums">
                  {int(scale(r.redeemed))} <span className="text-muted-foreground">redeemed</span>
                </span>
              </div>
              <Switch
                aria-label={`Turn ${r.name} ${r.on ? "off" : "on"}`}
                checked={r.on}
                className="mt-0.5"
                onCheckedChange={(on) => setList((l) => l.map((x) => (x.id === r.id ? { ...x, on } : x)))}
              />
            </li>
          ))}
        </ul>
      </section>

      <Dialog onOpenChange={setOpen} open={open}>
        <DialogPopup className={cn(dark && "dark")}>
          <form
            className="contents"
            onSubmit={(e) => {
              e.preventDefault();
              add();
            }}
          >
            <DialogHeader>
              <DialogTitle>Add reward</DialogTitle>
              <DialogDescription>It goes live straight away. You can turn it off any time.</DialogDescription>
            </DialogHeader>
            <DialogPanel className="flex flex-col gap-4">
              <Field>
                <FieldLabel>Name</FieldLabel>
                <Input onChange={(e) => setName(e.target.value)} placeholder="Morning loyalty boost" required value={name} />
              </Field>
              <Field>
                <FieldLabel>Type</FieldLabel>
                <Select items={rewardTypes} onValueChange={(v) => v && setType(v as RewardType)} value={type}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectPopup className={cn(dark && "dark")}>
                    {rewardTypes.map((t) => (
                      <SelectItem key={t.value} value={t.value}>
                        {t.label}
                      </SelectItem>
                    ))}
                  </SelectPopup>
                </Select>
              </Field>
              <Field>
                <FieldLabel>Value</FieldLabel>
                <Input onChange={(e) => setValue(e.target.value)} placeholder="Free drip coffee" value={value} />
              </Field>
            </DialogPanel>
            <DialogFooter>
              <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
              <Button disabled={!name.trim()} type="submit">
                <CheckIcon />
                Add reward
              </Button>
            </DialogFooter>
          </form>
        </DialogPopup>
      </Dialog>
    </>
  );
}
