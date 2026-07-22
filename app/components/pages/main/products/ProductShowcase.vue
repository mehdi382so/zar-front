<template>
  <section class="mx-auto my-6 w-full max-w-7xl px-4">
    <ProductHero
      v-if="selectedProduct"
      :product="selectedProduct"
      @next="nextProduct"
      @prev="prevProduct"
    />

    <ProductGrid
      :products="visibleProducts"
      :selected-index="selectedIndex"
      @select="selectProduct"
    />
  </section>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from "vue";
import ProductHero from "./ProductHero.vue";
import ProductGrid from "./ProductGrid.vue";
import { useProducts } from "~/composables/useProducts";

const products = await useProducts();
const visibleProducts = computed(() => products.slice(0, 4));

const selectedIndex = ref(0);
const selectedProduct = computed(() => visibleProducts.value[selectedIndex.value]);

const nextProduct = () => {
  if (!visibleProducts.value.length) return;
  selectedIndex.value = (selectedIndex.value + 1) % visibleProducts.value.length;
};

const prevProduct = () => {
  if (!visibleProducts.value.length) return;
  selectedIndex.value = (selectedIndex.value - 1 + visibleProducts.value.length) % visibleProducts.value.length;
};

const selectProduct = (index) => selectedIndex.value = index;

let interval;

onMounted(() => {
  interval = setInterval(nextProduct, 5000);
});

onUnmounted(() => {
  clearInterval(interval);
});
</script>
