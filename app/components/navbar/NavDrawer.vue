<script setup lang="ts">
import { computed } from 'vue'
import { Search } from 'lucide-vue-next'
import NavDrawerItem from './NavDrawerItem.vue'
import type { NavItem } from '~/types/nav'

defineProps<{ items: NavItem[]; open: boolean }>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const { localeProperties } = useI18n()

const isRtl = computed(() => localeProperties.value.dir === 'rtl')
</script>

<template>
  <div
    class="fixed inset-0 z-50 transition-opacity duration-300"
    :class="open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'"
  >
    <div
      class="absolute inset-0 bg-(--overlay) transition-opacity duration-300"
      :class="open ? 'opacity-100' : 'opacity-0'"
      @click="emit('close')"
    />

    <div
      class="absolute top-0 bottom-0 shadow-2xl will-change-transform
             flex flex-col transition-transform duration-300 ease-out
             bg-(--theme-03)"
      :style="{ width: 'min(320px, calc(100vw - 24px))' }"
      :class="[
        isRtl ? 'right-0' : 'left-0',
        open
          ? 'translate-x-0'
          : (isRtl ? 'translate-x-full' : '-translate-x-full')
      ]"
    >
      <div class="flex items-center justify-between p-4">
        <span class="font-semibold text-(--theme-10)">
          {{ $t('name') }}
        </span>

        <button
          class="cursor-pointer text-(--theme-07) hover:text-(--theme-10)"
          @click="emit('close')"
        >
          ✕
        </button>
      </div>

      <div class="border-t p-4 border-(--theme-05) md:hidden">
        <div class="flex items-center gap-3">
          <div class="relative flex-1">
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
      </div>

      <ul class="flex-1 overflow-y-auto px-4 pb-6 md:mt-4">
        <NavDrawerItem
          v-for="item in items"
          :key="item.to"
          :item="item"
          @close="emit('close')"
        />
      </ul>
    </div>
  </div>
</template>