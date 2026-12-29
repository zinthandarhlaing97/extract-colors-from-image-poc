import { extractColors } from "extract-colors";
import { FinalColor } from "extract-colors/lib/types/Color";

const MAX_COLORS = 8;
/** Colors covering less of the image than this are treated as noise. */
const MIN_AREA = 0.01;
/**
 * Tiny details still count as accents, like lit windows in a dark scene, when
 * they are vivid and clearly unlike every other color in the palette.
 */
const MAX_ACCENTS = 2;
const ACCENT_MIN_AREA = 0.001;
const ACCENT_MIN_VIVIDNESS = 0.12;
const ACCENT_MIN_DIFFERENCE = 0.15;
/** Shades this close to an accent are counted as part of it. */
const ACCENT_SPREAD = 0.06;
/** Soft, muted images are split more finely until they reach this many. */
const TARGET_COLORS = 6;
/**
 * Colors closer than this (in OKLab) look alike and share one swatch. Vivid
 * images use the first value; the later ones pick up subtler differences.
 */
const DIFFERENCE_STEPS = [0.13, 0.12, 0.11, 0.1, 0.09, 0.08, 0.07, 0.06];
/** A shade filling this much of its neighborhood is a flat, exact color. */
const FLAT_COLOR_SHARE = 0.4;
/**
 * A shade that fills this much of its group, and is this many times more vivid
 * than the group's typical color, is a real color that got blended away.
 */
const VIVID_SHARE = 0.1;
const VIVID_RATIO = 1.25;
/** Shades this close are treated as the same color with a little noise. */
const NOISE_DIFFERENCE = 0.03;
/** Lightness counts for less than hue, so shades of one color stay together. */
const LIGHTNESS_WEIGHT = 0.6;
/** Hue counts for more, so dark green and dark blue don't share a swatch. */
const HUE_WEIGHT = 1.4;

interface Lab {
  l: number;
  a: number;
  b: number;
}

interface Shade {
  color: FinalColor;
  lab: Lab;
  area: number;
}

const toLinear = (channel: number) => {
  const value = channel / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
};

/**
 * OKLab exaggerates differences between near-black shades. This is the standard
 * correction (the "toe" from Okhsl), which brings lightness in line with sight.
 */
const correctLightness = (l: number) => {
  const k1 = 0.206;
  const k2 = 0.03;
  const k3 = (1 + k1) / (1 + k2);
  const x = k3 * l - k1;
  return (x + Math.sqrt(x * x + 4 * k2 * k3 * l)) / 2;
};

/** OKLab is a color space where distance matches how different colors look. */
const toOklab = ({ red, green, blue }: FinalColor): Lab => {
  const r = toLinear(red);
  const g = toLinear(green);
  const b = toLinear(blue);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return {
    l: correctLightness(
      0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s
    ),
    a: 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    b: 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  };
};

const difference = (x: Lab, y: Lab) => {
  const vividness = Math.hypot(x.a, x.b) - Math.hypot(y.a, y.b);
  // What is left of the color difference after vividness is the hue change.
  const hueSquared = Math.max(
    0,
    (x.a - y.a) ** 2 + (x.b - y.b) ** 2 - vividness ** 2
  );
  return Math.hypot(
    (x.l - y.l) * LIGHTNESS_WEIGHT,
    vividness,
    Math.sqrt(hueSquared) * HUE_WEIGHT
  );
};

/** White is kept apart from pale tints, which would otherwise absorb it. */
const isWhite = ({ l, a, b }: Lab) => l > 0.955 && Math.hypot(a, b) < 0.008;

const vividness = ({ lab }: Shade) => Math.hypot(lab.a, lab.b);

/** Favors large areas, with a boost for vivid colors so small accents count. */
const prominence = (shade: Shade) =>
  Math.sqrt(shade.area) * (0.05 + vividness(shade));

const byProminence = (x: Shade, y: Shade) => prominence(y) - prominence(x);

const findNearest = (shade: Shade, others: Shade[], limit = Infinity) => {
  let nearest: Shade | undefined;
  let nearestDifference = limit;
  others.forEach((other) => {
    const current = difference(other.lab, shade.lab);
    if (current < nearestDifference) {
      nearest = other;
      nearestDifference = current;
    }
  });
  return nearest;
};

/**
 * Photos spread one color over many slightly different shades. This gives each
 * shade the area of its close neighbors, and swaps it for the most typical one.
 * Flat colors, as in logos and illustrations, are kept exactly as they are.
 */
