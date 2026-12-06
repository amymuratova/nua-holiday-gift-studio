import christmasArt from "@/assets/nua-christmas-art.png";
import newYearArt from "@/assets/nua-newyear-art.png";

export type HolidayEditionId = "christmas" | "newyear";

export type NuaSubBrandId = "main" | "gallery" | "store" | "community";

export type SiteLanguage = "en" | "es";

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
  seasonLabel: string;
  cardHeadline: string;
  poeticLine: string;
  defaultNote: string;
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
  amount: number;
  recipient: string;
  sender: string;
  note: string;
  cardCode: string;
}

export const SITE_COPY = {
  en: {
    headerTag: "Holiday Gift Cards · 2026 / 2027",
    tabs: { christmas: "Christmas", newyear: "New Year" },
    titles: { christmas: "Christmas Gift Card", newyear: "New Year Gift Card" },
    frontLabel: "Front",
    backLabel: "Back",
    showFront: "Show front",
    showBack: "Show back",
    flipToFrontAria: "Show front of card",
    flipToBackAria: "Show back of card",
    downloadFront: "Download front PNG",
    downloadBack: "Download back PNG",
    saving: "Saving…",
    print: "Print / PDF",
    bothEditions: "Both holiday editions",
    panelTitle: "Personalize your card",
    panelSubtitle: "Choose the brand lockup, amount, and note — changes appear live on the card.",
    brandLabel: "Brand lockup",
    amountLabel: "Amount (€)",
    customAmountPlaceholder: "Custom amount (10–5000)",
    recipientLabel: "To",
    recipientPlaceholder: "Recipient name",
    senderLabel: "From",
    senderPlaceholder: "Your name",
    noteLabel: "Handwritten note (back)",
    notePlaceholder: "Warm words for the recipient…",
    errors: {
      empty: "Enter a card amount",
      invalid: "Enter a whole number without symbols",
      range: (min: number, max: number) => `Amount must be between €${min} and €${max}`,
    },
  },
  es: {
    headerTag: "Tarjetas Regalo · 2026 / 2027",
    tabs: { christmas: "Navidad", newyear: "Año Nuevo" },
    titles: { christmas: "Tarjeta Regalo de Navidad", newyear: "Tarjeta Regalo de Año Nuevo" },
    frontLabel: "Anverso",
    backLabel: "Reverso",
    showFront: "Ver anverso",
    showBack: "Ver reverso",
    flipToFrontAria: "Ver el anverso de la tarjeta",
    flipToBackAria: "Ver el reverso de la tarjeta",
    downloadFront: "Descargar anverso PNG",
    downloadBack: "Descargar reverso PNG",
    saving: "Guardando…",
    print: "Imprimir / PDF",
    bothEditions: "Ambas ediciones festivas",
    panelTitle: "Personaliza tu tarjeta",
    panelSubtitle:
      "Elige el logotipo, el importe y la dedicatoria — los cambios se reflejan al instante.",
    brandLabel: "Línea de marca",
    amountLabel: "Importe (€)",
    customAmountPlaceholder: "Importe personalizado (10–5000)",
    recipientLabel: "Para",
    recipientPlaceholder: "Nombre del destinatario",
    senderLabel: "De",
    senderPlaceholder: "Tu nombre",
    noteLabel: "Dedicatoria manuscrita (reverso)",
    notePlaceholder: "Unas palabras para quien la recibe…",
    errors: {
      empty: "Indica el importe de la tarjeta",
      invalid: "Introduce un número entero sin símbolos",
      range: (min: number, max: number) => `El importe debe estar entre €${min} y €${max}`,
    },
  },
} as const;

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
    seasonLabel: "Merry Christmas",
    cardHeadline: "Gift of art & feeling",
    poeticLine: "something soft is still something real",
    defaultNote: "May beauty find you in quiet moments.",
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
    seasonLabel: "Happy New Year",
    cardHeadline: "Change the space. Change the year.",
    poeticLine: "a new study in sensation",
    defaultNote: "For a year filled with light, art and stillness.",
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
  amount: 100,
  recipient: "Elena",
  sender: "Aleksandra",
  note: HOLIDAY_EDITIONS.christmas.defaultNote,
  cardCode: "NUA-XMAS-0426",
};

export function validateAmountInput(
  raw: string,
  lang: SiteLanguage = "en",
): { value: number | null; error: string | null } {
  const errors = SITE_COPY[lang].errors;
  const trimmed = raw.trim();
  if (!trimmed) {
    return { value: null, error: errors.empty };
  }
  if (!/^\d+$/.test(trimmed)) {
    return { value: null, error: errors.invalid };
  }
  const num = Number(trimmed);
  if (num < MIN_AMOUNT || num > MAX_AMOUNT) {
    return {
      value: null,
      error: errors.range(MIN_AMOUNT, MAX_AMOUNT),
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
const SITE_LANG_KEY = "nua-site-lang-v1";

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
      return {
        edition: parsed.edition,
        subBrand:
          parsed.subBrand === "main" ||
          parsed.subBrand === "gallery" ||
          parsed.subBrand === "store" ||
          parsed.subBrand === "community"
            ? parsed.subBrand
            : DEFAULT_CARD_STATE.subBrand,
        amount: parsed.amount,
        recipient: typeof parsed.recipient === "string" ? parsed.recipient : DEFAULT_CARD_STATE.recipient,
        sender: typeof parsed.sender === "string" ? parsed.sender : DEFAULT_CARD_STATE.sender,
        note:
          typeof parsed.note === "string"
            ? parsed.note
            : HOLIDAY_EDITIONS[parsed.edition].defaultNote,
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

export function loadSavedSiteLanguage(): SiteLanguage {
  try {
    const raw = window.localStorage.getItem(SITE_LANG_KEY);
    return raw === "es" ? "es" : "en";
  } catch {
    return "en";
  }
}

export function saveSiteLanguage(lang: SiteLanguage): void {
  try {
    window.localStorage.setItem(SITE_LANG_KEY, lang);
  } catch {
    // ignore storage quota errors
  }
}