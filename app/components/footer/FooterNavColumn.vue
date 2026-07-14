<script setup>
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'

const { localeProperties } = useI18n()

defineProps({
  title: {
    type: String,
    required: true,
  },
  links: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <div>
    <!-- Column Title -->
    <h3 class="text-lg font-semibold text-(--theme-10) mb-5">{{ title }}</h3>
    
    <div class="w-12 h-1 mt-1 mb-8 rounded-full bg-(--divider)" />
    
    <!-- Links List -->
    <ul class="space-y-5">
      <li v-for="link in links" :key="link.href">
        <a
          :href="link.href"
          class="flex items-center gap-2 text-(--theme-07) hover:text-(--theme-09) transition"
        >
          <ChevronLeft v-if="localeProperties.dir === 'rtl'" class="w-4 h-4 shrink-0" />
          <ChevronRight v-else class="w-4 h-4 shrink-0" />
          <span>{{ link.label }}</span>
        </a>
      </li>
    </ul>
  </div>
</template>
