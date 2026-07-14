<template>
  <div class="mb-6 overflow-hidden rounded-2xl border border-(--theme-05) bg-(--theme-03)">
    <Transition name="fade" mode="out-in">
      <div :key="product.code" class="grid gap-6 p-4 md:grid-cols-2">
        <!-- Image -->
        <div class="order-1">
          <img
            :src="product.image"
            :alt="t(product.title)"
            class="h-full w-full rounded-2xl object-cover"
          />
        </div>

        <!-- Content -->
        <div class="order-2 flex flex-col justify-between">
          <div>
            <h2 class="text-2xl font-extrabold text-(--theme-10) md:text-3xl lg:text-4xl">{{ t(product.title) }}</h2>
            <p class="mt-4 text-sm leading-8 text-(--theme-08) md:text-base">{{ t(product.description) }}</p>
            
            <!-- Attributes -->
            <div class="mt-6 flex flex-wrap gap-3">
              <span
                v-for="attr in product.attributes"
                :key="attr.key"
                class="rounded-lg border border-(--theme-05) bg-(--theme-04)/60 px-3 py-2 text-sm font-medium text-(--theme-10) backdrop-blur-sm"
              >
                {{ t(attr.key) }} : {{ t(attr.value) }}
              </span>
            </div>

            <!-- Views -->
              <div class="mt-6 flex items-center gap-2 text-(--theme-08)">
                <Eye class="h-5 w-5 text-(--theme-08)" />
                <span>{{ product.views_count }} {{ t("views") }}</span>
              </div>
            </div>
            
            <!-- Navigation -->
            <div class="mt-8 flex items-center gap-3">
              <button
                class="cursor-pointer rounded-full bg-(--just-yellow) p-3 text-(--just-black) transition"
                @click="$emit('prev')"
              >
                <ChevronRight v-if="isRtl" class="h-5 w-5" />
                <ChevronLeft v-else class="h-5 w-5" />
              </button>

              <button
                  class="cursor-pointer rounded-full bg-(--just-yellow) p-3 text-(--just-black) transition"
                  @click="$emit('next')"
              >
                <ChevronLeft v-if="isRtl" class="h-5 w-5" />
                <ChevronRight v-else class="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
    </Transition>
  </div>
</template>

<script setup>
import { Eye, ChevronLeft, ChevronRight } from "lucide-vue-next";
import { useI18n } from "vue-i18n";

const { t, locale } = useI18n();
const isRtl = computed(() => {
  return ["fa", "ar"].includes(locale.value);
});

defineProps({
  product: { type: Object, required: true }
});

defineEmits([ "next", "prev" ]);
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: all .35s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(15px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-15px);
}
</style>
