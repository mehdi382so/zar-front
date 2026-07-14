<script setup lang="ts">
import { ChevronDown } from 'lucide-vue-next'
import type { NavItem } from '~/types/nav'


defineProps<{ items: NavItem[] }>()
const { localeProperties } = useI18n() 
</script>

<template>
  <div class="border-b max-xl:hidden bg-(--theme-03) border-(--theme-04)">
    <div class="mx-auto max-w-7xl px-4">
      <ul class="flex h-12 items-center justify-center gap-8">

        <li
          v-for="(item, index) in items"
          :key="item.to"
          class="relative group"
        >
          <NuxtLink
            :to="item.to"
            class="py-2 flex items-center gap-1 text-sm font-medium transition
                 text-(--theme-07) hover:text-(--theme-09)"
          >
            {{ $t(item.title) }}
            <ChevronDown
              v-if="item.children"
              class="h-4 w-4 transition-transform duration-200 group-hover:rotate-180"
            />
          </NuxtLink>

          <div
            v-if="item.children"
            class="absolute top-full hidden w-max min-w-44 rounded-xl border
                   shadow-lg group-hover:block
                   border-(--theme-04) bg-(--theme-01)"
            :class="
              localeProperties.dir === 'rtl'
                ? (index < 6 ? 'right-0' : 'left-0')
                : (index < 6 ? 'left-0' : 'right-0')
            "
          >
            <ul class="py-2">
              <li v-for="child in item.children" :key="child.to">
                <NuxtLink
                  :to="child.to"
                  class="transition duration-200 block whitespace-nowrap px-4 py-2 text-sm 
                         text-(--theme-07) hover:bg-(--theme-03)"
                >
                  {{ $t(child.title) }}
                </NuxtLink>
              </li>
            </ul>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>
