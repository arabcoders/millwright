<template>
  <NuxtLayout name="error-layout">
    <div class="flex min-h-full flex-1 items-start justify-center py-4 sm:py-8">
      <UCard class="w-full">
        <div class="space-y-6">
          <div class="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div class="flex min-w-0 items-center gap-4">
              <KarakuSign
                v-if="error.status === 404"
                label="404"
                class="w-24 shrink-0 sm:w-32"
                aria-hidden="true"
              />
              <div class="min-w-0 space-y-2">
                <div class="flex flex-wrap items-center gap-2 text-sm text-toned">
                  <UIcon name="i-lucide-triangle-alert" class="size-4 text-warning" />
                  <span>Application error</span>
                </div>

                <h1 class="text-2xl font-semibold text-highlighted sm:text-3xl">
                  {{ error.status || 'Unknown error' }}
                  <span v-if="error.statusText"> - {{ error.statusText }}</span>
                </h1>

                <p class="max-w-3xl text-sm leading-6 text-toned">
                  An error interrupted this page. Retry or return home.
                </p>
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-2 lg:justify-end">
              <UButton color="neutral" variant="outline" size="sm" icon="i-lucide-house" to="/">
                Back to home
              </UButton>

              <UButton color="primary" size="sm" icon="i-lucide-rotate-cw" @click="handleRetry">
                Retry
              </UButton>
            </div>
          </div>

          <UAlert
            v-if="error.message"
            color="warning"
            variant="soft"
            icon="i-lucide-circle-alert"
            :title="'Details'"
            :description="error.message"
          />
        </div>

        <template v-if="error.stack" #footer>
          <section class="space-y-3">
            <button
              type="button"
              class="flex w-full items-center justify-end gap-2 text-sm font-semibold text-highlighted transition hover:text-primary"
              :aria-expanded="showStacks"
              @click="showStacks = !showStacks"
            >
              <span>Stack trace</span>
              <UIcon
                :name="showStacks ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'"
                class="size-4"
              />
            </button>

            <div
              v-if="showStacks"
              class="overflow-x-auto rounded-lg border border-default bg-elevated/60"
            >
              <pre
                class="min-w-0 p-4 text-xs leading-6 whitespace-pre-wrap text-default"
              ><code>{{ error.stack }}</code></pre>
            </div>
          </section>
        </template>
      </UCard>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app';
import { diagnostic } from '~/utils/diagnostic';

const { error } = defineProps<{
  error: NuxtError;
}>();

const showStacks = ref(false);

const handleRetry = async (): Promise<void> => {
  await clearError({ redirect: useRoute().fullPath });
};

onMounted(() =>
  diagnostic('error', {
    event: 'ui.unhandled_error',
    component: 'error-boundary',
    class_name: error?.constructor?.name,
    status: typeof error?.status === 'number' ? error.status : undefined,
  }),
);
</script>
