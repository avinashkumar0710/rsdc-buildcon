import {
  Bath,
  Cable,
  Droplets,
  Hammer,
  Layers,
  LayoutGrid,
  Paintbrush,
  Plug,
  ShieldCheck,
  ShowerHead,
  type LucideIcon,
} from "lucide-react";
import { materialPartners } from "@/data/packages";

const partnerIcons: Record<string, LucideIcon> = {
  "UltraTech Cement": Layers,
  "Tata Tiscon": ShieldCheck,
  "JSW Neosteel": Hammer,
  "Asian Paints": Paintbrush,
  Jaquar: Bath,
  Hindware: ShowerHead,
  "Finolex Cables": Cable,
  "Ashirvad Pipes": Droplets,
  "Kajaria Tiles": LayoutGrid,
  Legrand: Plug,
};

type MaterialPartnerBadgesProps = {
  variant?: "surface" | "canvas";
};

export function MaterialPartnerBadges({ variant = "surface" }: MaterialPartnerBadgesProps) {
  const backgroundClass = variant === "canvas" ? "bg-canvas" : "bg-surface";

  return (
    <div className="flex flex-wrap justify-center gap-3">
      {materialPartners.map((brand) => {
        const Icon = partnerIcons[brand];

        return (
          <span
            key={brand}
            className={`material-partner-badge inline-flex items-center gap-2 rounded-lg border border-line ${backgroundClass} px-4 py-2 text-xs font-bold text-ink-secondary`}
          >
            <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-brass-dark" />
            {brand}
          </span>
        );
      })}
    </div>
  );
}
