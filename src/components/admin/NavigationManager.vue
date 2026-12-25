<template>
  <section class="space-y-6">
    <header class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 class="text-2xl font-black text-[#0A3B5F]">Navigation management</h2>
        <p class="mt-1 text-sm text-slate-600">Organize the public menus and their links.</p>
      </div>
      <input
        v-model="search"
        class="w-full rounded-lg border border-slate-300 px-3 py-2 sm:max-w-xs"
        type="search"
        aria-label="Search navigation"
        placeholder="Search menus and links"
      >
    </header>

    <p v-if="errorMessage" class="rounded-lg bg-rose-50 p-3 text-sm text-rose-800" role="alert">
      {{ errorMessage }}
    </p>
    <p v-if="notice" class="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800" role="status">
      {{ notice }}
    </p>

    <div class="grid gap-6 xl:grid-cols-[minmax(240px,0.7fr)_minmax(0,1.3fr)]">
      <section class="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
        <div class="mb-3 flex items-center justify-between gap-2">
          <h3 class="font-bold">Main menus</h3>
          <button class="rounded-xl bg-[#0A3B5F] px-3 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-[#062B43]" type="button" @click="newMenu">
            Add menu
          </button>
        </div>
        <p v-if="loading && !menus.length" class="py-5 text-center text-sm text-slate-500">Loading menus…</p>
        <ul v-else class="grid gap-3">
          <li
            v-for="(menu, index) in filteredMenus"
            :key="menu.id"
            class="overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            :class="selectedMenuId === menu.id ? 'border-sky-400 ring-2 ring-sky-100' : 'border-slate-200 hover:border-sky-200'"
            draggable="true"
            @dragstart="draggedMenuId = menu.id"
            @dragover.prevent
            @drop="reorderMenu(menu.id)"
          >
            <div class="flex items-center justify-between gap-3 bg-gradient-to-r from-blue-50 via-sky-50 to-white px-4 py-3">
              <span class="inline-flex items-center gap-2 rounded-full bg-white px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#0A3B5F] shadow-sm">
                {{ menu.placement === 'utility' ? 'Header links' : 'Main navigation' }}
              </span>
              <span class="cursor-grab rounded-lg px-2 py-1 text-lg leading-none text-slate-400 hover:bg-white hover:text-slate-700" aria-label="Drag to reorder">⠿</span>
              <span class="sr-only">Position {{ index + 1 }}</span>
            </div>
            <button class="block w-full px-4 py-4 text-left" type="button" @click="selectMenu(menu)">
              <div class="flex items-start justify-between gap-3">
                <div class="min-w-0">
                  <span class="block truncate text-base font-extrabold text-slate-950">{{ menu.label }}</span>
                  <span class="mt-1 block truncate text-xs text-slate-500">/{{ menu.slug }}</span>
                </div>
                <span class="shrink-0 rounded-full px-2.5 py-1 text-xs font-bold" :class="menu.is_enabled ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'">
                  {{ menu.is_enabled ? 'Live' : 'Hidden' }}
                </span>
              </div>
              <div class="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                <span class="font-semibold text-slate-600">{{ menu.items?.length || 0 }} navigation links</span>
                <span class="font-bold text-[#0A3B5F]">Manage links <span aria-hidden="true">→</span></span>
              </div>
            </button>
          </li>
        </ul>

        <form v-if="menuEditing" data-no-enhance="true" class="mt-5 space-y-3 border-t border-slate-200 pt-4" @submit.prevent="saveMenuForm">
          <h4 class="font-bold">{{ menuDraft.id ? 'Edit menu' : 'Create menu' }}</h4>
          <label class="block text-sm font-semibold">
            Menu label
            <input v-model.trim="menuDraft.label" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" maxlength="100" required>
          </label>
          <label class="block text-sm font-semibold">
            Menu identifier
            <input v-model.trim="menuDraft.slug" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" pattern="[a-z0-9]+(-[a-z0-9]+)*" required>
          </label>
          <label class="block text-sm font-semibold">
            Placement
            <select v-model="menuDraft.placement" class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2">
              <option value="primary">Main navigation</option>
              <option value="utility">Header utility links</option>
            </select>
          </label>
          <label class="flex items-center gap-2 text-sm font-semibold">
            <input v-model="menuDraft.is_enabled" type="checkbox">
            Visible in public navigation
          </label>
          <div class="flex flex-wrap gap-2">
            <button class="rounded-xl bg-[#0A3B5F] px-4 py-2 font-semibold text-white" :disabled="loading" type="submit">
              {{ loading ? 'Saving…' : 'Save menu' }}
            </button>
            <button v-if="menuDraft.id" class="rounded-lg border border-rose-300 px-3 py-2 text-sm font-semibold text-rose-700" type="button" @click="removeMenu">
              Delete menu
            </button>
            <button class="rounded-lg border border-slate-300 px-3 py-2 text-sm" type="button" @click="menuEditing = false">
              Cancel
            </button>
          </div>
        </form>
      </section>

      <section class="min-w-0 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
        <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 class="font-bold">{{ activeMenu?.label || 'Select a menu' }} dropdown items</h3>
            <p class="mt-1 text-xs text-slate-500">Drag links to reorder; changes save to the database.</p>
          </div>
          <div class="flex gap-2">
            <button v-if="activeMenu" class="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold" type="button" @click="editMenu(activeMenu)">
              Edit menu
            </button>
            <button v-if="activeMenu" class="rounded-xl bg-[#0A3B5F] px-3 py-2 text-sm font-semibold text-white" type="button" @click="newItem">
              Add dropdown item
            </button>
          </div>
        </div>

        <ul v-if="activeMenu" class="mb-5 grid gap-3 sm:grid-cols-2">
          <li
            v-for="(item, index) in filteredItems"
            :key="item.id"
            class="overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-md"
            :class="[
              item.parent_item_id ? 'sm:ml-5' : '',
              itemDraft.id === item.id ? 'border-sky-400 ring-2 ring-sky-100' : 'border-slate-200',
            ]"
            draggable="true"
            @dragstart="draggedItemId = item.id"
            @dragover.prevent
            @drop="reorderItem(item.id)"
          >
            <div class="flex items-center justify-between gap-3 bg-gradient-to-r from-slate-50 to-blue-50 px-4 py-3">
              <span class="inline-flex items-center gap-2 rounded-full bg-white px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-600 shadow-sm">
                {{ item.link_type === 'internal' ? 'Website page' : 'External link' }}
              </span>
              <span class="cursor-grab rounded-lg px-2 py-1 text-lg leading-none text-slate-400 hover:bg-white hover:text-slate-700" aria-label="Drag to reorder">⠿</span>
              <span class="sr-only">Position {{ index + 1 }}</span>
            </div>
            <button class="block w-full px-4 py-4 text-left" type="button" @click="editItem(item)">
              <div class="flex items-start justify-between gap-3">
                <span class="min-w-0 truncate text-base font-extrabold text-slate-950">{{ item.label }}</span>
                <span class="shrink-0 rounded-full px-2.5 py-1 text-xs font-bold" :class="item.is_enabled ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'">
                  {{ item.is_enabled ? 'Live' : 'Hidden' }}
                </span>
              </div>
              <span class="mt-2 block truncate text-sm text-slate-600">
                {{ item.link_type === 'internal' ? item.page?.route_path : item.external_url }}
              </span>
              <span class="mt-4 block border-t border-slate-100 pt-3 text-xs font-semibold text-slate-500">
                {{ item.parent_item_id ? 'Nested dropdown item' : 'Top-level dropdown item' }}
                <span class="px-1 text-slate-300">·</span>
                {{ item.target === '_blank' ? 'Opens in new tab' : 'Opens in same tab' }}
              </span>
            </button>
          </li>
          <li v-if="!filteredItems.length" class="rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
            No links match this search.
          </li>
        </ul>

        <form v-if="itemEditing" data-no-enhance="true" class="grid gap-4 rounded-lg bg-slate-50 p-4 md:grid-cols-2" @submit.prevent="saveItem">
          <h4 class="font-bold md:col-span-2">{{ itemDraft.id ? 'Edit dropdown item' : 'Create dropdown item' }}</h4>
          <label class="block text-sm font-semibold">
            Label
            <input v-model.trim="itemDraft.label" class="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2" maxlength="100" required>
          </label>
          <label class="block text-sm font-semibold">
            Parent menu
            <select v-model="itemDraft.menu_id" class="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2" required @change="itemDraft.parent_item_id = ''">
              <option v-for="menu in menus" :key="menu.id" :value="menu.id">{{ menu.label }}</option>
            </select>
          </label>
          <label class="block text-sm font-semibold">
            Parent dropdown item
            <select v-model="itemDraft.parent_item_id" class="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2">
              <option value="">Top-level dropdown item</option>
              <option
                v-for="parent in availableParentItems"
                :key="parent.id"
                :value="parent.id"
              >
                {{ parent.label }}
              </option>
            </select>
          </label>
          <label class="block text-sm font-semibold">
            Link type
            <select v-model="itemDraft.link_type" class="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2">
              <option value="internal">Website page</option>
              <option value="external">External HTTPS link</option>
            </select>
          </label>
          <label v-if="itemDraft.link_type === 'internal'" class="block text-sm font-semibold">
            Website page
            <select v-model="itemDraft.page_id" class="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2" required>
              <option disabled value="">Select a page</option>
              <option v-for="page in pages" :key="page.id" :value="page.id">
                {{ page.title }} — {{ page.route_path }} ({{ page.status }})
              </option>
            </select>
          </label>
          <label v-else class="block text-sm font-semibold">
            HTTPS URL
            <input v-model.trim="itemDraft.external_url" class="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2" type="url" pattern="https://.*" required>
          </label>
          <label class="block text-sm font-semibold">
            Open link
            <select v-model="itemDraft.target" class="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2">
              <option value="_self">Same tab</option>
              <option value="_blank">New tab</option>
            </select>
          </label>
          <label class="flex items-center gap-2 self-end pb-2 text-sm font-semibold">
            <input v-model="itemDraft.is_enabled" type="checkbox">
            Visible in public navigation
          </label>
          <label class="flex items-center gap-2 self-end pb-2 text-sm font-semibold">
            <input v-model="itemDraft.is_highlighted" type="checkbox">
            Highlight as a primary action
          </label>
          <div class="flex flex-wrap gap-2 md:col-span-2">
            <button class="rounded-xl bg-[#0A3B5F] px-4 py-2 font-semibold text-white" :disabled="loading" type="submit">
              {{ loading ? 'Saving…' : 'Save link' }}
            </button>
            <button v-if="itemDraft.id" class="rounded-lg border border-rose-300 px-3 py-2 text-sm font-semibold text-rose-700" type="button" @click="removeItem">
              Delete link
            </button>
            <button class="rounded-lg border border-slate-300 px-3 py-2 text-sm" type="button" @click="itemEditing = false">
              Cancel
            </button>
          </div>
        </form>

        <div v-if="activeMenu" class="mt-6 rounded-lg border border-dashed border-sky-300 bg-sky-50 p-4">
          <h4 class="font-bold text-sky-950">Navigation preview</h4>
          <p class="mt-2 text-xs font-bold uppercase tracking-wider text-sky-800">{{ previewMenuLabel }}</p>
          <ul class="mt-2 space-y-1">
            <li v-for="item in previewItems" :key="item.id || item.label" class="text-sm text-slate-700">
              {{ item.parent_item_id ? '↳ ' : '' }}{{ item.label }}
              <span class="text-xs text-slate-500">— {{ itemTarget(item) }}</span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import {
  deleteMenu,
  deleteNavigationItem,
  listMenus,
  listNavigationItems,
  listPages,
  saveMenu,
  saveNavigationItem,
} from '@/services/websiteCms'

