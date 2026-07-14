<template>
  <div class="product-scroll overflow-x-auto">
    <div class="flex gap-3 sm:gap-4">
      <div
        v-for="(product, index) in products"
        :key="product.code"
        class="shrink-0 w-42.5 sm:w-55 md:w-60 lg:w-[calc((100%-3rem)/4)]"
      >
        <ProductCard
          :product="product"
          :selected="index === selectedIndex"
          @click="$emit('select', index)"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import ProductCard from "./ProductCard.vue";

defineProps({
    products: {
        type: Array,
        required: true
    },
    selectedIndex: {
        type: Number,
        required: true
    }
});

defineEmits(["select"]);
</script>

<style scoped>
.product-scroll {
    overflow-x: auto;
    overflow-y: hidden;
    scroll-behavior: smooth;
    scrollbar-width: thin;
    scrollbar-color: var(--just-yellow) transparent;
}

.product-scroll::-webkit-scrollbar {
    height: 4px;
}

.product-scroll::-webkit-scrollbar-track {
    background: transparent;
}

.product-scroll::-webkit-scrollbar-thumb {
    background: var(--just-yellow);
    border-radius: 999px;
}

.product-scroll::-webkit-scrollbar-thumb:hover {
    background: var(--just-yellow);
}
</style>
