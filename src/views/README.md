# 📄 Page Views

This folder contains Vue page components for each route in the DKollah Foundation website.

## Pages

| File | Route | Purpose |
|------|-------|---------|
| **Home.vue** | `/` | Homepage with hero, stats, programs, news, newsletter |
| **About.vue** | `/about` | Organization info, mission, values, team |
| **Programs.vue** | `/programs` | List of programs with cards and details |
| **Impact.vue** | `/impact` | Impact metrics, stories, timeline, testimonials |
| **News.vue** | `/news` | Blog/news articles with search and comments |
| **Donate.vue** | `/donate` | Donation page with amounts and Flutterwave integration |
| **GetInvolved.vue** | `/get-involved` | Volunteer signup and partnership info |
| **Contact.vue** | `/contact` | Contact form and office information |
| **NotFound.vue** | `*` | 404 error page |

## Page Structure

Each page typically includes:
1. Page header/hero
2. Main content sections
3. Forms (contact, newsletter)
4. CTA sections
5. Footer

## Example Page

```vue
<script setup>
import { ref } from 'vue'
import Hero from '@/components/sections/Hero.vue'
import ContactForm from '@/components/forms/ContactForm.vue'

const title = 'Contact Us'
</script>

<template>
  <main>
    <Hero :title="title" />
    <section class="py-12">
      <ContactForm />
    </section>
  </main>
</template>
```

## Integration with Backend

Pages use these services to call backend APIs:

```javascript
import { contactService, newsletterService } from '@/services/api'
```

All form submissions go to backend endpoints:
- `POST /contact` - Contact form
- `POST /newsletter` - Newsletter signup
- `POST /comments` - Blog comments
- `POST /verify-payment` - Payment verification

## SEO

Each page should have:
- `<title>` tag
- Meta description
- Open Graph tags
- Structured data where appropriate

Use `vue-head` or similar for managing meta tags.

## Responsive Design

All pages must be responsive:
- **Mobile**: 320px+
- **Tablet**: 768px+
- **Desktop**: 1024px+

Test with browser dev tools!

---

**Type**: Frontend Only  
**Framework**: Vue 3  
**Styling**: TailwindCSS  
**Routing**: Vue Router (automatic)
