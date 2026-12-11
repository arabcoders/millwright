<template>
  <div class="min-h-dvh">
    <AppRoot>
      <main
        class="shell-surface flex min-h-dvh w-full items-center justify-center px-4 py-8 sm:px-6"
      >
        <div class="w-full max-w-md space-y-6">
          <header class="mw-karaku mx-auto w-56 [&_svg]:h-auto [&_svg]:w-full">
            <span class="sr-only">Millwright</span>
            <div class="dark:hidden" aria-hidden="true" v-html="lightLogo" />
            <div class="hidden dark:block" aria-hidden="true" v-html="darkLogo" />
          </header>
          <NewVersion />
          <slot />
        </div>
      </main>
    </AppRoot>
  </div>
</template>

<script setup lang="ts">
import AppRoot from '~/components/AppRoot.vue';
import darkLogo from '~~/public/brand/logo-dark.svg?raw';
import lightLogo from '~~/public/brand/logo-primary.svg?raw';
</script>
