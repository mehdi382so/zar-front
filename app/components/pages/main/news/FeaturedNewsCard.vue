<template>
  <article
    class="w-1/2 h-151 cursor-pointer bg-(--theme-03)
    rounded-2xl shadow-sm border border-(--theme-05)
    overflow-hidden flex flex-col max-xl:w-full"
  >
    <div class="h-82.5 overflow-hidden">
      <img
        :src="news.image"
        :alt="news.title"
        class="w-full h-full hover:scale-105 transition duration-300 object-cover"
      />
    </div>

    <div class="flex flex-col flex-1 p-6">
      <div
        class="flex items-center gap-2 text-sm
        max-lg:text-[13px] max-md:text-xs
        text-(--theme-07) mb-3"
      >
        <CalendarDays class="w-4 h-4 text-(--theme-07)" />
        <span>{{ news.date }}</span>
      </div>

      <h2
        class="text-2xl max-lg:text-xl
        max-md:text-lg font-bold text-(--theme-10) mb-3"
      >
        {{ news.title }}
      </h2>

      <p
        class="text-(--theme-07)
        text-base
        max-lg:text-[15px]
        max-md:text-sm
        leading-6
        line-clamp-3
        mb-auto"
      >
        {{ news.description }}
      </p>

      <button
        class="group mt-5 w-fit flex items-center gap-2
        text-base max-md:text-sm
        text-purple-400 hover:text-purple-600
        transition-colors duration-300"
      >
        <span class="cursor-pointer">{{ t("news.button") }}</span>

        <ChevronLeft
          v-if="localeProperties.dir === 'rtl'"
          class="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-1"
        />

        <ChevronRight
          v-else
          class="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
        />
      </button>
    </div>
  </article>
</template>

<script setup>
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-vue-next"
import { useI18n } from "vue-i18n"

const { t, localeProperties } = useI18n()

defineProps({
  news: {
    type: Object,
    required: true,
  },
})
</script>