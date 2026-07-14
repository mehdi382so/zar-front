<script setup lang="ts">
import NavTop from './NavTop.vue'
import NavBottom from './NavBottom.vue'
import NavDrawer from './NavDrawer.vue'
import { useNavItems } from '~/composables/useNavItems'

const navItems = useNavItems()
const isDrawerOpen = ref(false)

watch(isDrawerOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})
</script>

<template>
  <nav class="bg-(--theme-03) w-full sticky top-0 z-40 transition-colors duration-300">
    <NavTop @open-drawer="isDrawerOpen = true" />
    <NavBottom :items="navItems" />
    <NavDrawer :items="navItems" :open="isDrawerOpen" @close="isDrawerOpen = false"/>
  </nav>
</template>
