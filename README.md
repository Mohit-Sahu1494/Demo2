# Aarya Beauty Lounge

Responsive single-page website for **Aarya Beauty Lounge**, built with React 18, TypeScript (strict mode), Vite, and Tailwind CSS v3.

## Tech Stack

- **Framework:** React 18 + Vite
- **Language:** TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v3 with custom theme tokens in `tailwind.config.ts`
- **Fonts:** Cormorant Garamond (display), Great Vibes (script), Jost (body) via Google Fonts
- **Icons:** Hand-written inline SVG components in `src/components/icons/` (no external icon or UI library)

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. Preview the production build locally:
   ```bash
   npm run preview
   ```

## Project Structure

```text
public/
  images/            # Photography assets for Hero, About, Looks, and Stories
src/
  components/
    icons/           # Hand-written SVG icon components
    About.tsx
    BookingBand.tsx
    Button.tsx
    Footer.tsx
    Hero.tsx
    ImageSlot.tsx
    Looks.tsx
    Navbar.tsx
    SectionHeading.tsx
    ServicesStrip.tsx
    Stories.tsx
  data/
    looks.ts         # Signature looks cards & image paths
    services.ts      # 5 core beauty service columns
    site.ts          # Business info, navigation, hero, about, booking & footer copy
    testimonials.ts  # Client stories & polaroid config
  types.ts           # Shared TypeScript interfaces
  App.tsx
  main.tsx
  index.css
```

## Customizing Content & Images

- **Copy & Contact Info:** Update `src/data/site.ts` (brand name, phone number, WhatsApp number, email, address, and section copy).
- **Services, Looks & Stories:** Edit `src/data/services.ts`, `src/data/looks.ts`, and `src/data/testimonials.ts`.
- **Photos:** Replace files in `public/images/` or pass custom `src` paths through the data files or component props (`Hero`, `About`, `Stories`).
