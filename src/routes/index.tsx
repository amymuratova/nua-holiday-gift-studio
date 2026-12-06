import { createFileRoute } from "@tanstack/react-router";
import { Download, Printer, RotateCw } from "lucide-react";
import { useEffect, useState } from "react";
import { GiftCardBack, GiftCardFront, GiftCardPreview } from "@/components/GiftCardPreview";
import { NuaLogo } from "@/components/NuaLogo";
import { downloadGiftCardPng } from "@/lib/gift-card-export";
import {
  DEFAULT_CARD_STATE,
  HOLIDAY_EDITIONS,
  NUA_SUB_BRANDS,
  PRESET_AMOUNTS,
  SITE_COPY,
  formatCardCode,
  loadSavedCardState,
  loadSavedSiteLanguage,
  saveCardState,
  saveSiteLanguage,
  validateAmountInput,
  type GiftCardState,
  type HolidayEditionId,
  type NuaSubBrandId,
  type SiteLanguage,
} from "@/lib/nua-cards";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "nua. — Christmas & New Year Gift Cards" },
      {
        name: "description",
        content:
          "Personalize and export nua. Art Gallery & Concept Store Christmas and New Year gift cards.",
      },
      { property: "og:title", content: "nua. — Christmas & New Year Gift Cards" },
      {
        property: "og:description",
        content:
          "Personalize and export nua. Art Gallery & Concept Store Christmas and New Year gift cards.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HolidayGiftCardStudio,
});

