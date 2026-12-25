<template>
  <section class="space-y-6">
    <header class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 class="text-2xl font-black text-[#0A3B5F]">Media library</h2>
        <p class="mt-1 text-sm text-slate-600">Upload and reuse approved images in managed page sections.</p>
      </div>
      <input v-model="search" class="w-full rounded-lg border border-slate-300 px-3 py-2 sm:max-w-xs" type="search" placeholder="Search media" aria-label="Search media">
    </header>

    <p v-if="errorMessage" class="rounded-lg bg-rose-50 p-3 text-sm text-rose-800" role="alert">{{ errorMessage }}</p>
    <p v-if="notice" class="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800" role="status">{{ notice }}</p>

    <div class="grid gap-6 lg:grid-cols-[minmax(280px,0.7fr)_minmax(0,1.3fr)]">
      <section class="h-fit rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <h3 class="mb-3 font-bold">Upload an image</h3>
        <label class="mb-4 block text-sm font-semibold">
          Accessibility text (alt text)
          <input v-model.trim="altText" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" maxlength="250" placeholder="Describe the image">
        </label>
        <ImageUpload
          folder="dkollah-foundation/cms"
          @upload-complete="saveUpload"
          @error="showError"
        />
        <p class="mt-4 text-xs leading-5 text-slate-500">
          Images use the configured Cloudinary upload preset and are checked for allowed image types and a 10 MB limit.
          Videos and downloadable files can be linked securely from page sections.
        </p>
      </section>

      <section>
        <div class="mb-3 flex items-center justify-between gap-3">
          <h3 class="font-bold">Uploaded images</h3>
          <span class="text-sm text-slate-500">{{ filteredMedia.length }} assets</span>
        </div>
        <p v-if="loading && !media.length" class="py-8 text-center text-sm text-slate-500">Loading media…</p>
        <div v-else-if="!filteredMedia.length" class="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-600">
          No media matches this search.
        </div>
        <ul v-else class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <li v-for="asset in filteredMedia" :key="asset.id" class="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <img class="h-48 w-full object-cover" :src="asset.secure_url" :alt="asset.alt_text" loading="lazy">
            <div class="space-y-2 p-3">
              <p class="truncate text-sm font-semibold" :title="asset.cloudinary_public_id">{{ asset.alt_text || asset.cloudinary_public_id }}</p>
              <p class="text-xs text-slate-500">
                {{ formatBytes(asset.file_size_bytes) }} · {{ asset.width }} × {{ asset.height }}
              </p>
              <div class="flex gap-2">
                <button class="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold" type="button" @click="copyUrl(asset.secure_url)">
                  Copy URL
                </button>
                <button class="rounded-lg border border-rose-300 px-3 py-2 text-xs font-semibold text-rose-700" type="button" @click="removeAsset(asset)">
                  Delete
                </button>
              </div>
            </div>
          </li>
        </ul>
      </section>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import ImageUpload from '@/components/ui/ImageUpload.vue'
import { deleteImage } from '@/services/cloudinary'
import { saveMedia, listMedia, deleteMedia } from '@/services/websiteCms'

const media = ref([])
const altText = ref('')
const search = ref('')
const loading = ref(false)
const errorMessage = ref('')
const notice = ref('')
const filteredMedia = computed(() => {
  const query = search.value.toLowerCase()
  return media.value.filter((asset) =>
    !query || `${asset.alt_text} ${asset.cloudinary_public_id}`.toLowerCase().includes(query)
  )
})

function showError(error) {
  errorMessage.value = error instanceof Error ? error.message : String(error)
}

function formatBytes(bytes) {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

async function loadMedia() {
  loading.value = true
  try {
    media.value = await listMedia()
  } catch (error) {
    showError(error)
  } finally {
    loading.value = false
  }
}

async function saveUpload(result) {
  loading.value = true
  errorMessage.value = ''
  notice.value = ''
  try {
    const format = String(result.format || '').toLowerCase()
    const mimeType = result.mimeType || (format === 'jpg' ? 'image/jpeg' : `image/${format}`)
    await saveMedia({
      cloudinary_public_id: result.publicId,
      secure_url: result.url,
      resource_type: 'image',
      mime_type: mimeType,
      file_size_bytes: result.size,
      width: result.width,
      height: result.height,
      alt_text: altText.value,
    })
    media.value = await listMedia()
    altText.value = ''
    notice.value = 'Image added to the media library.'
  } catch (error) {
    showError(error)
  } finally {
    loading.value = false
  }
}

async function copyUrl(url) {
  try {
    await navigator.clipboard.writeText(url)
    notice.value = 'Image URL copied.'
    errorMessage.value = ''
  } catch (error) {
    showError(new Error(`Unable to copy the URL: ${error.message}`))
  }
}

async function removeAsset(asset) {
  if (!window.confirm(`Delete "${asset.alt_text || asset.cloudinary_public_id}" from the media library? Images attached to pages must be detached first.`)) return
  loading.value = true
  errorMessage.value = ''
  notice.value = ''
  try {
    await deleteMedia(asset.id)
    media.value = await listMedia()
    try {
      await deleteImage(asset.cloudinary_public_id)
    } catch (error) {
      throw new Error(`The media record was removed, but its Cloudinary file could not be deleted: ${error.message}`)
    }
    notice.value = 'Media record deleted.'
  } catch (error) {
    showError(error)
  } finally {
    loading.value = false
  }
}

onMounted(loadMedia)
</script>
