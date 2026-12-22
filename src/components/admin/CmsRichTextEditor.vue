<template>
  <div class="overflow-hidden rounded-lg border border-slate-300">
    <div class="flex flex-wrap gap-1 border-b border-slate-200 bg-slate-50 p-2" role="toolbar" aria-label="Text formatting">
      <button
        v-for="format in formats"
        :key="format.command"
        class="rounded px-2 py-1 text-sm font-bold text-slate-700 hover:bg-slate-200"
        type="button"
        :aria-label="format.label"
        @mousedown.prevent="applyFormat(format.command)"
      >
        {{ format.label }}
      </button>
      <button
        class="rounded px-2 py-1 text-sm font-semibold text-slate-700 hover:bg-slate-200"
        type="button"
        @mousedown.prevent="addLink"
      >
        Link
      </button>
    </div>
    <div
      ref="editor"
      class="min-h-36 p-3 text-sm leading-6 outline-none"
      contenteditable="true"
      role="textbox"
      aria-multiline="true"
      aria-label="Page rich text content"
      @input="emitValue"
      @blur="emitValue"
    />
  </div>
</template>

<script setup>
import { nextTick, onMounted, ref, watch } from 'vue'
import { safeContentUrl, sanitizeRichText } from '@/lib/richText'

const props = defineProps({
  modelValue: { type: String, default: '' },
})
const emit = defineEmits(['update:modelValue'])
const editor = ref(null)
const formats = [
  { command: 'bold', label: 'Bold' },
  { command: 'italic', label: 'Italic' },
  { command: 'underline', label: 'Underline' },
  { command: 'insertUnorderedList', label: 'Bullets' },
  { command: 'insertOrderedList', label: 'Numbered list' },
]

function setEditorContent(value) {
  if (editor.value && editor.value.innerHTML !== value) {
    editor.value.innerHTML = sanitizeRichText(value)
  }
}

function emitValue() {
  if (editor.value) emit('update:modelValue', sanitizeRichText(editor.value.innerHTML))
}

function applyFormat(command) {
  editor.value?.focus()
  document.execCommand(command, false)
  emitValue()
}

function addLink() {
  const enteredUrl = window.prompt('Enter an HTTPS or internal page URL')
  const safeUrl = safeContentUrl(enteredUrl)
  if (!safeUrl) return
  editor.value?.focus()
  document.execCommand('createLink', false, safeUrl)
  emitValue()
}

onMounted(() => setEditorContent(props.modelValue))
watch(() => props.modelValue, async (value) => {
  await nextTick()
  setEditorContent(value)
})
</script>
