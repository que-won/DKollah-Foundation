# 🎨 Frontend Components

This folder contains reusable Vue 3 components for the DKollah Foundation website.

## Structure

### `cards/` - Card Components
Display cards for showing content blocks:
- **NewsCard.vue** - News article preview cards
- **ProgramCard.vue** - Program showcase cards
- **StatCard.vue** - Statistics display cards

### `forms/` - Form Components
Handle user input and submissions:
- **ContactForm.vue** - Contact form → POST `/api/contact`
- **NewsletterForm.vue** - Newsletter signup → POST `/api/newsletter`

### `layout/` - Layout Components
Page structure and navigation:
- **Navbar.vue** - Top navigation bar with mobile menu
- **Footer.vue** - Website footer with links and info

### `navigation/` - Navigation Components
Navigation helpers:
- **NavLink.vue** - Reusable navigation link

### `sections/` - Page Sections
Large page sections and layouts:
- **Hero.vue** - Large hero banner with CTA
- **Statistics.vue** - Statistics section
- **CTASection.vue** - Call-to-action sections

### `ui/` - UI Components
Basic UI building blocks:
- **Button.vue** - Reusable button
- **Modal.vue** - Modal dialog
- **Breadcrumb.vue** - Breadcrumb navigation
- **LoadingSpinner.vue** - Loading indicator

## Usage

```vue
<script setup>
import NewsCard from '@/components/cards/NewsCard.vue'
</script>

<template>
  <NewsCard title="Article" excerpt="..." date="..." image="..." />
</template>
```

## Component Patterns

All components follow Vue 3 Composition API with `<script setup>`:

```vue
<script setup>
defineProps({
  title: String,
  description: String,
})

defineEmits(['action'])
</script>

<template>
  <div class="component">
    {{ title }}
  </div>
</template>

<style scoped>
.component { }
</style>
```

## Styling

- Use **TailwindCSS** classes
- Follow color palette: primary (#D72638), secondary (#0F4C81), accent (#F9A826)
- Add `<style scoped>` only for unique styling

## Accessibility

- Include semantic HTML
- Add ARIA labels when needed
- Ensure keyboard navigation
- Test color contrast

---

**Type**: Frontend Only  
**Framework**: Vue 3 + Composition API  
**Styling**: TailwindCSS
