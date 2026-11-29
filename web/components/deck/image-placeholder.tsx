import Image from "next/image";
import { type PlaceholderId, placeholders } from "@/lib/deck-data";
import { cn } from "@/lib/utils";

export function ImagePlaceholder({ id, className }: { id: PlaceholderId; className?: string }) {
  const item = placeholders.find((p) => p.id === id);
  if (!item) return null;
  return (
    <div
      className={cn("relative overflow-hidden rounded-2xl border bg-muted", className)}
      data-image={item.id}
      style={{ aspectRatio: item.aspect }}
    >
      <Image
        alt={item.alt}
        className="object-cover"
        fill
        sizes="(min-width: 1024px) 50vw, 100vw"
        src={item.src}
        style={{ objectPosition: item.position }}
      />
    </div>
  );
}
