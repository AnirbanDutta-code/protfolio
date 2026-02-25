# ✨ Premium Portfolio

A luxury personal portfolio website built with **Vite + React**, inspired by Apple-level design principles: simplicity, elegance, whitespace, and refined motion.

![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?logo=vite&logoColor=white)
![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-FF0055?logo=framer&logoColor=white)

---

## 🎨 Design Philosophy

- **Ultra-clean layout** with generous whitespace
- **Precision typography** hierarchy with Inter font
- **Smooth, subtle animations** powered by Framer Motion
- **Glassmorphism** + soft shadows throughout
- **Calm, premium color palette** — monochrome base with a refined blue accent
- **Dark/Light mode** with system preference detection and persistence
- Every element feels **intentional**

---

## 📄 Sections

| Section | Description |
|---------|-------------|
| **Hero** | Fullscreen intro with animated typography, gradient background, stats row |
| **About** | Two-column layout with bio, skills displayed as elegant cards |
| **Projects** | Large image-first cards with hover reveal effects and detail modal |
| **Experience** | Vertical minimalist timeline with scroll-triggered animations |
| **Contact** | Elegant minimal form with clean focus states and social links |
| **Footer** | Ultra-minimal layout with thin typography and back-to-top |

---

## ⚡ Bonus Features

- 📊 **Scroll progress indicator** — gradient bar at the top of the viewport
- 🖱️ **Custom cursor** — mix-blend-mode dot + ring (desktop only)
- 🌫️ **Background blur effects** — animated gradient mesh orbs
- 🔍 **SEO meta tags** — Open Graph, Twitter Cards, theme-color
- 🎬 **Animated gradient background** — subtle mesh animation in hero
- 📱 **Fully responsive** — mobile-first design with smooth hamburger menu
- ♿ **Accessible** — semantic HTML, focus-visible states, reduced motion support
- 🎞️ **Film grain overlay** — subtle noise texture for premium feel
- 🔝 **Back to top button** — appears on scroll with smooth animation

---

## 🗂 Project Structure

```
protfolio/
├── index.html                 # Root HTML with SEO meta tags
├── package.json               # Dependencies and scripts
├── vite.config.js             # Vite configuration
├── tailwind.config.js         # Tailwind design tokens and theme
├── postcss.config.js          # PostCSS with Tailwind + Autoprefixer
├── public/
│   └── favicon.svg            # Premium SVG favicon
└── src/
    ├── main.jsx               # React entry point
    ├── App.jsx                # Root component — composes all sections
    ├── index.css              # Global styles, Tailwind directives, utilities
    ├── components/
    │   ├── Navbar.jsx         # Sticky translucent navbar with mobile menu
    │   ├── Hero.jsx           # Fullscreen hero with animated heading
    │   ├── About.jsx          # Bio + skills cards section
    │   ├── Projects.jsx       # Project showcase with modal
    │   ├── ProjectModal.jsx   # Reusable project detail modal
    │   ├── Experience.jsx     # Timeline section
    │   ├── Contact.jsx        # Contact form + social links
    │   ├── Footer.jsx         # Ultra-minimal footer
    │   ├── ScrollProgress.jsx # Top scroll progress bar
    │   ├── CustomCursor.jsx   # Custom cursor (desktop only)
    │   ├── ThemeToggle.jsx    # Animated dark/light mode toggle
    │   ├── AnimatedBackground.jsx  # Gradient mesh orbs
    │   └── SectionWrapper.jsx      # Reusable section with scroll animations
    ├── hooks/
    │   ├── useTheme.js        # Dark/light mode with localStorage
    │   ├── useScrollPosition.js  # Scroll position, direction, progress
    │   └── useMediaQuery.js   # Responsive breakpoint hooks
    ├── data/
    │   └── portfolio.js       # All portfolio content (projects, experience, skills)
    └── utils/
        └── animations.js      # Framer Motion variants and presets
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ (LTS recommended)
- **npm** 9+ or **pnpm** / **yarn**

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd protfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

The dev server will start at [http://localhost:3000](http://localhost:3000) and open automatically.

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production (outputs to `dist/`) |
| `npm run preview` | Preview the production build locally |

---

## 🎛 Customization

### 1. Personal Information

Edit **`src/data/portfolio.js`** to replace all placeholder content:

```js
export const personalInfo = {
  name: "Your Name",
  title: "Your Title",
  tagline: "Your tagline here.",
  description: "Your bio...",
  email: "you@example.com",
  location: "Your Location",
  availability: "Open to opportunities",
  resumeUrl: "https://link-to-your-resume.pdf",
};
```

Update the following arrays in the same file:
- `socialLinks` — your GitHub, LinkedIn, Twitter, Dribbble URLs
- `skills` — your skill categories and items
- `projects` — your project portfolio (images, descriptions, links)
- `experience` — your work history and achievements
- `stats` — the key metrics displayed in the hero section

### 2. Accent Color

The accent color is defined in **`tailwind.config.js`** under `theme.extend.colors.primary`. Change the palette to match your brand:

```js
primary: {
  50: '#f0f4fe',
  // ... customize the full scale
  500: '#4f7df3',  // ← main accent color
  // ...
  950: '#1b2152',
},
```

Also update the CSS custom properties in **`src/index.css`**:

```css
:root {
  --color-accent: 79 125 243;  /* RGB values of your accent */
}
```

### 3. Project Images

Replace the Unsplash placeholder URLs in `portfolio.js` with your own project screenshots. For best results:
- Use **16:10** or **16:9** aspect ratio images
- Compress images (use WebP for best performance)
- Recommended size: **1200×800px** or larger

### 4. Typography

The default font is **Inter**, loaded from Google Fonts. To change it:

1. Update the `<link>` tag in `index.html`
2. Update `fontFamily` in `tailwind.config.js`
3. Update the `body` font-family in `src/index.css`

### 5. SEO & Meta Tags

Update the following in **`index.html`**:
- `<title>` tag
- `<meta name="description">`
- Open Graph (`og:`) tags
- Twitter Card tags
- `<meta name="author">`

---

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Push your code** to a GitHub/GitLab/Bitbucket repository

2. **Import to Vercel**:
   - Go to [vercel.com/new](https://vercel.com/new)
   - Select your repository
   - Vercel auto-detects Vite — no configuration needed

3. **Settings** (auto-detected, but verify):
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

4. Click **Deploy** — your site will be live in ~30 seconds

#### Using Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Deploy from your project directory
vercel

# Deploy to production
vercel --prod
```

