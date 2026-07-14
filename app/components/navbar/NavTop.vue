<script setup lang="ts">
import { Moon, Sun, Search, Menu } from 'lucide-vue-next'
import NavLangSwitcher from './NavLangSwitcher.vue'

const emit = defineEmits<{
  (e: 'open-drawer'): void
}>()

const { isDark, toggle } = useTheme()
</script>

<template>
  <div class="border-b border-(--theme-05)">
    <div class="mx-auto flex h-20 max-w-7xl items-center justify-between px-4">

      <!-- Logo and company name -->
      <NuxtLink to="/" class="flex items-center gap-2">
        <img class="h-16 w-fuh-16" src="../../assets/images/logoes/company-logo.png" alt="Zar Spring Logo">
        <span class="text-lg font-semibold text-(--theme-10)">{{ $t('name') }}</span>
      </NuxtLink>

      <!-- Search input and login button -->
      <div class="flex items-center gap-3 max-md:hidden">
        <div class="relative w-56">
          <Search class="pointer-events-none absolute inset-s-3 top-1/2 -translate-y-1/2 h-4 w-4 text-(--theme-07)" />

          <input
            type="text"
            :placeholder="$t('search')"
            class="h-10 w-full rounded-xl border ps-10 pe-4 text-sm outline-none transition
                   text-(--theme-08) placeholder:text-(--theme-07) bg-(--theme-01) border-(--theme-05)
                   focus:border-(--theme-06) hover:border-(--theme-06)"
          />
        </div>
        <button class="h-10 cursor-pointer rounded-xl px-5 text-sm font-medium
                       bg-(--button-01) text-(--just-white) hover:bg-(--hover-button-01)">
          {{ $t('login') }}
        </button>
      </div>

      <div class="flex items-center gap-2">
        <NavLangSwitcher />

        <button
          @click="toggle"
          class="cursor-pointer flex h-10 w-10 items-center justify-center rounded-xl border 
                 border-(--theme-05) bg-(--theme-01) transition 
                 hover:border-(--theme-06)
                   "
        >
          <ClientOnly>
            <Sun v-if="isDark" class="h-5 w-5 text-yellow-400" />
            <Moon v-else class="h-5 w-5 text-(--theme-07)" />
          </ClientOnly>
        </button>
        
        <!-- hidden in size 1280 and above -->
        <button
          @click="emit('open-drawer')"
          class="hidden max-xl:flex cursor-pointer h-10 w-10 items-center justify-center border rounded-xl transition
                 bg-(--theme-01) border-(--theme-05) hover:border-(--theme-06) text-(--theme-07)"
        >
          <Menu class="h-5 w-5" />
        </button>
      </div>

    </div>
  </div>
</template>