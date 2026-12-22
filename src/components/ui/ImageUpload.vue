<template>
  <div class="space-y-4">
    <!-- File Input -->
    <div class="relative">
      <input
        ref="fileInput"
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
        class="hidden"
        @change="handleFileSelect"
      />
      <button
        @click="$refs.fileInput.click()"
        :disabled="isUploading"
        class="w-full px-4 py-3 border-2 border-dashed border-primary rounded-lg hover:bg-primary hover:bg-opacity-5 transition-colors disabled:opacity-50"
      >
        <span v-if="!isUploading" class="text-primary font-medium">
          📁 Click to upload or drag & drop
        </span>
        <span v-else class="text-text">Uploading...</span>
      </button>
    </div>

    <!-- Drag & Drop Area -->
    <div
      @dragover.prevent="isDragging = true"
      @dragleave.prevent="isDragging = false"
      @drop.prevent="handleDrop"
      :class="[
        'p-6 border-2 border-dashed rounded-lg text-center transition-colors',
        isDragging ? 'border-primary bg-primary bg-opacity-5' : 'border-gray-300',
      ]"
    >
      <p class="text-sm text-gray-500">JPG, PNG, WebP, GIF or AVIF up to 10MB</p>
    </div>

    <!-- Error Messages -->
    <div v-if="error" class="p-3 bg-red-50 border border-red-200 rounded text-red-700 text-sm">
      {{ error }}
    </div>

    <!-- Progress -->
    <div v-if="isUploading" class="flex items-center gap-2">
      <div class="flex-1 h-2 bg-gray-200 rounded overflow-hidden">
        <div class="h-full bg-primary transition-all" :style="{ width: uploadProgress + '%' }"></div>
      </div>
      <span class="text-sm text-gray-600">{{ uploadProgress }}%</span>
    </div>

    <!-- Success Message -->
    <div v-if="uploadedImage" class="space-y-3">
      <div class="relative w-full h-48 bg-gray-100 rounded-lg overflow-hidden">
        <img :src="uploadedImage.url" :alt="uploadedImage.name" class="w-full h-full object-cover" />
      </div>
      <div class="text-sm">
        <p class="font-medium text-green-700">✓ Image uploaded successfully!</p>
        <p class="text-gray-600 mt-1">
          <strong>Size:</strong> {{ formatFileSize(uploadedImage.size) }} |
          <strong>Dimensions:</strong> {{ uploadedImage.width }}×{{ uploadedImage.height }}
        </p>
      </div>
      <button
        @click="clearUpload"
        class="w-full px-3 py-2 text-sm border border-gray-300 rounded hover:bg-gray-50 transition-colors"
      >
        Clear & Upload Another
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { uploadImage, validateImage } from '@/services/cloudinary'

const props = defineProps({
  folder: {
    type: String,
    default: 'dkollah-foundation',
  },
})

const emit = defineEmits(['upload-complete', 'error'])

const fileInput = ref(null)
const isDragging = ref(false)
const isUploading = ref(false)
const uploadProgress = ref(0)
const error = ref('')
const uploadedImage = ref(null)

const handleFileSelect = async (event) => {
  const file = event.target.files?.[0]
  if (file) {
    await processFile(file)
  }
}

const handleDrop = async (event) => {
  isDragging.value = false
  const file = event.dataTransfer.files?.[0]
  if (file) {
    await processFile(file)
  }
}

const processFile = async (file) => {
  error.value = ''
  uploadedImage.value = null

  // Validate file
  const validation = validateImage(file)
  if (!validation.valid) {
    error.value = validation.errors[0]
    emit('error', validation.errors[0])
    return
  }

  isUploading.value = true
  uploadProgress.value = 0
  let progressInterval

  try {
    progressInterval = setInterval(() => {
      if (uploadProgress.value < 90) {
        uploadProgress.value = Math.min(90, uploadProgress.value + 8)
      }
    }, 200)

    // Upload image
    const result = await uploadImage(file, props.folder)

    clearInterval(progressInterval)
    uploadProgress.value = 100

    uploadedImage.value = {
      url: result.url,
      publicId: result.publicId,
      name: file.name,
      size: result.size,
      width: result.width,
      height: result.height,
    }

    emit('upload-complete', result)

    // Reset file input
    if (fileInput.value) {
      fileInput.value.value = ''
    }
  } catch (err) {
    clearInterval(progressInterval)
    error.value = err.message
    emit('error', err.message)
  } finally {
    isUploading.value = false
  }
}

const clearUpload = () => {
  uploadedImage.value = null
  uploadProgress.value = 0
  error.value = ''
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

const formatFileSize = (bytes) => {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB'
  return (bytes / (1024 * 1024)).toFixed(2) + ' MB'
}
</script>

<style scoped>
input[type='file']::file-selector-button {
  cursor: pointer;
}
</style>
