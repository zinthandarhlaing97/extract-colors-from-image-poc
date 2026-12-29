type Rgb = [number, number, number];

const WHITE = "#ffffff";
const BLACK = "#000000";
const ACCENT_COUNT = 3;
/** Text must stay comfortably readable on the background and on cards. */
const TEXT_CONTRAST = 7;
/** Buttons and shapes only need to stand out from what is behind them. */
const SHAPE_CONTRAST = 1.5;
/** Colors less vivid than this (0 to 255) count as white, gray or black. */
const NEUTRAL_VIVIDNESS = 40;
/** The main color and accents differ by at least this much in one channel. */
const MIN_CHANNEL_DIFFERENCE = 24;

export interface PaletteRoles {
  background: string;
  surface: string;
  highlight: string;
  text: string;
  mutedText: string;
  primary: string;
  onPrimary: string;
  accents: string[];
  onAccents: string[];
}

const toRgb = (hex: string): Rgb => {
  const value = parseInt(hex.slice(1), 16);
  return [(value >> 16) & 0xff, (value >> 8) & 0xff, value & 0xff];
};

/** Blends `amount` (0 to 1) of `other` into `hex`. */
const mix = (hex: string, other: string, amount: number) => {
  const target = toRgb(other);
  const channels = toRgb(hex).map((channel, index) =>
    Math.round(channel + (target[index] - channel) * amount)
      .toString(16)
      .padStart(2, "0")
  );
  return `#${channels.join("")}`;
};

const luminance = (hex: string) => {
  const [r, g, b] = toRgb(hex).map((channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (x: string, y: string) => {
  const [light, dark] = [luminance(x), luminance(y)].sort((a, b) => b - a);
  return (light + 0.05) / (dark + 0.05);
};

const vividness = (hex: string) => {
  const rgb = toRgb(hex);
  return Math.max(...rgb) - Math.min(...rgb);
};

const isDistinct = (hex: string, others: string[]) => {
  const rgb = toRgb(hex);
  return others.every((other) =>
    toRgb(other).some(
      (channel, index) =>
        Math.abs(channel - rgb[index]) >= MIN_CHANNEL_DIFFERENCE
    )
  );
};

/** Blends `hex` toward `target` only as far as needed to pass `isGood`. */
const adjust = (
  hex: string,
  target: string,
  isGood: (color: string) => boolean
) => {
  for (let amount = 0; amount < 1; amount += 0.05) {
    const color = mix(hex, target, amount);
    if (isGood(color)) return color;
  }
  return target;
};

const readableOn = (hex: string) =>
  contrast(hex, WHITE) >= contrast(hex, BLACK) ? WHITE : BLACK;

/**
 * Gives each palette color a job. Every `variant` is another combination: it
 * moves the main color along and switches between light and dark backgrounds.
 */
export const getPaletteRoles = (
  hexes: string[],
  variant: number
): PaletteRoles | undefined => {
  if (hexes.length === 0) return undefined;

  const byLightness = [...hexes].sort((x, y) => luminance(y) - luminance(x));
  const lightest = byLightness[0];
  const darkest = byLightness[byLightness.length - 1];

  // The lightest and darkest colors become the background and text. In small
  // palettes they are also used as main colors, unless they are neutral.
  const middle = byLightness.slice(1, -1);
  const candidates =
    middle.length > ACCENT_COUNT
      ? middle
      : byLightness.filter(
          (hex) => middle.includes(hex) || vividness(hex) >= NEUTRAL_VIVIDNESS
        );
  const pool = (candidates.length > 0 ? candidates : byLightness)
    .slice()
    .reverse()
    .sort((x, y) => vividness(y) - vividness(x));

  const step = variant % (pool.length * 2);
  // Light and dark alternate. An even pool needs a shift on the second pass,
  // or each main color would get the same background both times.
  const shift = pool.length % 2 === 0 ? Math.floor(step / pool.length) : 0;
  const isDark = (step + shift) % 2 === 1;
  const start = step % pool.length;
  const ordered = [...pool.slice(start), ...pool.slice(0, start)];

  const base = isDark
    ? adjust(darkest, BLACK, (color) => luminance(color) <= 0.06)
    : adjust(lightest, WHITE, (color) => luminance(color) >= 0.8);
  // Tint a near-white background slightly so white cards still show up on it.
  const tint =
    ordered.find((hex) => contrast(hex, base) >= SHAPE_CONTRAST) ?? BLACK;
  const background = luminance(base) > 0.93 ? mix(base, tint, 0.12) : base;
  const surface = mix(background, WHITE, isDark ? 0.08 : 0.65);
  const text = adjust(
    isDark ? lightest : darkest,
    isDark ? WHITE : BLACK,
    (color) =>
      Math.min(contrast(color, background), contrast(color, surface)) >=
      TEXT_CONTRAST
  );
  const visible = (hex: string) =>
    adjust(
      hex,
      text,
      (color) =>
        Math.min(contrast(color, background), contrast(color, surface)) >=
        SHAPE_CONTRAST
    );

  const primary = visible(ordered[0]);
  const accents: string[] = [];
  const addAccent = (hex: string) => {
    const accent = visible(hex);
    if (accents.length < ACCENT_COUNT && isDistinct(accent, [primary, ...accents])) {
      accents.push(accent);
    }
  };
  ordered.slice(1).forEach(addAccent);
  // Small palettes run out of colors, so fill the gaps with shades of the main one.
  [0.35, 0.55, 0.2, 0.7, 0.45].forEach((amount) => {
    addAccent(mix(primary, text, amount));
    addAccent(mix(primary, background, amount));
  });
  // If those are too alike, walk from the text color toward the background.
  for (let step = 0; step <= 20; step += 1) {
    addAccent(mix(text, background, step / 20));
    addAccent(mix(readableOn(background), background, step / 20));
  }

  return {
    background,
    surface,
    highlight: lightest,
    text,
    mutedText: mix(text, background, 0.15),
    primary,
    onPrimary: readableOn(primary),
    accents,
    onAccents: accents.map(readableOn),
  };
};
