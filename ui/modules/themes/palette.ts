export const modes = ['light', 'dark'] as const;
type Mode = (typeof modes)[number];

interface Palette {
  background: string;
  foreground: string;
  action: string;
  secondary: string;
  info: string;
  success: string;
  warning: string;
  error: string;
  surfaces?: { muted: string; panel: string; selected: string };
}

export interface Theme {
  id: string;
  name: string;
  light: Palette;
  dark: Palette;
}

function channels(color: string): [number, number, number] {
  return [
    parseInt(color.slice(1, 3), 16),
    parseInt(color.slice(3, 5), 16),
    parseInt(color.slice(5, 7), 16),
  ];
}

export function mix(from: string, to: string, amount: number) {
  const [red, green, blue] = channels(from);
  const [targetRed, targetGreen, targetBlue] = channels(to);
  const channel = (start: number, end: number) =>
    Math.round(start + (end - start) * amount)
      .toString(16)
      .padStart(2, '0');

  return `#${channel(red, targetRed)}${channel(green, targetGreen)}${channel(blue, targetBlue)}`;
}

function luminance(color: string) {
  const [red, green, blue] = channels(color);
  const linear = (value: number) => {
    const channel = value / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * linear(red) + 0.7152 * linear(green) + 0.0722 * linear(blue);
}

export function contrast(a: string, b: string) {
  const first = luminance(a);
  const second = luminance(b);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

// Move only as far toward black or white as the contrast checks require.
function adjust(color: string, pole: string, passes: (candidate: string) => boolean) {
  for (let step = 0; step <= 100; step++) {
    const candidate = mix(color, pole, step / 100);
    if (passes(candidate)) return candidate;
  }
  throw new Error(`Cannot reach the contrast target for ${color}.`);
}

function readable(color: string, pole: string, surfaces: string[], ratio: number) {
  return adjust(color, pole, (candidate) =>
    surfaces.every((surface) => contrast(candidate, surface) >= ratio),
  );
}

export function resolvePalette(palette: Palette, mode: Mode) {
  const { background, foreground: paint } = palette;
  const pole = mode === 'dark' ? '#ffffff' : '#000000';
  const { muted, panel, selected } = palette.surfaces ?? {
    muted: mix(background, paint, 0.035),
    panel: mix(background, paint, 0.065),
    selected: mix(background, paint, 0.11),
  };
  const surfaces = [background, muted, panel, selected];
  // Nuxt UI uses 15% and 75% accent fills on hovered soft and solid buttons.
  const accent = (color: string) =>
    adjust(color, pole, (candidate) =>
      surfaces.every(
        (surface) =>
          contrast(candidate, mix(surface, candidate, 0.15)) >= 4.5 &&
          contrast(background, mix(surface, candidate, 0.75)) >= 4.5,
      ),
    );
  const action = accent(palette.action);
  const secondary = accent(palette.secondary);
  const success = accent(palette.success);
  const warning = accent(palette.warning);
  const error = accent(palette.error);
  let info = accent(palette.info);
  const reserved = [action, success, warning, error];
  if (reserved.includes(info)) {
    // Some source palettes share a shade across status colors.
    info =
      [secondary, accent('#467ff0'), accent('#36a899')].find(
        (color) => !reserved.includes(color),
      ) ?? info;
  }

  const outfit = adjust(action, '#ffffff', (color) => contrast(color, '#503629') >= 4.5);

  return {
    background,
    muted,
    panel,
    selected,
    foreground: readable(paint, pole, surfaces, 7),
    'text-muted': readable(mix(paint, background, 0.22), pole, surfaces, 4.5),
    'text-dimmed': readable(mix(paint, background, 0.35), pole, surfaces, 4.5),
    border: readable(mix(background, paint, 0.48), pole, surfaces, 3),
    'border-subtle': mix(background, paint, 0.23),
    'border-strong': readable(mix(background, paint, 0.62), pole, surfaces, 3),
    action,
    secondary,
    info,
    success,
    warning,
    error,
    'mascot-outfit': outfit,
  };
}
