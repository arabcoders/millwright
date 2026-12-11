<template>
  <UPopover v-model:open="open" :content="{ align: 'end' }">
    <UButton
      icon="i-lucide-palette"
      color="neutral"
      variant="ghost"
      size="sm"
      square
      title="Appearance"
      aria-label="Appearance"
    />
    <template #content>
      <div v-if="open" class="grid w-64 max-w-[calc(100vw-2rem)] gap-3 p-3">
        <AppearancePicker />
      </div>
    </template>
  </UPopover>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const open = ref(false);
</script>
