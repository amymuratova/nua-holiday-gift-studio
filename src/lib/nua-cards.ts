import christmasArt from "@/assets/nua-christmas-art.png";
import newYearArt from "@/assets/nua-newyear-art.png";

export type HolidayEditionId = "christmas" | "newyear";

export type NuaSubBrandId = "main" | "gallery" | "store" | "community";

export type CardLanguage = "en" | "es";

export interface EditionCopy {
  seasonLabel: string;
  cardHeadline: string;
  poeticLine: string;
  defaultNote: string;
}

export interface CardLabels {
  giftCard: string;
  to: string;
  from: string;
  validFor: string;
  voucherCode: string;
}

export interface NuaSubBrand {
  id: NuaSubBrandId;
  label: string;
  subtitle: string | null;
}

export interface PaletteSwatch {
  name: string;
  hex: string;
  tokenClass: string;
}

export interface HolidayEdition {
  id: HolidayEditionId;
  tabLabel: string;
  copy: Record<CardLanguage, EditionCopy>;
  moodLabel: string;
  artwork: string;
  codePrefix: string;
  frontBgHex: string;
  frontAccentHex: string;
  backBgHex: string;
  backTextHex: string;
  backAccentHex: string;
  swatches: PaletteSwatch[];
}

export interface GiftCardState {
  edition: HolidayEditionId;
  subBrand: NuaSubBrandId;
  language: CardLanguage;
  amount: number;
  recipient: string;
  sender: string;
  note: string;
  cardCode: string;
}

export const CARD_LANGUAGES: { id: CardLanguage; label: string }[] = [
  { id: "en", label: "English" },
  { id: "es", label: "Español" },
];

export const CARD_LABELS: Record<CardLanguage, CardLabels> = {
  en: {
    giftCard: "GIFT CARD",
    to: "To",
    from: "From",
    validFor: "Originals · prints · gifts · lifestyle objects",
    voucherCode: "Voucher Code",
  },
  es: {
    giftCard: "TARJETA REGALO",
    to: "Para",
    from: "De",
    validFor: "Originales · láminas · regalos · objetos de diseño",
    voucherCode: "Código de tarjeta",
  },
};

export const NUA_SUB_BRANDS: NuaSubBrand[] = [
  { id: "main", label: "nua.", subtitle: null },
  { id: "gallery", label: "nua. art gallery", subtitle: "art gallery" },
  { id: "store", label: "nua. concept store", subtitle: "concept store" },
  { id: "community", label: "nua. community", subtitle: "community" },
];

export const PRESET_AMOUNTS = [50, 100, 150, 250] as const;
export const MIN_AMOUNT = 10;
export const MAX_AMOUNT = 5000;

