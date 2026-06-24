# 🛠 Frontend Composables

This folder contains Vue 3 composables for reusable logic.

## `useAnimation.js` - Animation & Transitions

Handles scroll-based animations and visual effects.

### Features
- Fade-in animations on scroll
- Slide-up animations
- Stagger effects for lists
- Intersection Observer integration
- Smooth page transitions

### Usage

```javascript
import { useAnimation } from '@/composables/useAnimation'

// Auto-animate elements on scroll
const { animatedElements } = useAnimation()
```

---

## `useApiRequest.js` - API Request Handler

Manages loading, error, and success states for API calls.

### Features
- Loading state management
- Error handling
- Success messages
- Request execution
- State reset

### Usage

```vue
<script setup>
import { useApiRequest } from '@/composables/useApiRequest'
import { contactService } from '@/services/api'

const { loading, error, success, execute, reset } = useApiRequest()

const submit = async () => {
  await execute(() => contactService.send(formData))
  
  if (success.value) {
    // Success! Do something
  }
}
</script>

<template>
  <button :disabled="loading">
    {{ loading ? 'Loading...' : 'Submit' }}
  </button>
  <div v-if="error" class="text-red-600">{{ error }}</div>
  <div v-if="success" class="text-green-600">{{ success }}</div>
</template>
```

### Return Values

```javascript
const {
  loading,    // Boolean - true while request is loading
  error,      // String - error message if failed
  success,    // String - success message if succeeded
  execute,    // Function - execute API call with loading/error handling
  reset,      // Function - reset all states
} = useApiRequest()
```

---

## Creating Custom Composables

Template:

```javascript
import { ref, computed } from 'vue'

export const useMyComposable = (initialValue) => {
  const data = ref(initialValue)
  
  const method = () => {
    // Do something
  }
  
  return {
    data,
    method,
  }
}
```

---

**Type**: Frontend Only  
**Framework**: Vue 3 Composition API  
**Use Cases**: State management, animations, API calls
