/**
 * Composable for handling API requests with loading and error states
 * Usage:
 * const { loading, error, execute } = useApiRequest()
 * await execute(() => contactService.send(data))
 */

import { ref } from 'vue'

export const useApiRequest = () => {
  const loading = ref(false)
  const error = ref(null)
  const success = ref(null)

  const execute = async (apiCall) => {
    loading.value = true
    error.value = null
    success.value = null

    try {
      const response = await apiCall()

      if (response.success) {
        success.value = response.message
      } else {
        error.value = response.message || 'An error occurred'
      }

      return response
    } catch (err) {
      error.value = err.message || 'An unexpected error occurred'
      return {
        success: false,
        message: error.value,
      }
    } finally {
      loading.value = false
    }
  }

  const reset = () => {
    loading.value = false
    error.value = null
    success.value = null
  }

  return {
    loading,
    error,
    success,
    execute,
    reset,
  }
}

export default useApiRequest
