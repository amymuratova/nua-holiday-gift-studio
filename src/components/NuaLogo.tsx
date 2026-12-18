import nuaGallerySvg from "@/assets/logos/nua-gallery.svg?raw";
import { NUA_SUB_BRANDS, type NuaSubBrandId } from "@/lib/nua-cards";

const LOGO_SVG_MAP: Record<NuaSubBrandId, string> = {
  gallery: nuaGallerySvg,
};

export function getNuaLogoSvg(subBrand: NuaSubBrandId, fillHex: string): string {
  return LOGO_SVG_MAP[subBrand].replaceAll('fill="currentColor"', `fill="${fillHex}"`);
}

interface NuaLogoProps {
  subBrand?: NuaSubBrandId;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP = {
  sm: "h-9",
  md: "h-12",
  lg: "h-16 sm:h-[5.25rem]",
} as const;

export function NuaLogo({ subBrand = "gallery", size = "md", className = "" }: NuaLogoProps) {
  const brand = NUA_SUB_BRANDS.find((item) => item.id === subBrand);
  const heightClass = SIZE_MAP[size];
  const rawSvg = LOGO_SVG_MAP[subBrand].replace(
    "<svg ",
    `<svg class="${heightClass} w-auto block" role="img" aria-label="${brand?.label ?? "nua."}" `,
  );

  return (
    <div
      className={`inline-flex items-center leading-none select-none ${className}`}
      dangerouslySetInnerHTML={{ __html: rawSvg }}
    />
  );
}

export function NuaHandFlourish({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4 18C26 9 44 23 68 14C92 5 112 22 138 13C152 8 164 11 176 7"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="90" cy="14" r="2.2" fill="currentColor" />
    </svg>
  );
}