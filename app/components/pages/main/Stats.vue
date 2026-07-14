<script setup lang="ts">
const stats = computed(() => {
  return [
    { value: "50+", title: "stats.0.title" },
    { value: "20+", title: "stats.1.title" },
    { value: "500+", title: "stats.2.title" },
    { value: "30+", title: "stats.3.title" },
  ]
})
</script>

<template>
  <section class="mx-auto my-6 max-w-7xl px-4">
    <div class="grid grid-cols-4 max-xl:grid-cols-2 justify-center gap-6 max-xl:gap-4 max-md:gap-2">
      <div
        v-for="(item, index) in stats"
        :key="index"
        class="flex h-40 max-xl:h-36 max-md:h-32 w-full flex-col items-center justify-center
               gap-2 rounded-2xl border border-(--theme-05) bg-(--theme-03) p-6 text-center"
      >
        <span class="bg-linear-to-r from-blue-500 to-purple-600 bg-clip-text text-4xl max-xl:text-3xl font-extrabold text-transparent">
          {{ item.value }}
        </span>

        <span class="text-xl max-xl:text-sm text-(--theme-07)">
          {{ $t(item.title) }}
        </span>
      </div>
    </div>
  </section>
</template>
