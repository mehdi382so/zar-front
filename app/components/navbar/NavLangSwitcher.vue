<template>
  <div ref="containerRef" class="relative">
    <button
      @click="isOpen = !isOpen"
      class="cursor-pointer flex h-10 items-center gap-2 px-3 border rounded-xl transition select-none
             bg-(--theme-01) border-(--theme-05) text-(--theme-07) hover:border-(--theme-06)"
    >
      <span class="text-base leading-none">{{ currentLocale.flag }}</span>
      <span class="text-sm font-medium md:block hidden">{{ currentLocale.label }}</span>
      <ChevronDown 
        class="h-3.5 w-3.5 text-(--theme-07) transition-transform duration-200"
        :class="isOpen ? 'rotate-180' : ''"
      />
    </button>

    <Transition
      enter-active-class="transition duration-150 ease-out"
      enter-from-class="opacity-0 scale-95 -translate-y-1"
      enter-to-class="opacity-100 scale-100 translate-y-0"
      leave-active-class="transition duration-100 ease-in"
      leave-from-class="opacity-100 scale-100 translate-y-0"
      leave-to-class="opacity-0 scale-95 -translate-y-1"
    >
      <ul
        v-if="isOpen"
        class="absolute top-[calc(100%+6px)] left-0 origin-top-right
               rounded-xl border shadow-lg overflow-hidden w-44 z-50
               border-(--theme-05) bg-(--theme-01)"
      >
        <li
          v-for="lang in languages"
          :key="lang.code"
          @click="selectLanguage(lang)"
          class="flex items-center justify-between gap-2 px-3 py-2.5 cursor-pointer transition hover:bg-(--theme-03)"
          :class="lang.code === currentLocale.code
            ? 'text-indigo-600 dark:text-indigo-400'
            : 'text-gray-700 dark:text-gray-300'"
        >
          <div class="flex items-center gap-2">
            <span class="text-base leading-none">{{ lang.flag }}</span>
            <span class="text-sm font-medium" :dir="lang.dir">{{ lang.label }}</span>
          </div>

          <Check v-if="lang.code === currentLocale.code" class="h-4 w-4 text-indigo-600 dark:text-indigo-400"/>
        </li>
      </ul>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { Check, ChevronDown } from 'lucide-vue-next'

interface Language {
  code: string
  label: string
  flag: string
  dir: 'rtl' | 'ltr'
}

const languages: Language[] = [
  { code: 'fa', label: 'فارسی',   flag: '🇮🇷', dir: 'rtl' },
  { code: 'ar', label: 'العربية', flag: '🇸🇦', dir: 'rtl' },
  { code: 'en', label: 'English', flag: '🇬🇧', dir: 'ltr' },
  { code: 'es', label: 'Español', flag: '🇪🇸', dir: 'ltr' },
]

const { locale, setLocale } = useI18n()

const currentLocale = computed<Language>(() => {
  const found = languages.find(l => l.code === locale.value)
  return found || languages[0]!
})

const isOpen = ref(false)

const selectLanguage = (lang: Language) => {
  setLocale(lang.code as any)
  isOpen.value = false
}

const containerRef = ref<HTMLElement | null>(null)

onMounted(() => document.addEventListener('click', handleOutside))
onBeforeUnmount(() => document.removeEventListener('click', handleOutside))

const handleOutside = (e: MouseEvent) => {
  if (containerRef.value && !containerRef.value.contains(e.target as Node)) {
    isOpen.value = false
  }
}
</script>