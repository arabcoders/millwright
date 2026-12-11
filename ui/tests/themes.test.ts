import { expect, test } from 'bun:test';
import { storageKey, themes, themeStartupScript } from '../modules/themes/catalog';
import { contrast, mix, modes, resolvePalette } from '../modules/themes/palette';

test('restores saved theme', () => {
  const startup = new Function('localStorage', 'document', themeStartupScript());
  for (const saved of ['nord', 'default', 'removed-theme', null]) {
    const dataset = {};
    startup(
      { getItem: (key: string) => (key === storageKey ? saved : null) },
      { documentElement: { dataset } },
    );
    expect(dataset).toEqual(saved === 'nord' ? { mwTheme: 'nord' } : {});
  }
});

test('readable surface colors', () => {
  for (const theme of themes) {
    for (const mode of modes) {
      const palette = resolvePalette(theme[mode], mode);
      for (const surface of ['background', 'muted', 'panel', 'selected'] as const) {
        for (const [role, ratio] of [
          ['foreground', 7],
          ['text-muted', 4.5],
          ['text-dimmed', 4.5],
          ['border', 3],
        ] as const) {
          expect(
            contrast(palette[role], palette[surface]),
            `${theme.name} ${mode}: ${role} on ${surface}`,
          ).toBeGreaterThanOrEqual(ratio);
        }
      }
    }
  }
});

test('readable hover labels', () => {
  for (const theme of themes) {
    for (const mode of modes) {
      const palette = resolvePalette(theme[mode], mode);
      for (const surface of ['background', 'muted', 'panel', 'selected'] as const) {
        for (const role of [
          'action',
          'secondary',
          'info',
          'success',
          'warning',
          'error',
        ] as const) {
          const accent = palette[role];
          const label = `${theme.name} ${mode}: ${role} on ${surface}`;
          expect(
            contrast(accent, mix(palette[surface], accent, 0.15)),
            `${label}, soft button`,
          ).toBeGreaterThanOrEqual(4.5);
          expect(
            contrast(palette.background, mix(palette[surface], accent, 0.75)),
            `${label}, solid button`,
          ).toBeGreaterThanOrEqual(4.5);
        }
      }
    }
  }
});

test('contrasting mascot outfit', () => {
  for (const theme of themes) {
    for (const mode of modes) {
      const palette = resolvePalette(theme[mode], mode);
      const label = `${theme.name} ${mode}`;
      expect(contrast(palette['mascot-outfit'], '#503629'), label).toBeGreaterThanOrEqual(4.5);
    }
  }
});
