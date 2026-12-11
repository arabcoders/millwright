import { useStorage } from '@vueuse/core';
import { computed, shallowRef, watch, watchEffect } from 'vue';
import { catalog, defaultTheme, storageKey } from '#build/millwright-theme-catalog';
import placeholderArt from '~/assets/brand/karaku-placeholder.svg?raw';

const ids = new Set([defaultTheme, ...catalog.map(({ id }) => id)]);

export default defineNuxtPlugin(() => {
  const saved = useStorage(storageKey, defaultTheme, undefined, { writeDefaults: false });
  const selected = computed(() => (ids.has(saved.value) ? saved.value : defaultTheme));
  const preview = shallowRef<{ picker: symbol; id: string }>();
  const active = computed(() => preview.value?.id ?? selected.value);
  const mode = useColorMode();
  const placeholder = shallowRef('');

  function showPreview(picker: symbol, id?: string) {
    if (id && ids.has(id)) {
      preview.value = { picker, id };
    } else if (preview.value?.picker === picker) {
      preview.value = undefined;
    }
  }

  function select(id: string) {
    if (ids.has(id)) {
      saved.value = id;
    }
  }

  watchEffect(() => {
    const id = active.value;
    if (id === defaultTheme) {
      delete document.documentElement.dataset.mwTheme;
    } else {
      document.documentElement.dataset.mwTheme = id;
    }
  });

  // An SVG used as an image or video poster can't inherit the page palette.
  watch(
    [active, () => mode.value],
    () => {
      const outfit = getComputedStyle(document.documentElement)
        .getPropertyValue('--mw-theme-mascot-outfit')
        .trim();
      const style = outfit
        ? `<style>
  .outfit { fill: ${outfit}; }
  .backdrop { fill: color-mix(in srgb, ${outfit} 8%, #0c0a09); }
  .glow { fill: color-mix(in srgb, ${outfit} 20%, #0c0a09); }
  .rings { stroke: color-mix(in srgb, ${outfit} 32%, #0c0a09); }
</style>`
        : '';
      const svg = placeholderArt.replace('<!-- palette -->', () => style);
      placeholder.value = `data:image/svg+xml,${encodeURIComponent(svg)}`;
    },
    { immediate: true, flush: 'post' },
  );

  return { provide: { appearance: { selected, select, showPreview, placeholder } } };
});
