<script setup lang="ts">
interface Props {
  label?: string
  buttonText?: string
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  label: '',
  buttonText: '',
  disabled: false
})

const emit = defineEmits<{
  (e: 'button-click'): void
}>()

</script>

<template>
  <div class="mx-auto flex items-center gap-4 my-6 max-w-7xl px-4">
    <!-- Left Label -->
    <div v-if="label" class="whitespace-nowrap bg-(--theme-03) px-4 py-2 text-sm rounded-lg font-medium text-(--theme-07)">{{ label }}</div>

    <!-- Line -->
    <div class="h-px flex-1 bg-gray-200 dark:bg-gray-700" />

    <!-- Right Button -->
    <button v-if="buttonText" type="button" :disabled="disabled" @click="emit('button-click')"
            class="whitespace-nowrap bg-(--button-01) px-4 text-sm rounded-lg text-(--just-white) shrink-0 bg-primary-600 
                   py-2 font-medium transition cursor-pointer hover:bg-(--hover-button-01) disabled:cursor-not-allowed disabled:opacity-50
            "
    >{{ buttonText }}</button>
  </div>
</template>