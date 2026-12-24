<template>
  <section class="space-y-6">
    <header>
      <h2 class="text-2xl font-black text-[#1558B0]">
        Banner management
      </h2>
      <p class="mt-1 max-w-3xl text-sm leading-6 text-slate-600">
        Each banner is labeled with its exact page and section. Choose a placement, upload an image or paste a secure image URL, then save.
      </p>
    </header>

    <p
      v-if="errorMessage"
      class="rounded-lg bg-rose-50 p-3 text-sm text-rose-800"
      role="alert"
    >
      {{ errorMessage }}
    </p>
    <p
      v-if="notice"
      class="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800"
      role="status"
    >
      {{ notice }}
    </p>

    <div class="grid gap-6 xl:grid-cols-[minmax(280px,0.8fr)_minmax(0,1.2fr)]">
      <section class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <label class="text-sm font-semibold text-slate-700">
            Show placements
            <select
              v-model="groupFilter"
              class="ml-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="all">
                All pages
              </option>
              <option value="Home page">
                Home page
              </option>
              <option value="Other pages">
                Other pages
              </option>
            </select>
          </label>
          <span class="text-xs text-slate-500">
            {{ filteredBanners.length }} placements
          </span>
        </div>

        <ul class="max-h-[70vh] space-y-2 overflow-y-auto pr-1">
          <li
            v-for="banner in filteredBanners"
            :key="banner.key"
          >
            <button
              class="flex w-full items-center gap-3 rounded-xl border bg-white p-3 text-left shadow-sm transition hover:border-blue-300 hover:shadow"
              :class="selectedBannerKey === banner.key ? 'border-blue-400 ring-2 ring-blue-100' : 'border-slate-200'"
              type="button"
              :aria-current="selectedBannerKey === banner.key ? 'true' : undefined"
              @click="selectBanner(banner)"
            >
              <img
                class="h-16 w-24 shrink-0 rounded-lg bg-slate-100 object-cover"
                :src="banner.imageUrl"
                :alt="banner.altText || banner.label"
                loading="lazy"
              >
              <span class="min-w-0 flex-1">
                <span class="block text-xs font-bold uppercase tracking-wide text-blue-700">
                  {{ banner.group }}
                </span>
                <span class="mt-0.5 block text-sm font-bold text-slate-900">
                  {{ banner.label }}
                </span>
                <span class="mt-1 block text-xs text-slate-500">
                  {{ banner.isCustomized ? 'Custom image' : 'Using current site image' }}
                </span>
              </span>
            </button>
          </li>
        </ul>
      </section>

      <section
        v-if="selectedBanner"
        class="h-fit space-y-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6"
      >
        <div>
          <p class="text-xs font-extrabold uppercase tracking-wide text-blue-700">
            {{ selectedBanner.group }}
          </p>
          <h3 class="mt-1 text-xl font-black text-slate-950">
            {{ selectedBanner.label }}
          </h3>
          <p class="mt-1 text-sm text-slate-600">
            {{ selectedBanner.location }}
          </p>
          <p class="mt-2 text-xs leading-5 text-slate-500">
            {{ selectedBanner.description }}
          </p>
        </div>

        <img
          class="max-h-72 min-h-40 w-full rounded-xl bg-slate-100 object-cover"
          :src="draftImageUrl || selectedBanner.defaultImage"
          :alt="draftAltText || selectedBanner.defaultAltText"
        >

        <div>
          <h4 class="mb-2 text-sm font-bold text-slate-900">
            Upload replacement
          </h4>
          <ImageUpload
            :key="selectedBanner.key"
            folder="dkollah-foundation/banners"
            @upload-complete="handleUpload"
            @error="showError"
          />
        </div>

        <label class="block text-sm font-semibold text-slate-700">
          Or paste an HTTPS image URL
          <input
            v-model.trim="draftImageUrl"
            class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
            type="url"
            pattern="https://.*"
            placeholder="https://..."
          >
        </label>

        <label class="block text-sm font-semibold text-slate-700">
          Accessibility text (alt text)
          <input
            v-model.trim="draftAltText"
            class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
            maxlength="250"
            placeholder="Describe this banner image"
          >
        </label>

        <div class="flex flex-wrap gap-2">
          <button
            class="rounded-xl bg-[#1558B0] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#10498f] disabled:cursor-not-allowed disabled:opacity-50"
            type="button"
            :disabled="saving || !isSecureImageUrl(draftImageUrl)"
            @click="saveBanner"
          >
            {{ saving ? 'Saving…' : 'Save banner image' }}
          </button>
          <button
            v-if="selectedBanner.isCustomized"
            class="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
            type="button"
            :disabled="saving"
            @click="restoreDefault"
          >
            Restore current site image
          </button>
        </div>
      </section>
    </div>

    <p class="rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm leading-6 text-blue-900">
      To change a hero image on a CMS-created page, open <strong>Pages Management</strong> and select that page; its hero image is labeled there.
    </p>
  </section>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import ImageUpload from '@/components/ui/ImageUpload.vue'
