<template>
  <RouterLink
    :to="to"
    :class="[
      mobile 
        ? [color, 'block px-4 py-3 hover:bg-blue-600']
        : [color || 'text-text', 'hover:text-primary'],
      'transition-colors duration-200 font-medium',
    ]"
    @click="$emit('click')"
  >
    {{ label }}
  </RouterLink>
</template>

<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  to: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
  mobile: {
    type: Boolean,
    default: false,
  },
  color: {
    type: String,
    default: 'text-text',
  },
})

defineEmits(['click'])
</script>
