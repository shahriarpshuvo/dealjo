"use client";

import { CopyIcon, EllipsisIcon, MailIcon, Trash2Icon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useState } from "react";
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
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Menu, MenuItem, MenuPopup, MenuSeparator, MenuTrigger } from "@/components/ui/menu";
import { Select, SelectItem, SelectPopup, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { type TeamMember, type TeamRole, teamMembers, teamRoles } from "@/lib/data-settings";
import { cn } from "@/lib/utils";
import { initials, RollingNumber, Rows, Section, settingsSpring, Swap, TableHeadRow, useReduce } from "./parts";
import { useDark } from "./use-dark";

const assignable = teamRoles.slice(1);
const roleOptions = assignable.map((r) => ({ value: r.value, label: r.label }));
const grid = "@2xl:grid-cols-[minmax(0,1fr)_8rem_6.5rem_2rem]";

function RoleSelect({ member, onRole, dark }: { member: TeamMember; onRole: (id: string, role: TeamRole) => void; dark: boolean }) {
  if (member.role === "owner") return <span className="inline-flex h-8 items-center px-2.5 text-muted-foreground text-sm">Owner</span>;
  return (
    <Select items={roleOptions} onValueChange={(v) => v && onRole(member.id, v as TeamRole)} value={member.role}>
      <SelectTrigger aria-label={`Role for ${member.name}`} className="w-32 min-w-0" size="sm">
        <SelectValue />
      </SelectTrigger>
      <SelectPopup alignItemWithTrigger={false} className="w-64" portalProps={{ className: cn(dark && "dark") }}>
        {assignable.map((r) => (
          <SelectItem className="items-start py-1.5 [&>span:first-child]:mt-0.5" key={r.value} value={r.value}>
            <span className="flex flex-col">
              <span>{r.label}</span>
              <span className="text-muted-foreground text-xs">{r.hint}</span>
            </span>
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  );
}

export function TeamPanel({ seatLimit, onSeats }: { seatLimit: number; onSeats: (n: number) => void }) {
  const [members, setMembers] = useState<TeamMember[]>(teamMembers);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<TeamRole>("barista");
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [removing, setRemoving] = useState<TeamMember | null>(null);
  const reduce = useReduce();
  const dark = useDark();
  const hintId = useId();
  const full = members.length >= seatLimit;

  useEffect(() => onSeats(members.length), [members.length, onSeats]);

  useEffect(() => {
    if (!sending) return;
    const address = sending;
    const t = setTimeout(() => {
      const name = address
        .split("@")[0]
        .split(/[._-]/)
        .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
        .join(" ");
      setMembers((m) => [...m, { id: `t-${address}`, name, email: address, role, branch: "All branches", lastActive: "Invite sent", invited: true }]);
      setSending(null);
      setNotice(`Invite sent to ${address}.`);
      setEmail("");
    }, 700);
    return () => clearTimeout(t);
  }, [sending, role]);

  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(null), 2600);
    return () => clearTimeout(t);
  }, [notice]);

  const invite = () => {
    const address = email.trim().toLowerCase();
    if (!address) return setError("Enter an email address to send an invite.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(address)) return setError("That does not look like a full email address.");
    if (members.some((m) => m.email.toLowerCase() === address)) return setError(`${address} is already on the team.`);
    if (full) return setError(`All ${seatLimit} seats are in use. Remove someone or change plan to add more.`);
    setError(null);
    setNotice(null);
    setSending(address);
  };

  const hint = error
    ? { key: `e-${error}`, tone: "text-destructive", text: error }
    : notice
      ? { key: `n-${notice}`, tone: "text-foreground", text: notice }
      : { key: "idle", tone: "text-muted-foreground", text: "Invites expire after 7 days. Resend them from the list." };

  const setRoleFor = (id: string, next: TeamRole) => {
    const m = members.find((x) => x.id === id);
    setMembers((all) => all.map((x) => (x.id === id ? { ...x, role: next } : x)));
    if (m) setNotice(`${m.name} is now a ${next}.`);
  };

  return (
    <>
      <Section
        description={
          <>
            <span className="tabular-nums">
              <RollingNumber value={members.length} /> of {seatLimit}
            </span>{" "}
            seats used.
          </>
        }
        title="Invite staff"
      >
        <Rows>
          <form
            className="flex flex-col gap-2 p-3 @lg:flex-row"
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              invite();
            }}
          >
            <Input
              aria-describedby={hintId}
              aria-invalid={Boolean(error) || undefined}
              aria-label="Email address"
              className="flex-1"
              disabled={Boolean(sending)}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError(null);
              }}
              placeholder="name@junipercoffee.ca"
              type="email"
              value={email}
            />
            <div className="flex gap-2">
              <Select items={roleOptions} onValueChange={(v) => v && setRole(v as TeamRole)} value={role}>
                <SelectTrigger aria-label="Role for invite" className="w-32 min-w-0">
                  <SelectValue />
                </SelectTrigger>
                <SelectPopup portalProps={{ className: cn(dark && "dark") }}>
                  {assignable.map((r) => (
                    <SelectItem key={r.value} value={r.value}>
                      {r.label}
                    </SelectItem>
                  ))}
                </SelectPopup>
              </Select>
              <Button className={cn(press, "flex-1 @lg:flex-none")} disabled={Boolean(sending)} type="submit">
                {sending ? <Spinner /> : <MailIcon />}
                Invite
              </Button>
            </div>
          </form>
        </Rows>
        <div aria-live="polite" className="mt-2 min-h-4 px-1 text-xs" id={hintId}>
          <Swap className={cn("text-pretty", hint.tone)} id={hint.key}>
            {hint.text}
          </Swap>
        </div>
      </Section>

      <Section description={`${members.length} people, including pending invites.`} title="Team">
        <Rows>
          <TableHeadRow className={grid}>
            <span>Person</span>
            <span>Role</span>
            <span>Last active</span>
            <span className="sr-only">Actions</span>
          </TableHeadRow>
          <AnimatePresence initial={false}>
            {members.map((m) => (
              <motion.div
                animate={{ opacity: 1, height: "auto" }}
                className="overflow-hidden"
                exit={{ opacity: 0, height: 0 }}
                initial={reduce ? false : { opacity: 0, height: 0 }}
                key={m.id}
                transition={reduce ? { duration: 0 } : settingsSpring}
              >
                <div className={cn("grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 px-4 py-3 @2xl:gap-x-4", grid)}>
                  <div className="col-start-1 row-start-1 flex min-w-0 items-center gap-3">
                    <Avatar className="size-8">
                      <AvatarFallback className={cn("text-xs", m.role === "owner" ? "bg-foreground text-background" : "bg-muted text-foreground")}>
                        {initials(m.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <p className="flex min-w-0 items-center gap-2 text-sm">
                        <span>{m.name}</span>
                        {m.invited && (
                          <Badge size="sm" variant="secondary">
                            Invited
                          </Badge>
                        )}
                      </p>
                      <p className="break-all text-muted-foreground text-xs">
                        {m.email}, {m.branch}
                      </p>
                    </div>
                  </div>
                  <div className="col-start-1 row-start-2 ps-11 @2xl:col-start-2 @2xl:row-start-1 @2xl:ps-0">
                    <RoleSelect dark={dark} member={m} onRole={setRoleFor} />
                  </div>
                  <span className="col-start-2 row-start-2 text-right text-muted-foreground text-xs @2xl:col-start-3 @2xl:row-start-1 @2xl:text-left @2xl:text-sm">
                    {m.lastActive}
                  </span>
                  <div className="col-start-2 row-start-1 flex justify-end @2xl:col-start-4">
                    {m.role === "owner" ? (
                      <span aria-hidden className="size-8" />
                    ) : (
                      <Menu>
                        <MenuTrigger render={<Button aria-label={`Actions for ${m.name}`} size="icon-sm" variant="ghost" />}>
                          <EllipsisIcon />
                        </MenuTrigger>
                        <MenuPopup align="end" className={cn(dark && "dark")}>
                          {m.invited && <MenuItem onClick={() => setNotice(`Invite resent to ${m.email}.`)}>Resend invite</MenuItem>}
                          <MenuItem
                            onClick={() => {
                              navigator.clipboard?.writeText(m.email).catch(() => {});
                              setNotice(`Copied ${m.email}.`);
                            }}
                          >
                            <CopyIcon />
                            Copy email
                          </MenuItem>
                          <MenuSeparator />
                          <MenuItem onClick={() => setRemoving(m)} variant="destructive">
                            <Trash2Icon />
                            {m.invited ? "Revoke invite" : "Remove from team"}
                          </MenuItem>
                        </MenuPopup>
                      </Menu>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </Rows>
      </Section>

      <AlertDialog onOpenChange={(open) => !open && setRemoving(null)} open={Boolean(removing)}>
        <AlertDialogPopup className={cn(dark && "dark")}>
          <AlertDialogHeader>
            <AlertDialogTitle>{removing?.invited ? `Revoke the invite for ${removing.email}?` : `Remove ${removing?.name}?`}</AlertDialogTitle>
            <AlertDialogDescription>
              {removing?.invited
                ? "The link in their email stops working straight away."
                : "They lose access straight away and their seat frees up. Stamps they gave stay put."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button variant="ghost" />}>Cancel</AlertDialogClose>
            <AlertDialogClose
              render={
                <Button
                  onClick={() => {
                    if (!removing) return;
                    const target = removing;
                    setMembers((all) => all.filter((x) => x.id !== target.id));
                    setNotice(target.invited ? `Invite for ${target.email} revoked.` : `${target.name} removed.`);
                  }}
                  variant="destructive"
                />
              }
            >
              {removing?.invited ? "Revoke invite" : "Remove"}
            </AlertDialogClose>
          </AlertDialogFooter>
        </AlertDialogPopup>
      </AlertDialog>
    </>
  );
}