import { saveMedia } from '@/services/websiteCms'
import {
  deleteSiteBanner,
  loadSiteBannerOverrides,
  saveSiteBanner,
  siteBannerDefinitions,
  siteBannerOverrides,
} from '@/services/siteBanners'

const groupFilter = ref('all')
const selectedBannerKey = ref(siteBannerDefinitions[0]?.key || '')
const draftImageUrl = ref('')
const draftAltText = ref('')
const pendingUpload = ref(null)
const saving = ref(false)
const errorMessage = ref('')
const notice = ref('')

const banners = computed(() => siteBannerDefinitions.map((banner) => {
  const override = siteBannerOverrides.value[banner.key]
  return {
    ...banner,
    imageUrl: override?.imageUrl || banner.defaultImage,
    altText: override?.altText || banner.defaultAltText,
    isCustomized: Boolean(override),
  }
}))
const filteredBanners = computed(() => banners.value.filter((banner) =>
  groupFilter.value === 'all' || banner.group === groupFilter.value
))
const selectedBanner = computed(() =>
  banners.value.find((banner) => banner.key === selectedBannerKey.value) || null
)

function isSecureImageUrl(value) {
  return typeof value === 'string' && /^https:\/\/\S+$/i.test(value.trim())
}

function selectBanner(banner) {
  selectedBannerKey.value = banner.key
  draftImageUrl.value = banner.imageUrl
  draftAltText.value = banner.altText
  pendingUpload.value = null
  errorMessage.value = ''
  notice.value = ''
}

function showError(error) {
  errorMessage.value = error instanceof Error ? error.message : String(error)
}

function handleUpload(result) {
  draftImageUrl.value = result.url
  pendingUpload.value = result
  errorMessage.value = ''
  notice.value = 'Upload complete. Save the banner to publish this image.'
}

async function saveBanner() {
  if (!selectedBanner.value || !isSecureImageUrl(draftImageUrl.value)) {
    errorMessage.value = 'Provide a secure HTTPS image URL before saving.'
    return
  }

  saving.value = true
  errorMessage.value = ''
  notice.value = ''
  try {
    if (pendingUpload.value && pendingUpload.value.url === draftImageUrl.value.trim()) {
      const upload = pendingUpload.value
      const format = String(upload.format || '').toLowerCase()
      await saveMedia({
        cloudinary_public_id: upload.publicId,
        secure_url: upload.url,
        resource_type: 'image',
        mime_type: upload.mimeType || (format === 'jpg' ? 'image/jpeg' : `image/${format}`),
        file_size_bytes: upload.size,
        width: upload.width,
        height: upload.height,
        alt_text: draftAltText.value,
      })
    }

    await saveSiteBanner(selectedBanner.value.key, draftImageUrl.value.trim(), draftAltText.value)
    pendingUpload.value = null
    notice.value = `${selectedBanner.value.label} was updated.`
  } catch (error) {
    showError(error)
  } finally {
    saving.value = false
  }
}

async function restoreDefault() {
  if (!selectedBanner.value?.isCustomized) return
  if (!window.confirm(`Restore the current site image for "${selectedBanner.value.label}"?`)) return

  saving.value = true
  errorMessage.value = ''
  notice.value = ''
  try {
    await deleteSiteBanner(selectedBanner.value.key)
    selectBanner(selectedBanner.value)
    notice.value = `${selectedBanner.value.label} is using its current site image again.`
  } catch (error) {
    showError(error)
  } finally {
    saving.value = false
  }
}

onMounted(async () => {
  try {
    await loadSiteBannerOverrides({ force: true })
    if (selectedBanner.value) selectBanner(selectedBanner.value)
  } catch (error) {
    showError(error)
  }
})
</script>