const menus = ref([])
const pages = ref([])
const items = ref([])
const selectedMenuId = ref('')
const menuDraft = ref({})
const itemDraft = ref({})
const menuEditing = ref(false)
const itemEditing = ref(false)
const loading = ref(false)
const search = ref('')
const errorMessage = ref('')
const notice = ref('')
const draggedMenuId = ref('')
const draggedItemId = ref('')
const activeMenu = computed(() => menus.value.find((menu) => menu.id === selectedMenuId.value))
const activeMenuItems = computed(() => items.value.filter((item) => item.menu_id === selectedMenuId.value))
const availableParentItems = computed(() => items.value.filter((item) =>
  item.menu_id === itemDraft.value.menu_id &&
  !item.parent_item_id &&
  item.id !== itemDraft.value.id
))
const previewMenuLabel = computed(() =>
  menuEditing.value && menuDraft.value.id === activeMenu.value?.id
    ? menuDraft.value.label
    : activeMenu.value?.label
)
const previewItems = computed(() => {
  const rows = activeMenuItems.value.filter((item) => item.id !== itemDraft.value.id)
  if (itemEditing.value && itemDraft.value.menu_id === selectedMenuId.value) {
    rows.push({
      ...itemDraft.value,
      page: pages.value.find((page) => page.id === itemDraft.value.page_id),
    })
  }
  return rows.filter((item) => item.is_enabled)
})
const filteredMenus = computed(() => menus.value.filter((menu) => {
  const query = search.value.toLowerCase()
  return !query || menu.label.toLowerCase().includes(query) || activeMenuItems.value.some((item) => item.label.toLowerCase().includes(query))
}))
const filteredItems = computed(() => activeMenuItems.value.filter((item) => {
  const query = search.value.toLowerCase()
  const target = item.link_type === 'internal' ? item.page?.route_path : item.external_url
  return !query || item.label.toLowerCase().includes(query) || String(target || '').toLowerCase().includes(query)
}))

