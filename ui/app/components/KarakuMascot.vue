<template>
  <span
    class="mw-karaku block [&>svg]:h-auto [&>svg]:w-full"
    aria-hidden="true"
    v-html="poses[pose]"
  />
</template>

<script setup lang="ts">
import head from '~~/public/favicon.svg?raw';
import developer from '~/assets/brand/karaku-developer.svg?raw';
import organizing from '~/assets/brand/karaku-organizing.svg?raw';
import scheduling from '~/assets/brand/karaku-scheduling.svg?raw';
import sleeping from '~/assets/brand/karaku-sleeping.svg?raw';

const poses = { head, developer, organizing, scheduling, sleeping };

defineProps<{ pose: keyof typeof poses }>();
</script>
