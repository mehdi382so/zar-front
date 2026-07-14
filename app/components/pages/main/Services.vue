<template>
  <section class="mx-auto my-6 max-w-7xl px-4">
    <div class="grid grid-cols-2 xl:grid-cols-4 gap-6 max-xl:gap-4 max-md:gap-2">
      <div
        v-for="item in cards"
        :key="item.id"
        class="flex flex-col h-80 max-md:h-68 max-xl:h-72 rounded-2xl border border-(--theme-05) bg-(--theme-03) p-6 max-xl:p-4 max-md:p-2 shadow-sm"
      >
        <div class="flex justify-center">
          <div
            class="flex xl:h-20 xl:w-20 h-16 w-16 items-center justify-center rounded-full bg-(--theme-01)"
            :class="item.iconColor"
          >
            <component :is="item.icon" class="xl:h-10 xl:w-10 w-8 h-8"/>
          </div>
        </div>

        <h3 class="mt-6 text-center text-xl font-bold text-(--theme-10)">
          {{ t(item.title) }}
        </h3>

        <p class="mt-4 text-center text-sm leading-7 text-(--theme-07) line-clamp-2">
          {{ t(item.description) }}
        </p>

        <div class="mt-auto pt-6">
          <button
            class="cursor-pointer w-full rounded-xl py-3 font-medium text-white transition"
            :class="[item.buttonColor, item.buttonHover]"
          >
            {{ t(item.buttonText) }}
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useServices } from "~/composables/useServices"
import { useI18n } from "vue-i18n";

const { t } = useI18n();
const cards = useServices()
  
</script>
