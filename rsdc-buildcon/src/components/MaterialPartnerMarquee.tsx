import Image from "next/image";
import { materialPartners } from "@/data/packages";

const partnerLogos: Record<string, string> = {
  "UltraTech Cement": "/images/brand-logos/ultratech-cement.png",
  "Tata Tiscon": "/images/brand-logos/tata-tiscon.jpg",
  "JSW Neosteel": "/images/brand-logos/jsw-neosteel.svg",
  "Asian Paints": "/images/brand-logos/asian-paints.webp",
  Jaquar: "/images/brand-logos/jaquar.svg",
  Hindware: "/images/brand-logos/hindware.svg",
  "Finolex Cables": "/images/brand-logos/finolex-cables.svg",
  "Ashirvad Pipes": "/images/brand-logos/ashirvad-pipes.webp",
  "Kajaria Tiles": "/images/brand-logos/kajaria-tiles.svg",
  Legrand: "/images/brand-logos/legrand.png",
};

type MaterialPartnerMarqueeProps = {
  variant?: "surface" | "canvas";
};

export function MaterialPartnerMarquee({ variant = "surface" }: MaterialPartnerMarqueeProps) {
  const backgroundClass = variant === "canvas" ? "bg-canvas" : "bg-surface";

  return (
    <div className="material-partner-marquee">
      <div className="material-partner-track">
        {[false, true].map((isDuplicate) => (
          <ul
            key={String(isDuplicate)}
            aria-hidden={isDuplicate}
            aria-label={isDuplicate ? undefined : "Material brand partners"}
            className="material-partner-group"
          >
            {materialPartners.map((brand) => {
              const isLegrand = brand === "Legrand";
              const logoBackground = isLegrand
                ? "border-charcoal bg-charcoal"
                : `border-line ${backgroundClass}`;

              return (
                <li
                  key={brand}
                  className={`material-partner-logo-card ${logoBackground}`}
                >
                  <Image
                    src={partnerLogos[brand]}
                    alt={brand}
                    width={160}
                    height={64}
                    loading="eager"
                    unoptimized
                    className="h-[52px] w-[136px] object-contain"
                  />
                </li>
              );
            })}
          </ul>
        ))}
      </div>
    </div>
  );
}
