<template>
  <article
    class="h-36.25 bg-(--theme-03)
    hover:bg-(--theme-04)
    transition-colors duration-300
    rounded-2xl
    border border-(--theme-05)
    shadow-sm
    p-4
    flex items-center justify-between"
  >
    <div class="flex items-center gap-4 flex-1">
      <img
        :src="news.image"
        :alt="news.title"
        class="w-32.5 h-27.5 rounded-xl object-cover"
      />

      <div class="flex flex-col">
        <div
          class="flex items-center gap-2
          text-xs max-md:text-[11px]
          text-(--theme-07) mb-2"
        >
          <CalendarDays class="w-3.5 h-3.5 text-(--theme-07)" />
          <span>{{ t(news.date) }}</span>
        </div>

        <h3
          class="text-lg
          max-lg:text-base
          max-md:text-[15px]
          font-semibold
          text-(--theme-10)
          mb-1"
        >
          {{ t(news.title) }}
        </h3>

        <p
          class="text-sm
          max-md:text-xs
          text-(--theme-07)
          line-clamp-2"
        >
          {{ t(news.description) }}
        </p>
      </div>
    </div>

    <ChevronLeft
      v-if="localeProperties.dir === 'rtl'"
      class="w-6 h-6 ml-4 text-(--theme-07)"
    />

    <ChevronRight
      v-else
      class="w-6 h-6 ml-4 text-(--theme-07)"
    />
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