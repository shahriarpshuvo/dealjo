import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const tiles = [
  {
    name: "Shopify POS",
    chip: "First integration",
    line: "Ships first",
    src: "/images/pos/shopify-pos.jpg",
    alt: "Barista serving at a cafe till",
    className: "md:col-span-2 lg:row-span-2 min-h-80 md:min-h-96",
    sizes: "(min-width: 1024px) 66vw, 100vw",
    featured: true,
  },
  {
    name: "Lightspeed Retail",
    chip: "Planned",
    line: "For boutiques",
    src: "/images/pos/lightspeed-retail.jpg",
    alt: "Shopper browsing clothes in a store",
    className: "min-h-64",
    sizes: "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw",
  },
  {
    name: "Clover",
    chip: "Planned",
    line: "For cafes",
    src: "/images/pos/clover.jpg",
    alt: "Shop owner behind a bakery counter",
    className: "min-h-64",
    sizes: "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw",
  },
  {
    name: "Square",
    chip: "Planned",
    line: "Tap and go",
    src: "/images/pos/square.jpg",
    alt: "Customer handing over a payment card",
    className: "min-h-64",
    sizes: "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw",
  },
  {
    name: "QR check-in",
    chip: "No till needed",
    line: "Scan to join",
    src: "/images/pos/qr-check-in.jpg",
    alt: "Person scanning a QR code with a phone",
    className: "min-h-64 lg:col-span-2",
    sizes: "(min-width: 1024px) 66vw, (min-width: 768px) 50vw, 100vw",
  },
];

export function PosConnections() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-16 lg:px-8 lg:py-24" id="pos">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 className="max-w-xl text-balance font-bold text-3xl leading-tight tracking-tight sm:text-4xl">
          Connects to the till you already use
        </h2>
        <p className="max-w-sm text-pretty text-base text-muted-foreground leading-relaxed md:text-end">
          Plugs into your till. Or customers scan a QR code to join.
        </p>
      </div>
      <ul className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-2 lg:auto-rows-[16rem] lg:grid-cols-3">
        {tiles.map((tile) => (
          <li
            className={cn("group relative isolate overflow-hidden rounded-2xl border border-border bg-muted", tile.className)}
            key={tile.name}
          >
            <Image
              alt={tile.alt}
              className="-z-10 object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
              fill
              sizes={tile.sizes}
              src={tile.src}
            />
            <div className="-z-10 absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/0" />
            <div className="flex h-full flex-col justify-between gap-6 p-5 sm:p-6">
              <Badge
                className="self-start border-white/20 bg-white/15 text-white backdrop-blur-sm"
                variant="outline"
              >
                {tile.chip}
              </Badge>
              <div className="text-white">
                <h3 className={cn("font-bold leading-tight", tile.featured ? "text-3xl sm:text-4xl" : "text-xl")}>
                  {tile.name}
                </h3>
                <p className="mt-1 text-sm text-white/80">{tile.line}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
