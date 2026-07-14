<script setup>
import { Instagram, Send, Twitter, Linkedin } from 'lucide-vue-next'

const socialLinks = [
  { icon: Instagram, href: '#', hoverClass: 'hover:text-pink-500 dark:hover:text-pink-500' },
  { icon: Send, href: '#', hoverClass: 'hover:text-sky-500 dark:hover:text-sky-500'  },
  { icon: Twitter, href: '#', hoverClass: 'hover:text-sky-400 dark:hover:text-sky-400'  },
  { icon: Linkedin, href: '#', hoverClass: 'hover:text-blue-500 dark:hover:text-blue-500'},
]
</script>

<template>
  <div class="mt-12 pt-6 border-t border-(--theme-05) flex flex-col md:flex-row items-center justify-between gap-4">
    <!-- Copyright -->
    <p class="text-sm text-(--theme-07)">{{ $t('footer.bottom.copyright') }}</p>
    
    <!-- Social Icons -->
    <div class="flex items-center divide-x divide-(--theme-05)">
      <a
        v-for="social in socialLinks"
        :key="social.href"
        :href="social.href"
        :class="['px-4 text-(--theme-07) transition-colors', social.hoverClass]"
      >
        <component :is="social.icon" class="w-5 h-5" />
      </a>
    </div>
  </div>
</template>
