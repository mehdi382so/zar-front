<script setup>
import { Mail } from 'lucide-vue-next'
const email = ref('')

</script>

<template>
  <div>
    <!-- Title -->
    <h3 class="text-lg font-semibold text-(--theme-10) mb-5">{{ $t('footer.newsletter.title') }}</h3>
    
    <div class="w-12 h-1 mt-1 mb-8 rounded-full bg-(--divider)" />

    <!-- Description -->
    <p class="text-sm leading-7 text-(--theme-07) mb-5">{{ $t('footer.newsletter.description') }}</p>
    
    <!-- Email Input -->
    <div class="relative mb-4">
      <Mail class="pointer-events-none absolute inset-s-3 top-1/2 -translate-y-1/2 h-4 w-4 text-(--theme-07)" />
      <input
        v-model="email"
        type="email"
        :placeholder="$t('footer.newsletter.placeholder')"
        class="h-10 w-full rounded-xl border ps-10 pe-4 text-sm outline-none transition
               text-(--theme-08) placeholder:text-(--theme-07) bg-(--theme-01) border-(--theme-05)
               focus:border-(--theme-06) hover:border-(--theme-06)"
      />
    </div>

    <!-- Subscribe Button -->
    <button
      class="cursor-pointer w-full h-11 rounded-xl bg-(--button-01) hover:bg-(--hover-button-01) text-(--just-white) text-sm font-medium transition-colors"
      @click="handleSubscribe"
    >
      {{ $t('footer.newsletter.button') }}
    </button>
  </div>
</template>