function showError(error) {
  errorMessage.value = error instanceof Error ? error.message : String(error)
}

function clearMessages() {
  errorMessage.value = ''
  notice.value = ''
}

function itemTarget(item) {
  return item.link_type === 'internal'
    ? pages.value.find((page) => page.id === item.page_id)?.route_path || item.page?.route_path
    : item.external_url
}

async function load() {
  loading.value = true
  clearMessages()
  try {
    const [menuRows, pageRows] = await Promise.all([listMenus(), listPages()])
    menus.value = await Promise.all(menuRows.map(async (menu) => ({
      ...menu,
      items: await listNavigationItems(menu.id),
    })))
    pages.value = pageRows
    if (!selectedMenuId.value && menus.value.length) selectedMenuId.value = menus.value[0].id
    if (selectedMenuId.value && menus.value.some((menu) => menu.id === selectedMenuId.value)) {
      items.value = await listNavigationItems(selectedMenuId.value)
    } else {
      selectedMenuId.value = ''
      items.value = []
    }
  } catch (error) {
    showError(error)
  } finally {
    loading.value = false
  }
}

async function selectMenu(menu) {
  selectedMenuId.value = menu.id
  menuDraft.value = { ...menu }
  menuEditing.value = false
  itemEditing.value = false
  loading.value = true
  clearMessages()
  try {
    items.value = await listNavigationItems(menu.id)
  } catch (error) {
    showError(error)
  } finally {
    loading.value = false
  }
}

