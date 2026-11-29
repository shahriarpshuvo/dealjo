import { Suspense } from "react";
import { Settings } from "@/components/app/settings/settings";

export default function Page() {
  return (
    <Suspense>
      <Settings />
    </Suspense>
  );
}
