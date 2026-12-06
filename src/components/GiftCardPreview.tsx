import { NuaHandFlourish, NuaLogo } from "@/components/NuaLogo";
import { HOLIDAY_EDITIONS, formatEuro, type GiftCardState } from "@/lib/nua-cards";

interface GiftCardPreviewProps {
  state: GiftCardState;
  flipped: boolean;
  onToggleFlip: () => void;
}

export function GiftCardFront({ state }: { state: GiftCardState }) {
  const edition = HOLIDAY_EDITIONS[state.edition];
  const isChristmas = state.edition === "christmas";

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-nua-dark text-nua-statue">
      <img
        src={edition.artwork}
        alt={`${edition.tabLabel} — иллюстрация подарочной карты nua.`}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, oklch(0.264 0.008 18 / 0.58) 0%, oklch(0.264 0.008 18 / 0.24) 55%, transparent 100%)",
        }}
      />
      <div className="relative flex h-full flex-col justify-between p-5 sm:p-7">
        <div className="flex items-start justify-between gap-2">
          <p
            className={`text-[10px] font-semibold tracking-[0.22em] uppercase sm:text-xs ${
              isChristmas ? "text-nua-lemon" : "text-nua-aquamarine"
            }`}
          >
            {edition.seasonLabel}
          </p>
          <span className="text-[10px] tracking-[0.16em] uppercase text-nua-statue/75 sm:text-xs">
            GIFT CARD
          </span>
        </div>

        <div className="max-w-[66%] space-y-2 sm:space-y-3">
          <NuaLogo subBrand={state.subBrand} size="lg" className="text-nua-statue" />
          <p className="font-serif text-sm italic leading-snug text-nua-statue/90 sm:text-lg">
            {edition.poeticLine}
          </p>
        </div>

        <div className="flex items-end justify-between gap-3 border-t border-nua-statue/25 pt-3 sm:pt-4">
          <div>
            <p className="text-[9px] font-medium tracking-[0.2em] uppercase text-nua-statue/70 sm:text-[11px]">
              {edition.cardHeadline}
            </p>
            <p className="font-serif text-2xl font-medium leading-none tracking-tight text-nua-statue sm:text-4xl">
              {formatEuro(state.amount)}
            </p>
          </div>
          <p className="text-right text-[10px] tracking-[0.06em] text-nua-statue/75 sm:text-xs">
            Barcelona · nua.art
          </p>
        </div>
      </div>
    </div>
  );
}

export function GiftCardBack({ state }: { state: GiftCardState }) {
  const edition = HOLIDAY_EDITIONS[state.edition];
  const isChristmas = state.edition === "christmas";
  const noteText = state.note.trim() || edition.defaultNote;

  return (
    <div
      className={`relative h-full w-full overflow-hidden rounded-2xl p-4 sm:p-6 ${
        isChristmas ? "bg-nua-statue text-nua-dark" : "bg-nua-dark text-nua-statue"
      }`}
    >
      <div
        className={`flex h-full flex-col justify-between rounded-xl border p-4 sm:p-5 ${
          isChristmas ? "border-nua-baroque/25" : "border-nua-aquamarine/25"
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <NuaLogo subBrand={state.subBrand} size="sm" />
          <div className="text-right">
            <p
              className={`text-[9px] font-semibold tracking-[0.2em] uppercase sm:text-[11px] ${
                isChristmas ? "text-nua-baroque" : "text-nua-aquamarine"
              }`}
            >
              {edition.seasonLabel}
            </p>
            <p className="font-serif text-xl font-medium leading-tight sm:text-2xl">
              {formatEuro(state.amount)}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6">
          <div
            className={`border-b pb-1 ${
              isChristmas ? "border-nua-dark/20" : "border-nua-statue/20"
            }`}
          >
            <p className="text-[9px] font-semibold tracking-[0.18em] uppercase opacity-55">To</p>
            <p className="truncate font-serif text-sm font-medium sm:text-lg">
              {state.recipient.trim() || "—"}
            </p>
          </div>
          <div
            className={`border-b pb-1 ${
              isChristmas ? "border-nua-dark/20" : "border-nua-statue/20"
            }`}
          >
            <p className="text-[9px] font-semibold tracking-[0.18em] uppercase opacity-55">From</p>
            <p className="truncate font-serif text-sm font-medium sm:text-lg">
              {state.sender.trim() || "—"}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-start gap-1">
          <p
            className={`font-hand line-clamp-2 text-base leading-snug sm:text-2xl ${
              isChristmas ? "text-nua-baroque" : "text-nua-aquamarine"
            }`}
          >
            {noteText}
          </p>
          <NuaHandFlourish
            className={`h-3.5 w-28 opacity-45 ${
              isChristmas ? "text-nua-baroque" : "text-nua-lemon"
            }`}
          />
        </div>

        <div
          className={`flex items-end justify-between gap-3 border-t pt-2.5 text-[9px] sm:text-[11px] ${
            isChristmas ? "border-nua-dark/15" : "border-nua-statue/15"
          }`}
        >
          <div className="opacity-65">
            <p>Originals · prints · gifts · lifestyle objects</p>
            <p>Carrer de la Lluna 18, Barcelona · nua.art</p>
          </div>
          <div className="shrink-0 text-right">
            <p className="font-semibold tracking-[0.14em]">{state.cardCode}</p>
            <p className="text-[8px] tracking-[0.16em] uppercase opacity-55">Voucher Code</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function GiftCardPreview({ state, flipped, onToggleFlip }: GiftCardPreviewProps) {
  return (
    <div className="nua-card-scene w-full">
      <button
        type="button"
        onClick={onToggleFlip}
        aria-label={flipped ? "Показать лицевую сторону карты" : "Показать оборотную сторону карты"}
        className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring rounded-2xl"
      >
        <div className="nua-card-flipper" data-flipped={flipped ? "true" : "false"}>
          <div className="nua-card-face">
            <GiftCardFront state={state} />
          </div>
          <div className="nua-card-face nua-card-back">
            <GiftCardBack state={state} />
          </div>
        </div>
      </button>
    </div>
  );
}