function newMenu() {
  menuDraft.value = {
    label: '',
    slug: '',
    placement: 'primary',
    is_enabled: true,
    sort_order: menus.value.length,
  }
  menuEditing.value = true
  clearMessages()
}

function editMenu(menu) {
  menuDraft.value = { ...menu }
  menuEditing.value = true
  clearMessages()
}

async function saveMenuForm() {
  loading.value = true
  clearMessages()
  try {
    await saveMenu({ ...menuDraft.value, sort_order: menuDraft.value.sort_order ?? menus.value.length })
    const previousId = menuDraft.value.id
    await load()
    if (previousId) selectedMenuId.value = previousId
    notice.value = 'Menu saved.'
    menuEditing.value = false
  } catch (error) {
    showError(error)
  } finally {
    loading.value = false
  }
}

async function removeMenu() {
  if (!window.confirm(`Delete "${menuDraft.value.label}" and its dropdown items?`)) return
  loading.value = true
  clearMessages()
  try {
    await deleteMenu(menuDraft.value.id)
    selectedMenuId.value = ''
    menuEditing.value = false
    await load()
    notice.value = 'Menu deleted.'
  } catch (error) {
    showError(error)
  } finally {
    loading.value = false
  }
}

function newItem() {
  itemDraft.value = {
    menu_id: selectedMenuId.value,
    parent_item_id: '',
    link_type: 'internal',
    page_id: '',
    external_url: '',
    target: '_self',
    is_enabled: true,
    is_highlighted: false,
    sort_order: activeMenuItems.value.length,
  }
  itemEditing.value = true
  clearMessages()
}

