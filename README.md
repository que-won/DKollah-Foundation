# DKollah Foundation for Hope & Development - Website

A modern, responsive, and production-ready website for DKollah Foundation, built with Vue 3, Vite, and TailwindCSS.

## Features

✨ **Modern Stack**
- Vue 3 with Composition API and `<script setup>`
- Vite for fast development and optimized builds
- TailwindCSS for utility-first styling
- Vue Router for seamless navigation
- Pinia for state management (when needed)

🎨 **Design & UX**
- Responsive mobile-first design
- Smooth animations and transitions
- Accessible (WCAG AA) components
- Professional NGO branding
- Consistent color scheme and typography

📱 **Performance**
- Code splitting with lazy-loaded routes
- Lazy image loading
- Optimized asset delivery
- Tree shaking enabled
- Sitemap and robots.txt for SEO

🔒 **Functionality**
- Contact form with validation
- Newsletter subscription
- Donation page with multiple payment methods (placeholder)
- News and blog section
- Impact statistics
- Testimonials and success stories
- Social media integration

## Project Structure

```
src/
├── assets/              # Static assets (images, fonts)
├── components/
│   ├── layout/         # Layout components (Navbar, Footer)
│   ├── navigation/     # Navigation components (NavLink)
│   ├── sections/       # Section components (Hero, Statistics, CTA)
│   ├── cards/          # Card components (ProgramCard, NewsCard, StatCard)
│   ├── ui/             # UI components (Button, Modal, Breadcrumb, etc.)
│   ├── forms/          # Form components (ContactForm, NewsletterForm)
│   └── shared/         # Shared/utility components
├── views/              # Page components
│   ├── Home.vue
│   ├── About.vue
│   ├── Programs.vue
│   ├── Impact.vue
│   ├── News.vue
│   ├── Donate.vue
│   ├── GetInvolved.vue
│   ├── Contact.vue
│   └── NotFound.vue
├── router/             # Vue Router configuration
├── composables/        # Reusable composition functions
├── services/           # API services and utilities
├── data/              # Static data and constants
├── styles/            # Global styles and CSS
├── stores/            # Pinia stores (if needed)
├── utils/             # Utility functions
├── App.vue            # Root component
└── main.js            # Entry point
```

## Tech Stack

- **Framework**: Vue 3 (Composition API)
- **Build Tool**: Vite
- **Styling**: TailwindCSS
- **Routing**: Vue Router
- **State Management**: Pinia (optional)
- **HTTP Client**: Axios
- **Icons**: Heroicons, Lucide Icons
- **Animations**: Motion One, CSS Transitions
- **Code Quality**: ESLint, Prettier
- **Deployment**: Netlify/Vercel ready

## Getting Started

### Prerequisites

- Node.js 16.x or higher
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/dkollah/foundation-website.git
cd dkollah-foundation
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will open automatically at `http://localhost:5173`

## Development

