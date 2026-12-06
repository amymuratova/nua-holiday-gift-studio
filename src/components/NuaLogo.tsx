import nuaCommunitySvg from "@/assets/logos/nua-community.svg?raw";
import nuaGallerySvg from "@/assets/logos/nua-gallery.svg?raw";
import nuaMainSvg from "@/assets/logos/nua-main.svg?raw";
import nuaStoreSvg from "@/assets/logos/nua-store.svg?raw";
import { NUA_SUB_BRANDS, type NuaSubBrandId } from "@/lib/nua-cards";

const LOGO_SVG_MAP: Record<NuaSubBrandId, string> = {
  main: nuaMainSvg,
  gallery: nuaGallerySvg,
  store: nuaStoreSvg,
  community: nuaCommunitySvg,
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
  sm: { main: "h-5", sub: "h-9" },
  md: { main: "h-8", sub: "h-12" },
  lg: { main: "h-10 sm:h-12", sub: "h-16 sm:h-[5.25rem]" },
} as const;

export function NuaLogo({ subBrand = "main", size = "md", className = "" }: NuaLogoProps) {
  const brand = NUA_SUB_BRANDS.find((item) => item.id === subBrand);
  const heightClass = subBrand === "main" ? SIZE_MAP[size].main : SIZE_MAP[size].sub;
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