export const HOLIDAY_EDITIONS: Record<HolidayEditionId, HolidayEdition> = {
  christmas: {
    id: "christmas",
    tabLabel: "Christmas",
    copy: {
      en: {
        seasonLabel: "Merry Christmas",
        cardHeadline: "Gift of art & feeling",
        poeticLine: "something soft is still something real",
        defaultNote: "May beauty find you in quiet moments.",
      },
      es: {
        seasonLabel: "Feliz Navidad",
        cardHeadline: "Un regalo de arte y emoción",
        poeticLine: "algo suave sigue siendo algo real",
        defaultNote: "Que la belleza te encuentre en los momentos de calma.",
      },
    },
    moodLabel: "Passionate, Bold",
    artwork: christmasArt,
    codePrefix: "NUA-XMAS",
    frontBgHex: "#742E2C",
    frontAccentHex: "#DEE887",
    backBgHex: "#F1EFE8",
    backTextHex: "#292323",
    backAccentHex: "#742E2C",
    swatches: [
      { name: "BAROQUE", hex: "#742E2C", tokenClass: "bg-nua-baroque" },
      { name: "LIPSTICK", hex: "#B63331", tokenClass: "bg-nua-lipstick" },
      { name: "LEMON ZEST", hex: "#DEE887", tokenClass: "bg-nua-lemon" },
      { name: "SKIN", hex: "#DAC1B1", tokenClass: "bg-nua-skin" },
      { name: "STATUE WHITE", hex: "#F1EFE8", tokenClass: "bg-nua-statue" },
    ],
  },
  newyear: {
    id: "newyear",
    tabLabel: "New Year",
    copy: {
      en: {
        seasonLabel: "Happy New Year",
        cardHeadline: "Change the space. Change the year.",
        poeticLine: "a new study in sensation",
        defaultNote: "For a year filled with light, art and stillness.",
      },
      es: {
        seasonLabel: "Feliz Año Nuevo",
        cardHeadline: "Cambia el espacio. Cambia el año.",
        poeticLine: "un nuevo estudio de las sensaciones",
        defaultNote: "Por un año lleno de luz, arte y calma.",
      },
    },
    moodLabel: "Melancholic, Dramatic",
    artwork: newYearArt,
    codePrefix: "NUA-2027",
    frontBgHex: "#292323",
    frontAccentHex: "#98CAD5",
    backBgHex: "#292323",
    backTextHex: "#F1EFE8",
    backAccentHex: "#98CAD5",
    swatches: [
      { name: "DARK MATTER", hex: "#292323", tokenClass: "bg-nua-dark" },
      { name: "DAWN SKY", hex: "#2A4971", tokenClass: "bg-nua-dawn" },
      { name: "AQUAMARINE", hex: "#98CAD5", tokenClass: "bg-nua-aquamarine" },
      { name: "LEMON ZEST", hex: "#DEE887", tokenClass: "bg-nua-lemon" },
      { name: "STATUE WHITE", hex: "#F1EFE8", tokenClass: "bg-nua-statue" },
    ],
  },
};

export const DEFAULT_CARD_STATE: GiftCardState = {
  edition: "christmas",
  subBrand: "store",
  language: "en",
  amount: 100,
  recipient: "Elena",
  sender: "Aleksandra",
  note: HOLIDAY_EDITIONS.christmas.copy.en.defaultNote,
  cardCode: "NUA-XMAS-0426",
};

export function validateAmountInput(raw: string): { value: number | null; error: string | null } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { value: null, error: "Укажите номинал карты" };
  }
  if (!/^\d+$/.test(trimmed)) {
    return { value: null, error: "Введите целое число без символов" };
  }
  const num = Number(trimmed);
  if (num < MIN_AMOUNT || num > MAX_AMOUNT) {
    return {
      value: null,
      error: `Допустимый номинал от €${MIN_AMOUNT} до €${MAX_AMOUNT}`,
    };
  }
  return { value: num, error: null };
}

export function formatCardCode(edition: HolidayEditionId, suffix = "0426"): string {
  return `${HOLIDAY_EDITIONS[edition].codePrefix}-${suffix}`;
}

export function formatEuro(amount: number): string {
  return `€${amount.toLocaleString("en-US")}`;
}

const STORAGE_KEY = "nua-holiday-gift-card-v1";

export function loadSavedCardState(): GiftCardState | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<GiftCardState>;
    if (
      (parsed.edition === "christmas" || parsed.edition === "newyear") &&
      typeof parsed.amount === "number" &&
      parsed.amount >= MIN_AMOUNT &&
      parsed.amount <= MAX_AMOUNT
    ) {
      const language: CardLanguage = parsed.language === "es" ? "es" : "en";
      return {
        edition: parsed.edition,
        subBrand:
          parsed.subBrand === "main" ||
          parsed.subBrand === "gallery" ||
          parsed.subBrand === "store" ||
          parsed.subBrand === "community"
            ? parsed.subBrand
            : DEFAULT_CARD_STATE.subBrand,
        language,
        amount: parsed.amount,
        recipient: typeof parsed.recipient === "string" ? parsed.recipient : DEFAULT_CARD_STATE.recipient,
        sender: typeof parsed.sender === "string" ? parsed.sender : DEFAULT_CARD_STATE.sender,
        note:
          typeof parsed.note === "string"
            ? parsed.note
            : HOLIDAY_EDITIONS[parsed.edition].copy[language].defaultNote,
        cardCode:
          typeof parsed.cardCode === "string" && parsed.cardCode.trim()
            ? parsed.cardCode
            : formatCardCode(parsed.edition),
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function saveCardState(state: GiftCardState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}