function editItem(item) {
  itemDraft.value = {
    id: item.id,
    menu_id: item.menu_id,
    parent_item_id: item.parent_item_id,
    label: item.label,
    link_type: item.link_type,
    page_id: item.page_id || '',
    external_url: item.external_url || '',
    target: item.target,
    is_enabled: item.is_enabled,
    is_highlighted: item.is_highlighted,
    sort_order: item.sort_order,
  }
  itemEditing.value = true
  clearMessages()
}

async function saveItem() {
  loading.value = true
  clearMessages()
  try {
    const row = {
      ...itemDraft.value,
      page_id: itemDraft.value.link_type === 'internal' ? itemDraft.value.page_id : null,
      external_url: itemDraft.value.link_type === 'external' ? itemDraft.value.external_url.trim() : null,
      parent_item_id: itemDraft.value.parent_item_id || null,
    }
    delete row.page
    await saveNavigationItem(row)
    selectedMenuId.value = itemDraft.value.menu_id
    await load()
    notice.value = 'Navigation link saved.'
    itemEditing.value = false
  } catch (error) {
    showError(error)
  } finally {
    loading.value = false
  }
}

async function removeItem() {
  if (!window.confirm(`Delete "${itemDraft.value.label}" from this menu?`)) return
  loading.value = true
  clearMessages()
  try {
    await deleteNavigationItem(itemDraft.value.id)
    itemEditing.value = false
    await load()
    notice.value = 'Navigation link deleted.'
  } catch (error) {
    showError(error)
  } finally {
    loading.value = false
  }
}

async function persistMenuOrder() {
  loading.value = true
  clearMessages()
  try {
    await Promise.all(menus.value.map((menu, index) => saveMenu({ ...menu, sort_order: index })))
    notice.value = 'Menu order saved.'
  } catch (error) {
    showError(error)
    await load()
  } finally {
    loading.value = false
    draggedMenuId.value = ''
  }
}

async function reorderMenu(targetId) {
  if (!draggedMenuId.value || draggedMenuId.value === targetId) return
  const from = menus.value.findIndex((menu) => menu.id === draggedMenuId.value)
  const to = menus.value.findIndex((menu) => menu.id === targetId)
  const [moved] = menus.value.splice(from, 1)
  menus.value.splice(to, 0, moved)
  await persistMenuOrder()
}

async function persistItemOrder() {
  loading.value = true
  clearMessages()
  try {
    await Promise.all(activeMenuItems.value.map((item, index) => {
      const row = { ...item }
      delete row.page
      return saveNavigationItem({ ...row, sort_order: index })
    }))
    notice.value = 'Dropdown order saved.'
    await selectMenu(activeMenu.value)
  } catch (error) {
    showError(error)
    await load()
  } finally {
    loading.value = false
    draggedItemId.value = ''
  }
}

async function reorderItem(targetId) {
  if (!draggedItemId.value || draggedItemId.value === targetId) return
  const from = items.value.findIndex((item) => item.id === draggedItemId.value)
  const to = items.value.findIndex((item) => item.id === targetId)
  const [moved] = items.value.splice(from, 1)
  items.value.splice(to, 0, moved)
  await persistItemOrder()
}

onMounted(load)
</script>
