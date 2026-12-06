import { NUA_SUB_BRANDS, type NuaSubBrandId } from "@/lib/nua-cards";

interface NuaLogoProps {
  subBrand?: NuaSubBrandId;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP = {
  sm: { word: "text-2xl", sub: "text-[11px] -mt-1.5" },
  md: { word: "text-4xl", sub: "text-sm -mt-2" },
  lg: { word: "text-5xl sm:text-[3.4rem]", sub: "text-base sm:text-lg -mt-2.5" },
} as const;

export function NuaLogo({ subBrand = "main", size = "md", className = "" }: NuaLogoProps) {
  const brand = NUA_SUB_BRANDS.find((item) => item.id === subBrand);
  const styles = SIZE_MAP[size];

  return (
    <div className={`inline-flex flex-col items-start leading-none select-none ${className}`}>
      <span
        className={`font-serif font-medium tracking-[-0.04em] leading-[0.86] ${styles.word}`}
        aria-label={brand?.label ?? "nua."}
      >
        nua
        <span className="inline-block translate-x-[-0.04em] font-serif">.</span>
      </span>
      {brand?.subtitle ? (
        <span className={`font-hand pl-2 tracking-normal leading-tight ${styles.sub}`}>
          {brand.subtitle}
        </span>
      ) : null}
    </div>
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