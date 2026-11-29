"use client";

import { EllipsisIcon, MapPinIcon, PlugIcon, PlusIcon, Trash2Icon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useState } from "react";
import { useDashboard } from "@/components/app/dashboard-store";
import { press } from "@/components/app/money-parts";
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Menu, MenuItem, MenuPopup, MenuSeparator, MenuTrigger } from "@/components/ui/menu";
import { Spinner } from "@/components/ui/spinner";
import { type SettingsBranch, settingsBranches, tillStatus } from "@/lib/data-settings";
import { cn } from "@/lib/utils";
import { Collapse, RollingNumber, Rows, Section, settingsSpring, Swap, TableHeadRow, useReduce } from "./parts";
import { useDark } from "./use-dark";

const grid = "@2xl:grid-cols-[minmax(0,1fr)_8rem_2rem]";

export function BranchesPanel({ limit, onUpgrade }: { limit: number; onUpgrade: () => void }) {
  const [branches, setBranches] = useState<SettingsBranch[]>(settingsBranches);
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [connecting, setConnecting] = useState<string | null>(null);
  const [removing, setRemoving] = useState<SettingsBranch | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const { branchId } = useDashboard();
  const reduce = useReduce();
  const dark = useDark();
  const ids = useId();
  const full = branches.length >= limit;

  useEffect(() => {
    if (!connecting) return;
    const id = connecting;
    const t = setTimeout(() => {
      setBranches((all) => all.map((b) => (b.id === id ? { ...b, status: "live", location: `Juniper ${b.name}` } : b)));
      setConnecting(null);
      setNotice("Till connected. Visits will show up within a few minutes.");
    }, 900);
    return () => clearTimeout(t);
  }, [connecting]);

  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(null), 2800);
    return () => clearTimeout(t);
  }, [notice]);

  const add = () => {
    const n = name.trim();
    if (!n || !address.trim()) return;
    setBranches((all) => [...all, { id: `b-${n.toLowerCase()}-${all.length}`, name: n, address: address.trim(), status: "offline", location: "" }]);
    setNotice(`${n} added. Connect its till so DealJo can learn its regulars.`);
    setName("");
    setAddress("");
    setAdding(false);
  };

  return (
    <>
      <Section
        action={
          <Button className={press} disabled={adding} onClick={() => (full ? onUpgrade() : setAdding(true))} size="sm" variant={full ? "outline" : "default"}>
            <PlusIcon />
            {full ? "Upgrade to add more" : "Add branch"}
          </Button>
        }
        description={
          <>
            <span className="tabular-nums">
              <RollingNumber value={branches.length} /> of {limit}
            </span>{" "}
            branches on your plan.
          </>
        }
        title="Branches"
      >
        <Rows>
          <Collapse show={adding}>
            <form
              className="flex flex-col gap-4 bg-muted/40 p-4"
              onKeyDown={(e) => e.key === "Escape" && setAdding(false)}
              onSubmit={(e) => {
                e.preventDefault();
                add();
              }}
            >
              <div className="grid gap-4 @2xl:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label className="font-normal" htmlFor={`${ids}-name`}>
                    Branch name
                  </Label>
                  <Input autoFocus id={`${ids}-name`} onChange={(e) => setName(e.target.value)} placeholder="e.g. Mission" value={name} />
                </div>
                <div className="flex flex-col gap-2">
                  <Label className="font-normal" htmlFor={`${ids}-address`}>
                    Address
                  </Label>
                  <Input id={`${ids}-address`} onChange={(e) => setAddress(e.target.value)} placeholder="e.g. 2312 4 St SW" value={address} />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button className={press} onClick={() => setAdding(false)} size="sm" variant="ghost">
                  Cancel
                </Button>
                <Button className={press} disabled={!name.trim() || !address.trim()} size="sm" type="submit">
                  Add branch
                </Button>
              </div>
            </form>
          </Collapse>
          <TableHeadRow className={grid}>
            <span>Branch</span>
            <span>Till</span>
            <span className="sr-only">Actions</span>
          </TableHeadRow>
          <AnimatePresence initial={false}>
            {branches.map((b) => {
              const status = tillStatus[b.status];
              const busy = connecting === b.id;
              return (
                <motion.div
                  animate={{ opacity: 1, height: "auto" }}
                  className="overflow-hidden"
                  exit={{ opacity: 0, height: 0 }}
                  initial={reduce ? false : { opacity: 0, height: 0 }}
                  key={b.id}
                  transition={reduce ? { duration: 0 } : settingsSpring}
                >
                  <div className={cn("grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 px-4 py-3 @2xl:gap-x-4", grid)}>
                    <div className="col-start-1 row-start-1 flex min-w-0 items-center gap-3">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                        <MapPinIcon className="size-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="flex min-w-0 items-center gap-2 text-sm">
                          <span>{b.name}</span>
                          {branchId === b.id && (
                            <Badge size="sm" variant="outline">
                              Viewing
                            </Badge>
                          )}
                        </p>
                        <p className="text-muted-foreground text-xs">{b.address}, Calgary</p>
                      </div>
                    </div>
                    <div className="col-start-1 row-start-2 ps-11 @2xl:col-start-2 @2xl:row-start-1 @2xl:ps-0">
                      {b.status === "offline" ? (
                        <Button className={press} disabled={busy} onClick={() => setConnecting(b.id)} size="xs" variant="outline">
                          {busy ? <Spinner /> : <PlugIcon />}
                          Connect till
                        </Button>
                      ) : (
                        <Swap id={b.status}>
                          <Badge className={b.status === "live" ? "dark:text-success" : "dark:text-warning"} variant={status.variant}>
                            <span className={cn("size-1.5 rounded-full", b.status === "live" ? "bg-success" : "bg-warning")} />
                            {status.label}
                          </Badge>
                        </Swap>
                      )}
                    </div>
                    <div className="col-start-2 row-start-1 flex justify-end @2xl:col-start-3">
                      <Menu>
                        <MenuTrigger render={<Button aria-label={`Actions for ${b.name}`} size="icon-sm" variant="ghost" />}>
                          <EllipsisIcon />
                        </MenuTrigger>
                        <MenuPopup align="end" className={cn(dark && "dark")}>
                          <MenuItem
                            onClick={() => {
                              navigator.clipboard?.writeText(`${b.address}, Calgary`).catch(() => {});
                              setNotice(`Copied the ${b.name} address.`);
                            }}
                          >
                            Copy address
                          </MenuItem>
                          <MenuSeparator />
                          <MenuItem disabled={branches.length === 1} onClick={() => setRemoving(b)} variant="destructive">
                            <Trash2Icon />
                            Remove branch
                          </MenuItem>
                        </MenuPopup>
                      </Menu>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </Rows>
        <div aria-live="polite" className="mt-2 min-h-4 px-1 text-xs">
          <Swap className="text-pretty text-muted-foreground" id={notice ?? "idle"}>
            {notice ?? "Customers are matched to the branch they visit most."}
          </Swap>
        </div>
      </Section>

      <AlertDialog onOpenChange={(open) => !open && setRemoving(null)} open={Boolean(removing)}>
        <AlertDialogPopup className={cn(dark && "dark")}>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove {removing?.name}?</AlertDialogTitle>
            <AlertDialogDescription>
              DealJo stops reading its till and pauses campaigns for its regulars. Past visits stay in your reports.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button variant="ghost" />}>Keep branch</AlertDialogClose>
            <AlertDialogClose
              render={
                <Button
                  onClick={() => {
                    if (!removing) return;
                    const target = removing;
                    setBranches((all) => all.filter((x) => x.id !== target.id));
                    setNotice(`${target.name} removed.`);
                  }}
                  variant="destructive"
                />
              }
            >
              Remove branch
            </AlertDialogClose>
          </AlertDialogFooter>
        </AlertDialogPopup>
      </AlertDialog>
    </>
  );
}
