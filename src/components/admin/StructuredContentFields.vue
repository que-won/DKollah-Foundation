<template>
  <div class="space-y-5">
    <p v-if="!fields.length" class="rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
      Add a title and save this entry. You can add more content fields later.
    </p>

    <div v-for="field in fields" :key="field.key" class="space-y-2">
      <label v-if="field.kind === 'text' || field.kind === 'longtext' || field.kind === 'number' || field.kind === 'boolean'" class="block text-sm font-semibold">
        {{ field.label }}
        <textarea
          v-if="field.kind === 'longtext'"
          class="mt-1 min-h-24 w-full rounded-lg border border-slate-300 px-3 py-2 font-normal"
          :value="modelValue[field.key] || ''"
          @input="setField(field.key, $event.target.value)"
        />
        <input
          v-else-if="field.kind === 'number'"
          class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-normal"
          type="number"
          :value="modelValue[field.key] ?? ''"
          @input="setField(field.key, $event.target.value === '' ? null : Number($event.target.value))"
        >
        <input
          v-else-if="field.kind === 'boolean'"
          class="ml-2 h-4 w-4 rounded border-slate-300"
          type="checkbox"
          :checked="Boolean(modelValue[field.key])"
          @change="setField(field.key, $event.target.checked)"
        >
        <input
          v-else
          class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-normal"
          :type="field.isUrl ? 'url' : 'text'"
          :value="modelValue[field.key] || ''"
          @input="setField(field.key, $event.target.value)"
        >
      </label>

      <section v-else-if="field.kind === 'list'" class="space-y-2">
        <h4 class="text-sm font-semibold">{{ field.label }}</h4>
        <div v-for="(item, index) in listValue(field.key)" :key="`${field.key}-${index}`" class="flex items-start gap-2">
          <textarea
            class="min-h-16 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            :value="item"
            :aria-label="`${field.label} item ${index + 1}`"
            @input="setListItem(field.key, index, $event.target.value)"
          />
          <button class="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-rose-700" type="button" @click="removeListItem(field.key, index)">
            Remove
          </button>
        </div>
        <button class="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold" type="button" @click="addListItem(field.key)">
          Add {{ field.label.toLowerCase() }}
        </button>
      </section>

      <section v-else-if="field.kind === 'objects'" class="space-y-3">
        <div class="flex items-center justify-between gap-2">
          <h4 class="text-sm font-semibold">{{ field.label }}</h4>
          <button class="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold" type="button" @click="addObjectItem(field)">
            Add item
          </button>
        </div>
        <article v-for="(item, index) in listValue(field.key)" :key="`${field.key}-${index}`" class="space-y-3 rounded-lg border border-slate-200 p-3">
          <div class="flex items-center justify-between">
            <h5 class="text-sm font-bold">{{ field.label }} {{ index + 1 }}</h5>
            <button class="text-sm font-semibold text-rose-700" type="button" @click="removeListItem(field.key, index)">
              Remove
            </button>
          </div>
          <label v-for="subfield in objectFields(field)" :key="subfield" class="block text-sm font-medium">
            {{ formatLabel(subfield) }}
            <textarea
              v-if="isLongText(subfield, item?.[subfield])"
              class="mt-1 min-h-20 w-full rounded-lg border border-slate-300 px-3 py-2 font-normal"
              :value="item?.[subfield] || ''"
              @input="setObjectField(field.key, index, subfield, $event.target.value)"
            />
            <input
              v-else
              class="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-normal"
              :type="isUrlField(subfield) ? 'url' : typeof item?.[subfield] === 'number' ? 'number' : 'text'"
              :value="item?.[subfield] ?? ''"
              @input="setObjectField(field.key, index, subfield, $event.target.value, typeof item?.[subfield] === 'number')"
            >
          </label>
        </article>
      </section>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: {
    type: Object,
    required: true,
  },
  shape: {
    type: Object,
    default: () => ({}),
  },
})
const emit = defineEmits(['update:modelValue'])

const excludedFields = new Set(['id', 'slug', 'title', 'status'])

const fields = computed(() => {
  const keys = new Set([...Object.keys(props.shape), ...Object.keys(props.modelValue)])
  return [...keys]
    .filter((key) => !excludedFields.has(key))
    .map((key) => {
      const current = props.modelValue[key]
      const template = props.shape[key]
      const sample = Array.isArray(template) ? template[0] : Array.isArray(current) ? current[0] : undefined
      let kind = 'text'
      if (Array.isArray(template) || Array.isArray(current)) {
        kind = sample && typeof sample === 'object' ? 'objects' : 'list'
      } else if (typeof current === 'number' || typeof template === 'number') {
        kind = 'number'
      } else if (typeof current === 'boolean' || typeof template === 'boolean') {
        kind = 'boolean'
      } else if (isLongText(key, current ?? template)) {
        kind = 'longtext'
      }
      return {
        key,
        label: formatLabel(key),
        kind,
        isUrl: isUrlField(key),
      }
    })
})

function formatLabel(value) {
  return String(value)
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
}

function isUrlField(key) {
  return /image|url|icon/i.test(key)
}

function isLongText(key, value) {
  return /description|overview|impact|excerpt|summary|highlight|story|content/i.test(key) ||
    (typeof value === 'string' && value.length > 120)
}

function listValue(key) {
  return Array.isArray(props.modelValue[key]) ? props.modelValue[key] : []
}

function setField(key, value) {
  emit('update:modelValue', { ...props.modelValue, [key]: value })
}

function updateList(key, items) {
  setField(key, items)
}

function setListItem(key, index, value) {
  const items = [...listValue(key)]
  items[index] = value
  updateList(key, items)
}

function addListItem(key) {
  updateList(key, [...listValue(key), ''])
}

function removeListItem(key, index) {
  updateList(key, listValue(key).filter((_, itemIndex) => itemIndex !== index))
}

function objectFields(field) {
  const sample = Array.isArray(props.shape[field.key]) ? props.shape[field.key][0] : null
  const current = listValue(field.key).find((item) => item && typeof item === 'object')
  return [...new Set([...Object.keys(sample || {}), ...Object.keys(current || {})])]
}

function emptyObjectItem(field) {
  const sample = Array.isArray(props.shape[field.key]) ? props.shape[field.key][0] : null
  if (!sample || typeof sample !== 'object') return { title: '', description: '' }
  return Object.fromEntries(Object.entries(sample).map(([key, value]) => [
    key,
    typeof value === 'number' ? 0 : typeof value === 'boolean' ? false : '',
  ]))
}

function addObjectItem(field) {
  updateList(field.key, [...listValue(field.key), emptyObjectItem(field)])
}

function setObjectField(key, index, field, value, numeric = false) {
  const items = [...listValue(key)]
  items[index] = { ...items[index], [field]: numeric && value !== '' ? Number(value) : value }
  updateList(key, items)
}
</script>
