<template>
  <UFormField label="Color mode">
    <USelect v-model="color.preference" :items="modes" class="w-full" />
  </UFormField>

  <UFormField label="Theme">
    <USelectMenu
      v-model:open="open"
      :model-value="selected"
      :items="themes"
      value-key="id"
      highlight-on-hover
      class="w-full"
      @highlight="showPreview(picker, open ? $event?.value : undefined)"
      @update:open="(value) => !value && showPreview(picker)"
      @update:model-value="choose"
    >
      <template #item-leading="{ item }">
        <span
          :data-mw-theme="item.id === defaultTheme ? undefined : item.id"
          class="mw-theme-swatch"
          aria-hidden="true"
        >
          <span class="size-2 rounded-full bg-(--swatch-text)" />
          <span class="size-2 rounded-full bg-(--swatch-accent)" />
        </span>
      </template>
    </USelectMenu>
  </UFormField>
</template>

<script setup lang="ts">
import { onScopeDispose, ref } from 'vue';
import { catalog, defaultTheme } from '#build/millwright-theme-catalog';

const color = useColorMode();
const { selected, select, showPreview } = useNuxtApp().$appearance;
const picker = Symbol();
const open = ref(false);
const modes = [
  { label: 'System', value: 'system', icon: 'i-lucide-monitor' },
  { label: 'Light', value: 'light', icon: 'i-lucide-sun' },
  { label: 'Dark', value: 'dark', icon: 'i-lucide-moon' },
];
const themes = [{ id: defaultTheme, label: 'Default' }, ...catalog];

function choose(id: string | undefined) {
  if (id) select(id);
  showPreview(picker);
}

onScopeDispose(() => showPreview(picker));
</script>
