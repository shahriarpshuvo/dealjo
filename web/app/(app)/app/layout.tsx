import { AppFrame } from "@/components/app/app-frame";

export default function AppLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <AppFrame>{children}</AppFrame>;
}