### Deploy to Netlify

```bash
# Build the project
npm run build

# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

Or drag-and-drop the `dist/` folder at [app.netlify.com/drop](https://app.netlify.com/drop).

### Deploy to GitHub Pages

1. Install the plugin:
   ```bash
   npm i -D vite-plugin-gh-pages
   ```

2. Set the `base` in `vite.config.js`:
   ```js
   export default defineConfig({
     base: '/your-repo-name/',
     // ...
   });
   ```

3. Add a deploy script to `package.json`:
   ```json
   "scripts": {
     "deploy": "npm run build && npx gh-pages -d dist"
   }
   ```

4. Run:
   ```bash
   npm run deploy
   ```

---

## 🧩 Tech Stack

| Technology | Purpose |
|-----------|---------|
| [Vite](https://vitejs.dev/) | Lightning-fast build tool and dev server |
| [React 18](https://react.dev/) | UI library with functional components and hooks |
| [Tailwind CSS 3](https://tailwindcss.com/) | Utility-first CSS framework |
| [Framer Motion](https://www.framer.com/motion/) | Production-ready animation library |
| [Inter Font](https://rsms.me/inter/) | Premium variable font by Rasmus Andersson |

---

## 📏 Quality Standards

- ✅ **Production-ready** — minified, code-split, tree-shaken
- ✅ **Accessible** — semantic HTML, ARIA labels, keyboard navigation, focus-visible
- ✅ **Responsive** — mobile-first design tested across breakpoints
- ✅ **Performant** — lazy-loaded images, `requestAnimationFrame` scrolling, code splitting
- ✅ **Reduced motion** — respects `prefers-reduced-motion` system setting
- ✅ **Print-friendly** — hides decorative elements for print
- ✅ **SEO-optimized** — meta tags, semantic headings, Open Graph
- ✅ **Consistent spacing** — 4px grid system via Tailwind
- ✅ **Dark mode** — persisted to localStorage, syncs with OS preference

---

## 📝 Adding a Contact Form Backend

The contact form currently simulates submission. To connect a real backend:

### Option A: Formspree (No backend needed)

```jsx
// In Contact.jsx, update the form action:
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

### Option B: EmailJS

```bash
npm install @emailjs/browser
```

Then update the `handleSubmit` function in `Contact.jsx` to use EmailJS.

### Option C: Custom API

Update `handleSubmit` in `Contact.jsx`:

```js
const handleSubmit = async (e) => {
  e.preventDefault();
  setStatus('sending');

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formState),
    });

    if (res.ok) {
      setStatus('success');
      setFormState({ name: '', email: '', message: '' });
    } else {
      setStatus('error');
    }
  } catch {
    setStatus('error');
  }
};
```

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  <sub>Designed & built with care. Every pixel matters.</sub>
</p>