const smoothNoise = (shades: Shade[]): Shade[] =>
  shades.map((shade) => {
    const similar = shades.filter(
      (other) =>
        isWhite(other.lab) === isWhite(shade.lab) &&
        difference(other.lab, shade.lab) < NOISE_DIFFERENCE
    );
    const area = similar.reduce((total, other) => total + other.area, 0);
    if (shade.area >= area * FLAT_COLOR_SHARE) {
      return { ...shade, area: area + shade.area };
    }
    const average = (channel: keyof Lab) =>
      similar.reduce((total, { lab, area }) => total + lab[channel] * area, 0) /
      area;
    const center = { l: average("l"), a: average("a"), b: average("b") };
    const typical = findNearest({ ...shade, lab: center }, similar) ?? shade;
    return { ...typical, area };
  });

/** Groups shades around the most prominent colors that look different enough. */
const groupShades = (shades: Shade[], smoothed: Shade[], minDifference: number) => {
  const mains: Shade[] = [];
  smoothed.forEach((shade) => {
    const alike = mains.filter((main) => isWhite(main.lab) === isWhite(shade.lab));
    if (!findNearest(shade, alike, minDifference)) mains.push(shade);
  });

  const groups = mains.map((main) => ({ main, area: 0, strongest: main, best: 0 }));
  shades.forEach((shade) => {
    const alike = mains.filter((main) => isWhite(main.lab) === isWhite(shade.lab));
    const nearest = findNearest(shade, alike);
    const group = groups.find(({ main }) => main === nearest);
    if (!group) return;
    group.area += shade.area;
    if (prominence(shade) > group.best) {
      group.strongest = shade;
      group.best = prominence(shade);
    }
  });

  const result = groups.map(({ main, area, strongest }) => {
    const isBlendedAway =
      strongest.area >= area * VIVID_SHARE &&
      vividness(strongest) >= vividness(main) * VIVID_RATIO;
    return { ...(isBlendedAway ? strongest : main), area };
  });
  const visible = result.filter(({ area }) => area >= MIN_AREA);
  return visible.length > 0 ? visible : result;
};

/** Finds small, vivid details that the main colors don't represent. */
const findAccents = (shades: Shade[], smoothed: Shade[], groups: Shade[]) => {
  const accents: Shade[] = [];
  const candidates = smoothed
    .filter((shade) => vividness(shade) >= ACCENT_MIN_VIVIDNESS)
    .map((shade) => ({
      ...shade,
      area: shades.reduce(
        (total, other) =>
          difference(other.lab, shade.lab) < ACCENT_SPREAD
            ? total + other.area
            : total,
        0
      ),
    }))
    .filter(({ area }) => area >= ACCENT_MIN_AREA)
    .sort(byProminence);

  candidates.forEach((shade) => {
    if (accents.length >= MAX_ACCENTS) return;
    const isCovered = findNearest(
      shade,
      [...groups, ...accents],
      ACCENT_MIN_DIFFERENCE
    );
    if (!isCovered) accents.push(shade);
  });
  return accents;
};

/** Joins the two most similar colors until the palette is small enough. */
const limitGroups = (groups: Shade[]) => {
  const limited = [...groups].sort(byProminence);
  while (limited.length > MAX_COLORS) {
    let mergeFrom = limited.length - 1;
    let mergeInto = 0;
    let smallest = Infinity;
    limited.forEach((shade, from) => {
      limited.slice(0, from).forEach((other, into) => {
        if (isWhite(shade.lab) !== isWhite(other.lab)) return;
        const current = difference(shade.lab, other.lab);
        if (current >= smallest) return;
        smallest = current;
        mergeFrom = from;
        mergeInto = into;
      });
    });
    const [merged] = limited.splice(mergeFrom, 1);
    limited[mergeInto] = {
      ...limited[mergeInto],
      area: limited[mergeInto].area + merged.area,
    };
  }
  return limited.sort(byProminence);
};

/** The library never reports images that fail to load, so load them here. */
const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Could not load the image"));
    image.src = src;
  });

export const extractPalette = async (src: string): Promise<FinalColor[]> => {
  const image = await loadImage(src);

  // The library merges by raw RGB distance, which ignores hue and can fold
  // purple into teal. Zero distances turn that off so we can group instead.
  const shades = await extractColors(image, {
    distance: 0,
    hueDistance: 0,
    saturationDistance: 0,
    lightnessDistance: 0,
  });

  // Measure against the visible pixels only, so the empty space around a
  // transparent logo doesn't make its colors look like noise.
  const visibleArea = shades.reduce((total, { area }) => total + area, 0);
  const all = shades.map((color) => ({
    color,
    lab: toOklab(color),
    area: color.area / visibleArea,
  }));
  const smoothed = smoothNoise(all).sort(byProminence);

  let groups: Shade[] = [];
  for (const minDifference of DIFFERENCE_STEPS) {
    groups = groupShades(all, smoothed, minDifference);
    if (groups.length >= TARGET_COLORS) break;
  }

  const accents = findAccents(all, smoothed, groups);
  return limitGroups([...groups, ...accents]).map(({ color, area }) => ({ ...color, area }));
};
