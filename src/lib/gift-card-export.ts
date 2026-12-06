import { getNuaLogoSvg } from "@/components/NuaLogo";
import {
  CARD_LABELS,
  HOLIDAY_EDITIONS,
  formatEuro,
  type GiftCardState,
} from "@/lib/nua-cards";

const CARD_W = 1800;
const CARD_H = 1136;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Не удалось загрузить иллюстрацию карты"));
    img.src = src;
  });
}

function loadSvgImage(svgMarkup: string): Promise<HTMLImageElement> {
  const encoded = encodeURIComponent(svgMarkup);
  return loadImage(`data:image/svg+xml;charset=utf-8,${encoded}`);
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 3,
) {
  const words = text.trim().split(/\s+/);
  let line = "";
  let lineCount = 0;

  for (let i = 0; i < words.length; i += 1) {
    const word = words[i] ?? "";
    const testLine = line ? `${line} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      lineCount += 1;
      if (lineCount >= maxLines) {
        ctx.fillText(`${line}…`, x, y + (lineCount - 1) * lineHeight);
        return;
      }
      ctx.fillText(line, x, y + (lineCount - 1) * lineHeight);
      line = word;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, y + lineCount * lineHeight);
  }
}

function pickHandFont(text: string): string {
  return /[А-Яа-яЁё]/.test(text) ? '"Marck Script", cursive' : '"Beth Ellen", "Marck Script", cursive';
}

export async function downloadGiftCardPng(
  state: GiftCardState,
  side: "front" | "back",
): Promise<void> {
  await document.fonts.ready;

  const edition = HOLIDAY_EDITIONS[state.edition];
  const copy = edition.copy[state.language];
  const labels = CARD_LABELS[state.language];
  const canvas = document.createElement("canvas");
  canvas.width = CARD_W;
  canvas.height = CARD_H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas не поддерживается");

  if (side === "front") {
    const img = await loadImage(edition.artwork);
    const logoImg = await loadSvgImage(getNuaLogoSvg(state.subBrand, "#F1EFE8"));
    const scale = Math.max(CARD_W / img.width, CARD_H / img.height);
    const drawW = img.width * scale;
    const drawH = img.height * scale;
    ctx.drawImage(img, (CARD_W - drawW) / 2, (CARD_H - drawH) / 2, drawW, drawH);

    const veil = ctx.createLinearGradient(0, 0, CARD_W * 0.62, 0);
    veil.addColorStop(0, "rgba(41, 35, 35, 0.56)");
    veil.addColorStop(0.7, "rgba(41, 35, 35, 0.22)");
    veil.addColorStop(1, "rgba(41, 35, 35, 0)");
    ctx.fillStyle = veil;
    ctx.fillRect(0, 0, CARD_W, CARD_H);

    ctx.fillStyle = edition.frontAccentHex;
    ctx.font = '600 28px "Source Sans 3", sans-serif';
    ctx.fillText(labels.giftCard, 112, 134);

    const logoTargetH = state.subBrand === "main" ? 156 : 250;
    const logoTargetW = (logoImg.width / logoImg.height) * logoTargetH;
    ctx.drawImage(logoImg, 112, state.subBrand === "main" ? 380 : 340, logoTargetW, logoTargetH);

    ctx.fillStyle = "rgba(241, 239, 232, 0.88)";
    ctx.font = 'italic 400 44px "Alegreya", Georgia, serif';
    ctx.fillText(copy.poeticLine, 112, 665);

    ctx.strokeStyle = "rgba(241, 239, 232, 0.28)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(112, 860);
    ctx.lineTo(860, 860);
    ctx.stroke();

    ctx.fillStyle = "rgba(241, 239, 232, 0.72)";
    ctx.font = '600 26px "Source Sans 3", sans-serif';
    ctx.fillText(copy.cardHeadline.toUpperCase(), 112, 926);

    ctx.fillStyle = "#F1EFE8";
    ctx.font = '500 84px "Alegreya", Georgia, serif';
    ctx.fillText(formatEuro(state.amount), 112, 1020);
  } else {
    const logoImg = await loadSvgImage(getNuaLogoSvg(state.subBrand, edition.backTextHex));
    ctx.fillStyle = edition.backBgHex;
    ctx.fillRect(0, 0, CARD_W, CARD_H);

    ctx.strokeStyle =
      state.edition === "christmas" ? "rgba(116, 46, 44, 0.22)" : "rgba(152, 202, 213, 0.24)";
    ctx.lineWidth = 3;
    ctx.strokeRect(56, 56, CARD_W - 112, CARD_H - 112);

    const backLogoH = state.subBrand === "main" ? 72 : 124;
    const backLogoW = (logoImg.width / logoImg.height) * backLogoH;
    ctx.drawImage(logoImg, 116, 114, backLogoW, backLogoH);

    ctx.textAlign = "right";
    ctx.fillStyle = edition.backAccentHex;
    ctx.font = '600 26px "Source Sans 3", sans-serif';
    ctx.fillText(copy.seasonLabel.toUpperCase(), CARD_W - 116, 148);
    ctx.textAlign = "left";

    const mutedInk =
      state.edition === "christmas" ? "rgba(41, 35, 35, 0.56)" : "rgba(241, 239, 232, 0.58)";

    ctx.fillStyle = mutedInk;
    ctx.font = '600 24px "Source Sans 3", sans-serif';
    ctx.fillText(labels.to.toUpperCase(), 116, 360);
    ctx.fillText(labels.from.toUpperCase(), 960, 360);

    ctx.fillStyle = edition.backTextHex;
    ctx.font = '500 48px "Alegreya", Georgia, serif';
    ctx.fillText(state.recipient.trim() || "—", 116, 424);
    ctx.fillText(state.sender.trim() || "—", 960, 424);

    ctx.strokeStyle =
      state.edition === "christmas" ? "rgba(41, 35, 35, 0.16)" : "rgba(241, 239, 232, 0.18)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(116, 456);
    ctx.lineTo(860, 456);
    ctx.moveTo(960, 456);
    ctx.lineTo(CARD_W - 116, 456);
    ctx.stroke();

    const noteText = state.note.trim() || copy.defaultNote;
    ctx.fillStyle = edition.backAccentHex;
    ctx.font = `400 54px ${pickHandFont(noteText)}`;
    drawWrappedText(ctx, noteText, 116, 610, CARD_W - 232, 82, 3);

    ctx.strokeStyle =
      state.edition === "christmas" ? "rgba(41, 35, 35, 0.14)" : "rgba(241, 239, 232, 0.16)";
    ctx.beginPath();
    ctx.moveTo(116, 892);
    ctx.lineTo(CARD_W - 116, 892);
    ctx.stroke();

    ctx.fillStyle = mutedInk;
    ctx.font = '400 26px "Source Sans 3", sans-serif';
    ctx.fillText(labels.validFor, 116, 956);
    ctx.fillText("Carrer del Brosolí, 6, Barcelona · artbynua.com · @artbynua", 116, 998);

    ctx.textAlign = "right";
    ctx.fillStyle = edition.backTextHex;
    ctx.font = '600 30px "Source Sans 3", sans-serif';
    ctx.fillText(state.cardCode, CARD_W - 116, 962);
    ctx.fillStyle = mutedInk;
    ctx.font = '400 22px "Source Sans 3", sans-serif';
    ctx.fillText(labels.voucherCode.toUpperCase(), CARD_W - 116, 998);
    ctx.textAlign = "left";
  }

  const link = document.createElement("a");
  link.download = `nua-gift-card-${state.edition}-${state.language}-${side}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}