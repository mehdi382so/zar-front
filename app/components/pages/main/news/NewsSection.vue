<template>
  <section
    class="mx-auto my-6 w-full max-w-7xl px-4 flex gap-6 xl:flex-row max-xl:flex-col"
  >
    <FeaturedNewsCard
      :news="featuredNews"
    />

    <div
      class="w-1/2 h-full flex flex-col gap-2 cursor-pointer
      max-xl:w-full max-xl:grid max-xl:grid-cols-2
      max-xl:gap-4 max-lg:grid-cols-1"
    >
      <NewsCard
        v-for="item in newsList"
        :key="item.id"
        :news="item"
      />
    </div>
  </section>
</template>

<script setup>
import FeaturedNewsCard from "./FeaturedNewsCard.vue"
import NewsCard from "./NewsCard.vue"
import { useNews } from "~/composables/useNews"

const allNews = await useNews()

const featuredNews = allNews[0]
const newsList = allNews.slice(1)
</script>