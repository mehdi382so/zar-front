<script setup>
import { MapPin, Phone, Mail } from 'lucide-vue-next'

</script>

<template>
  <div>
    <!-- Logo & Company Name -->
    <div class="flex items-center gap-3 mb-6">
      <NuxtLink to="/" class="flex items-center gap-2">
        <img class="h-18 w-fuh-18" src="../../assets/images/logoes/company-logo.png" alt="Zar Spring Logo">
      </NuxtLink>

      <div>
        <h3 class="text-xl font-bold text-(--theme-10)">{{ $t('footer.brand.name') }}</h3>
        <p class="text-sm text-(--theme-07) mt-1">{{ $t('footer.brand.slogan') }}</p>
      </div>
    </div>

    <!-- Description -->
    <p class="text-sm leading-5 text-(--theme-07)">{{ $t('footer.brand.description') }}</p>
    
    <!-- Contact Info -->
    <div class="mt-8 space-y-4">
      <div class="flex items-start gap-3">
        <MapPin class="w-5 h-5 mt-0.5 text-(--icon) shrink-0" />
        <p class="text-sm leading-6 text-(--theme-07)">{{ $t('footer.brand.address') }}</p>
      </div>

      <div class="flex items-center gap-3">
        <Phone class="w-5 h-5 mt-0.5 text-(--icon) shrink-0" />
        <a href="tel:+982112345678" class="text-sm text-(--theme-07) hover:text-(--theme-09) transition-colors">021-12345678</a>
      </div>

      <div class="flex items-center gap-3">
        <Mail class="w-5 h-5 mt-0.5 text-(--icon) shrink-0" />
        <a href="mailto:info@example.com" class="text-sm text-(--theme-07) hover:text-(--theme-09) transition-colors">info@example.com</a>
      </div>
    </div>
  </div>
</template>
