<template>
  <article
    @click="$emit('click')"
    class="cursor-pointer overflow-hidden rounded-2xl border bg-(--theme-03) transition-all duration-300"
    :class="selected ? 'border-(--just-yellow)' : 'border-(--theme-05)'"
  >
    <!-- Image -->
    <div class="relative m-2 h-28 overflow-hidden rounded-2xl sm:h-36 md:h-44">
      <img
        :src="product.image"
        :alt="t(product.title)"
        class="h-full w-full rounded-2xl object-cover transition duration-300 hover:scale-105"
      />

      <!-- Views -->
      <div class="absolute bottom-2 left-2 flex items-center gap-1 rounded-full bg-black/60 px-2 py-1 text-xs text-white backdrop-blur">
          <span>{{ product.views_count }}</span>
          <Eye class="h-4 w-4" :stroke-width="2"/>
      </div>
    </div>

    <!-- Content -->
    <div class="p-3 sm:p-4">
      <h3 class="line-clamp-1 text-sm font-bold text-(--theme-10) sm:text-base md:text-lg">{{ t(product.title) }}</h3>
      <p class="mt-1 line-clamp-1 text-xs text-(--theme-07) sm:text-sm">{{ t(product.description) }}</p>
        
      <!-- Tags -->
      <div class="relative mt-4">
        <div class="hide-scrollbar flex gap-2 overflow-x-auto whitespace-nowrap">
          <span
            v-for="attr in product.attributes"
            :key="attr.key"
            class="rounded-lg border border-(--theme-05) bg-(--theme-04)/60 px-3 py-2 text-sm font-medium text-(--theme-10) backdrop-blur-sm"
          >
            {{ t(attr.key) }} : {{ t(attr.value) }}
          </span>
        </div>

        <!-- Fade -->
        <div
          class="pointer-events-none absolute top-0 h-full w-10"
          :class="
            isRtl
              ? 'left-0 bg-linear-to-r from-(--theme-03)/90 via-(--theme-03)/40 to-transparent'
              : 'right-0 bg-linear-to-l from-(--theme-03)/90 via-(--theme-03)/40 to-transparent'
          "
        />
      </div>
    </div>
  </article>
</template>

<script setup>
import { useI18n } from "vue-i18n";
import { Eye } from "lucide-vue-next";

const { t, locale } = useI18n();
const isRtl = computed(() => {
  return ["fa", "ar"].includes(locale.value)
})

defineProps({
  product: {
    type: Object,
    required: true
  },
  selected: {
    type: Boolean,
    default: false
  }
});

defineEmits([
  "click"
]);
</script>

<style scoped>
.hide-scrollbar {
  overflow-x: auto;
  overflow-y: hidden;
  scroll-behavior: smooth;
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.hide-scrollbar::-webkit-scrollbar {
  display: none;
}
</style>