### Available Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint and fix issues
npm run lint
```

### Code Style

This project uses ESLint and Prettier for code quality and formatting:

```bash
npm run lint
```

Configuration files:
- `.eslintrc.json` - ESLint rules
- `.prettierrc` - Prettier formatting rules
- `tailwind.config.js` - TailwindCSS configuration

## Color Palette

```css
Primary:    #D72638 (Red)
Secondary:  #0F4C81 (Blue)
Accent:     #F9A826 (Orange/Gold)
Background: #FFFFFF (White)
Gray:       #F5F5F5 (Light Gray)
Text:       #333333 (Dark Gray)
```

## Typography

- **Headings**: Poppins (Bold, 600-800 weight)
- **Body**: Inter (Regular, 400-500 weight)

Fonts are loaded from Google Fonts in `index.html`

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Landing page with mission, programs, impact |
| About | `/about` | Organization story, values, team |
| Programs | `/programs` | Detailed program descriptions |
| Impact | `/impact` | Statistics, success stories, timeline |
| News | `/news` | Blog posts and announcements |
| Donate | `/donate` | Donation options and payment methods |
| Get Involved | `/get-involved` | Ways to volunteer, partner, advocate |
| Contact | `/contact` | Contact form, location, hours |
| 404 | `/*` | Page not found |

## Components

### Layout Components
- `Navbar` - Sticky navigation with responsive menu
- `Footer` - Footer with links, newsletter, social media

### Section Components
- `Hero` - Full-width hero banner with CTA
- `Statistics` - Impact metrics display
- `CTASection` - Call-to-action section

### Card Components
- `ProgramCard` - Program showcase card
- `NewsCard` - News/blog post card
- `StatCard` - Statistics display card

### UI Components
- `Button` - Customizable button component
- `Modal` - Modal dialog component
- `Breadcrumb` - Navigation breadcrumb
- `LoadingSpinner` - Loading indicator

### Form Components
- `ContactForm` - Contact form with validation
- `NewsletterForm` - Email subscription form

## Forms & Validation

### Contact Form
- Fields: Name, Email, Phone, Subject, Message
- Client-side validation
- Server-ready for backend integration

### Newsletter Form
- Email field with validation
- Ready for Mailchimp/SendGrid integration

## Payment Integration

The Donate page includes placeholder components for:
- Stripe
- PayPal
- Flutterwave
- Orange Money
- MTN Mobile Money
- Bank Transfer
- Cryptocurrency

Ready for actual payment gateway integration.

## Animations

### Built-in Animations
- Fade In
- Slide Up/Down
- Scale In
- Scroll Reveal
- Hover Effects
- Button Ripple

### Animation Classes
- `.animate-fade-in`
- `.animate-slide-up`
- `.animate-slide-down`
- `.animate-scale-in`

### Page Transitions
- Smooth fade transitions between routes

## SEO

### Meta Tags
- Title and description
- Open Graph tags
- Twitter Card tags
- Structured data (JSON-LD)

### SEO Files
- `robots.txt` - Search engine instructions
- `sitemap.xml` - URL sitemap
- Semantic HTML structure
- Proper heading hierarchy

### Meta Tag Management
Dynamic meta tags updated per page in router configuration

## Accessibility

### WCAG AA Compliance
- ✓ Keyboard navigation
- ✓ ARIA labels
- ✓ Focus states
- ✓ Color contrast
- ✓ Screen reader friendly
- ✓ Semantic HTML

### Accessibility Features
- Semantic HTML5 elements
- ARIA attributes where needed
- Focus styles on interactive elements
- Color contrast ratios > 4.5:1
- Lazy loading with fallbacks
- Alternative text for images

## Performance Optimization

### Code Splitting
- Route-based code splitting
- Component lazy loading
- Vendor bundle separation

### Image Optimization
- Lazy loading for images
- Responsive image attributes
- External CDN ready

### Build Optimization
- Tree shaking enabled
- Production builds minified
- Source maps disabled in production
- Manual chunk configuration

## Environment Variables

Create `.env.local` for local development:

```env
VITE_API_BASE_URL=https://api.dkollah.org/v1
VITE_SITE_URL=https://dkollah.org
```

## Deployment

### Netlify

1. Push code to GitHub
2. Connect repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Deploy

### Vercel

1. Push code to GitHub
2. Import project in Vercel
3. Framework: Vue.js
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy

### Self-Hosted

```bash
npm run build
# Upload dist folder to your server
```

## API Integration

Ready for backend integration:

### API Service (`src/services/api.js`)
- Pre-configured Axios instance
- Request/response interceptors
- Auth token handling
- Error handling

### Placeholder APIs
- `POST /contact` - Contact form submission
- `POST /donations` - Donation processing
- `POST /newsletter/subscribe` - Newsletter signup
- `GET /programs` - Programs list
- `GET /news` - News articles
- `GET /impact/stats` - Impact statistics

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Customization Guide

### Changing Colors

Edit `tailwind.config.js`:
```js
colors: {
  primary: '#YourColor',
  secondary: '#YourColor',
  // ...
}
```

### Adding New Pages

1. Create component in `src/views/`
2. Add route in `src/router/index.js`
3. Link in navigation

### Adding New Components

1. Create component in appropriate folder
2. Import and use in parent components
3. Follow naming conventions (PascalCase)

### Content Updates

- Update content directly in Vue components
- Use `src/data/content.js` for static data
- Connect to CMS for dynamic content

## License

This project is part of DKollah Foundation for Hope & Development.

## Support & Contact

For support, email: support@dkollah.org

## Contributing

Contributions are welcome! Please follow these guidelines:

1. Create a feature branch
2. Make your changes
3. Submit a pull request
4. Follow code style guidelines

## Changelog

### Version 1.0.0
- Initial project setup
- All pages implemented
- Components created
- Styling with TailwindCSS
- Responsive design
- SEO optimization
- Accessibility compliance

---

Built with ❤️ for DKollah Foundation for Hope & Development
