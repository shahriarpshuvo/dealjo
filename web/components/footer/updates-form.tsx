"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function UpdatesForm() {
  return (
    <form className="flex w-full max-w-sm items-center gap-2" onSubmit={(event) => event.preventDefault()}>
      <label className="sr-only" htmlFor="footer-email">
        Email address
      </label>
      <Input
        autoComplete="email"
        id="footer-email"
        name="email"
        placeholder="you@yourshop.ca"
        size="lg"
        type="email"
      />
      <Button className="h-10 sm:h-9" type="submit">
        Get updates
      </Button>
    </form>
  );
}
