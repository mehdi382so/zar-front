<script setup lang="ts">
import { ChevronDown } from 'lucide-vue-next'
import type { NavItem } from '~/types/nav'

defineProps<{ item: NavItem }>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const isOpen = ref(false)
</script>

<template>
  <li>
    <div class="flex items-center justify-between rounded-s hover:bg-(--theme-04) px-4">
      <NuxtLink
        :to="item.to"
        class="block py-2 text-(--theme-07) hover:text-(--theme-09)"
        @click="emit('close')"
      >
        {{ $t(item.title) }}
      </NuxtLink>

      <button
        v-if="item.children"
        type="button"
        class="cursor-pointer p-1"
        @click="isOpen = !isOpen"
      >
        <ChevronDown
          class="h-4 w-4 text-(--theme-07) transition-transform duration-300"
          :class="isOpen ? 'rotate-180' : ''"
        />
      </button>
    </div>

    <Transition
      enter-active-class="transition-all duration-300 ease-out overflow-hidden"
      enter-from-class="max-h-0 opacity-0"
      enter-to-class="max-h-96 opacity-100"
      leave-active-class="transition-all duration-300 ease-in overflow-hidden"
      leave-from-class="max-h-96 opacity-100"
      leave-to-class="max-h-0 opacity-0"
    >
      <div
        v-if="item.children && isOpen"
        class="ms-5 me-3 mt-1 ps-2 border-s border-(--theme-05)"
      >
        <NuxtLink
          v-for="child in item.children"
          :key="child.to"
          :to="child.to"
          class="block rounded-s p-2 text-sm text-(--theme-07)
                 hover:bg-(--theme-04) hover:text-(--theme-09)"
          @click="emit('close')"
        >
          {{ $t(child.title) }}
        </NuxtLink>
      </div>
    </Transition>
  </li>
</template>