function HolidayGiftCardStudio() {
  const [card, setCard] = useState<GiftCardState>(DEFAULT_CARD_STATE);
  const [siteLang, setSiteLang] = useState<SiteLanguage>("en");
  const [flipped, setFlipped] = useState(false);
  const [amountInput, setAmountInput] = useState(String(DEFAULT_CARD_STATE.amount));
  const [amountError, setAmountError] = useState<string | null>(null);
  const [exportingSide, setExportingSide] = useState<"front" | "back" | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const saved = loadSavedCardState();
    if (saved) {
      setCard(saved);
      setAmountInput(String(saved.amount));
    }
    setSiteLang(loadSavedSiteLanguage());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      saveCardState(card);
    }
  }, [card, hydrated]);

  useEffect(() => {
    if (hydrated) {
      saveSiteLanguage(siteLang);
      document.documentElement.lang = siteLang;
    }
  }, [siteLang, hydrated]);

  const activeEdition = HOLIDAY_EDITIONS[card.edition];
  const t = SITE_COPY[siteLang];

  const handleEditionChange = (nextEdition: HolidayEditionId) => {
    setCard((prev) => {
      const prevDefault = HOLIDAY_EDITIONS[prev.edition].defaultNote;
      const shouldSwapNote = !prev.note.trim() || prev.note === prevDefault;
      return {
        ...prev,
        edition: nextEdition,
        note: shouldSwapNote ? HOLIDAY_EDITIONS[nextEdition].defaultNote : prev.note,
        cardCode: formatCardCode(nextEdition),
      };
    });
  };

  const handleSiteLangChange = (nextLang: SiteLanguage) => {
    setSiteLang(nextLang);
    if (amountError) {
      setAmountError(validateAmountInput(amountInput, nextLang).error);
    }
  };

  const handleSubBrandChange = (subBrand: NuaSubBrandId) => {
    setCard((prev) => ({ ...prev, subBrand }));
  };

  const handlePresetAmount = (amount: number) => {
    setAmountInput(String(amount));
    setAmountError(null);
    setCard((prev) => ({ ...prev, amount }));
  };

  const handleCustomAmountChange = (raw: string) => {
    setAmountInput(raw);
    const { value, error } = validateAmountInput(raw, siteLang);
    setAmountError(error);
    if (value !== null) {
      setCard((prev) => ({ ...prev, amount: value }));
    }
  };

  const handleDownload = async (side: "front" | "back") => {
    try {
      setExportingSide(side);
      await downloadGiftCardPng(card, side);
    } finally {
      setExportingSide(null);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="no-print border-b border-border/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-8">
          <div className="flex items-baseline gap-4">
            <NuaLogo size="sm" />
            <span className="hidden text-xs tracking-[0.18em] uppercase text-muted-foreground sm:inline">
              {t.headerTag}
            </span>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex items-center rounded-full border border-border bg-card p-1">
              {(["en", "es"] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => handleSiteLangChange(lang)}
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-wider transition-colors ${
                    siteLang === lang
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground/75 hover:text-foreground"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1 rounded-full border border-border bg-card p-1">
              {(["christmas", "newyear"] as const).map((id) => {
                const isActive = card.edition === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleEditionChange(id)}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium tracking-wide transition-colors sm:px-4 sm:text-sm ${
                      isActive
                        ? id === "christmas"
                          ? "bg-nua-baroque text-nua-statue"
                          : "bg-nua-dawn text-nua-statue"
                        : "text-foreground/75 hover:text-foreground"
                    }`}
                  >
                    {t.tabs[id]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      <main className="no-print mx-auto max-w-6xl px-4 py-7 sm:px-8 sm:py-10">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.9fr)] lg:items-start lg:gap-12">
          <section className="space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] uppercase text-muted-foreground">
                  {activeEdition.moodLabel}
                </p>
                <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">
                  {t.titles[card.edition]}
                </h1>
              </div>
              <span className="text-xs text-muted-foreground">
                {flipped ? t.backLabel : t.frontLabel}
              </span>
            </div>

            <GiftCardPreview
              state={card}
              flipped={flipped}
              flipAriaLabel={flipped ? t.flipToFrontAria : t.flipToBackAria}
              onToggleFlip={() => setFlipped((prev) => !prev)}
            />

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setFlipped((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                <RotateCw className="h-4 w-4" />
                {flipped ? t.showFront : t.showBack}
              </button>

              <button
                type="button"
                disabled={exportingSide !== null}
                onClick={() => handleDownload("front")}
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                <Download className="h-4 w-4" />
                {exportingSide === "front" ? t.saving : t.downloadFront}
              </button>

              <button
                type="button"
                disabled={exportingSide !== null}
                onClick={() => handleDownload("back")}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted disabled:opacity-50"
              >
                <Download className="h-4 w-4" />
                {exportingSide === "back" ? t.saving : t.downloadBack}
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3.5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                <Printer className="h-4 w-4" />
                {t.print}
              </button>
            </div>

            <div className="pt-2">
              <p className="mb-3 text-xs font-semibold tracking-[0.18em] uppercase text-muted-foreground">
                {t.bothEditions}
              </p>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {(["christmas", "newyear"] as const).map((id) => {
                  const ed = HOLIDAY_EDITIONS[id];
                  const selected = card.edition === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleEditionChange(id)}
                      className={`group overflow-hidden rounded-xl border text-left transition-all ${
                        selected
                          ? "border-foreground ring-1 ring-foreground"
                          : "border-border opacity-80 hover:opacity-100"
                      }`}
                    >
                      <div className="relative aspect-[1.586/1] w-full overflow-hidden">
                        <img
                          src={ed.artwork}
                          alt={ed.tabLabel}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-nua-dark/65 px-3 py-2 text-nua-statue backdrop-blur-[2px]">
                          <p className="font-serif text-sm font-medium leading-tight">
                            {t.tabs[id]}
                          </p>
                          <p className="text-[10px] tracking-wider uppercase opacity-75">
                            {ed.moodLabel}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          <aside className="space-y-6 rounded-2xl border border-border bg-card p-5 sm:p-6">
            <div>
              <h2 className="font-serif text-2xl font-medium">{t.panelTitle}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{t.panelSubtitle}</p>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold tracking-[0.16em] uppercase text-muted-foreground">
                {t.brandLabel}
              </label>
              <div className="grid grid-cols-2 gap-2">
                {NUA_SUB_BRANDS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSubBrandChange(item.id)}
                    className={`rounded-lg border px-3 py-2 text-left text-sm transition-colors ${
                      card.subBrand === item.id
                        ? "border-foreground bg-primary text-primary-foreground"
                        : "border-border bg-background text-foreground hover:bg-muted"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="gift-amount"
                className="text-xs font-semibold tracking-[0.16em] uppercase text-muted-foreground"
              >
                {t.amountLabel}
              </label>
              <div className="grid grid-cols-4 gap-2">
                {PRESET_AMOUNTS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => handlePresetAmount(preset)}
                    className={`rounded-lg border py-2 text-sm font-medium transition-colors ${
                      card.amount === preset && !amountError
                        ? "border-foreground bg-primary text-primary-foreground"
                        : "border-border bg-background text-foreground hover:bg-muted"
                    }`}
                  >
                    €{preset}
                  </button>
                ))}
              </div>
              <input
                id="gift-amount"
                type="text"
                inputMode="numeric"
                value={amountInput}
                onChange={(e) => handleCustomAmountChange(e.target.value)}
                placeholder={t.customAmountPlaceholder}
                className="w-full rounded-lg border border-input bg-background px-3.5 py-2 text-sm text-foreground focus:border-ring focus:outline-none"
              />
              {amountError ? <p className="text-xs text-destructive">{amountError}</p> : null}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="gift-recipient"
                  className="text-xs font-semibold tracking-[0.16em] uppercase text-muted-foreground"
                >
                  {t.recipientLabel}
                </label>
                <input
                  id="gift-recipient"
                  type="text"
                  maxLength={32}
                  value={card.recipient}
                  onChange={(e) => setCard((prev) => ({ ...prev, recipient: e.target.value }))}
                  onFocus={() => setFlipped(true)}
                  placeholder={t.recipientPlaceholder}
                  className="w-full rounded-lg border border-input bg-background px-3.5 py-2 text-sm text-foreground focus:border-ring focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="gift-sender"
                  className="text-xs font-semibold tracking-[0.16em] uppercase text-muted-foreground"
                >
                  {t.senderLabel}
                </label>
                <input
                  id="gift-sender"
                  type="text"
                  maxLength={32}
                  value={card.sender}
                  onChange={(e) => setCard((prev) => ({ ...prev, sender: e.target.value }))}
                  onFocus={() => setFlipped(true)}
                  placeholder={t.senderPlaceholder}
                  className="w-full rounded-lg border border-input bg-background px-3.5 py-2 text-sm text-foreground focus:border-ring focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="gift-note"
                className="text-xs font-semibold tracking-[0.16em] uppercase text-muted-foreground"
              >
                {t.noteLabel}
              </label>
              <textarea
                id="gift-note"
                rows={2}
                maxLength={120}
                value={card.note}
                onChange={(e) => setCard((prev) => ({ ...prev, note: e.target.value }))}
                onFocus={() => setFlipped(true)}
                placeholder={t.notePlaceholder}
                className="w-full resize-none rounded-lg border border-input bg-background px-3.5 py-2 text-sm text-foreground focus:border-ring focus:outline-none"
              />
            </div>
          </aside>
        </div>
      </main>

      <section className="hidden print:mx-auto print:grid print:max-w-3xl print:gap-8 print:p-8">
        <div className="aspect-[1.586/1] w-full">
          <GiftCardFront state={card} />
        </div>
        <div className="aspect-[1.586/1] w-full">
          <GiftCardBack state={card} />
        </div>
      </section>
    </div>
  );
}
