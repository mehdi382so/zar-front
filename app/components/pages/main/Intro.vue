<script setup lang="ts">
import { ChevronLeft, ChevronRight } from 'lucide-vue-next';

const { localeProperties } = useI18n()
</script>

<template>
  <section class="mx-auto my-6 max-w-7xl px-4">
    <div class="overflow-hidden rounded-2xl border border-(--theme-05) bg-(--theme-03)">
      <div class="flex flex-col-reverse lg:flex-row">
        <!-- Content -->
        <div class="flex w-full flex-col justify-center p-8 lg:w-2/5 lg:p-12">

          <span class="mb-3 text-sm font-semibold text-(--just-yellow)">
            ( {{ $t('intro.tag') }} )
          </span>

          <h2 class="mb-6 text-4xl font-extrabold leading-tight text-(--theme-10)">
            {{ $t('intro.title') }}
          </h2>

          <p class="mb-8 leading-8 text-(--theme-07)">
            {{ $t('intro.description') }}
          </p>

          <div>
            <NuxtLink
              to=""
              class="text-(--just-white) bg-(--button-01) inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-medium transition hover:bg-(--hover-button-01)"
            >
              <ChevronLeft v-if="localeProperties.dir === 'rtl'" class="w-4 h-4 shrink-0" />
              <ChevronRight v-else class="w-4 h-4 shrink-0" />
              {{ $t('intro.about') }}
            </NuxtLink>
          </div>
        </div>

        <!-- Image -->
        <div class="w-full lg:w-3/5">
          <img
            src="../../../assets/images/banners/banner-02.png"
            alt="About"
            class="rtl:scale-x-[-1] h-full min-h-80 w-full object-cover"
          />
        </div>
      </div>
    </div>
  </section>
</template>
about