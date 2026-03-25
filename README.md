# Aurelia Grand Hotel - Luxury 3D Portfolio

A production-ready, fully responsive luxury hotel portfolio built with a high-end visual system, immersive 3D scenes, storytelling motion, and modular section architecture.

## Tech Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS + ShadCN UI
- React Three Fiber + Drei
- Framer Motion + GSAP ScrollTrigger
- Lenis smooth scrolling
- React Hook Form + Zod validation
- Mapbox via react-map-gl
- Embla Carousel

## Core Experience Delivered

- Fullscreen cinematic 3D hero with dynamic lighting, reflective floor, floating geometry, and scroll-reactive camera movement
- Storytelling About section with GSAP reveals + parallax timeline
- Rooms and Suites with category filtering, interactive 3D room previews, price cards, image gallery, and video walkthrough
- Amenities grid with icon interactions and mini 3D scenes
- Experience/Gallery with masonry layout, animated lightbox, cinematic video block, and social-style feed
- Booking frontend flow with date-range picker, room selection, dynamic price calculation, and mock API submit behavior
- Booking frontend flow with date-range picker, room selection, dynamic price calculation, and App Router API mock integration
- Testimonials with glassmorphism cards and auto-sliding carousel
- Location section with interactive Mapbox map fallback + nearby attractions and travel cards
- Contact form with schema validation and polished animated UI
- Elegant multi-column footer with newsletter subscription

## Bonus Features Included

- Dark/Light mode toggle
- AI concierge floating chatbot (mock hotel assistant)
- Virtual tour mode with first-person pointer-lock preview
- Booking API mock integration behavior
- App Router endpoints for booking and concierge (`/api/booking`, `/api/concierge`)
- Optional GLTF + DRACO model loading for hero and room scenes (env-driven)

## Project Structure

```text
src/
	app/
		api/
			booking/
				route.ts
			concierge/
				route.ts
		globals.css
		layout.tsx
		page.tsx
	components/
		3d/
			amenity-mini-canvas.tsx
			gltf-scene.tsx
			hero-canvas.tsx
			room-preview-canvas.tsx
			virtual-tour-canvas.tsx
		layout/
			footer.tsx
			navbar.tsx
			page-shell.tsx
		providers/
			app-providers.tsx
			smooth-scroll-provider.tsx
			theme-provider.tsx
		sections/
			about-section.tsx
			ai-concierge.tsx
			amenities-section.tsx
			booking-section.tsx
			contact-section.tsx
			gallery-section.tsx
			hero-section.tsx
			location-map.tsx
			location-section.tsx
			rooms-section.tsx
			testimonials-section.tsx
			virtual-tour-section.tsx
		shared/
			custom-cursor.tsx
			glass-panel.tsx
			section-heading.tsx
			theme-toggle.tsx
		ui/
			...shadcn components
	hooks/
		use-gsap-parallax.ts
		use-gsap-reveal.ts
	lib/
		booking.ts
		data.ts
		utils.ts
	types/
		index.ts
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create environment file:

```bash
cp .env.example .env.local
```

3. Add your Mapbox token to `.env.local`:

```bash
NEXT_PUBLIC_MAPBOX_TOKEN=pk_xxxxxxxxxxxxxxxxx
NEXT_PUBLIC_HOTEL_MODEL_URL=/models/hotel.glb
NEXT_PUBLIC_ROOM_MODEL_URL=/models/room.glb
```

4. Start development server:

```bash
npm run dev
```

## Production Build

```bash
npm run lint
npm run build
npm run start
```

## Vercel Deployment

1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Add environment variable in Vercel Project Settings:
   - `NEXT_PUBLIC_MAPBOX_TOKEN`
4. Deploy. Vercel auto-detects Next.js and configures build output.

## Performance Notes

- 3D canvases are lazy loaded with dynamic imports.
- Scroll and animation effects are isolated to client sections.
- Image assets are optimized through `next/image`.
- Component architecture is modular to keep bundle boundaries clean.
- Designed for strong Lighthouse performance with balanced animation budgets.

## 3D Asset Pipeline (GLTF + DRACO)

- Hero and room canvases now support optional GLTF model URLs via env vars.
- If model URLs are not provided, the app automatically falls back to procedural 3D geometry.
- DRACO decoding is enabled in the reusable GLTF loader component.
- Recommended production flow:
  1.  Export optimized `.glb` from Blender.
  2.  Compress with Draco-enabled pipeline (for example using `gltf-transform`).
  3.  Place models in `public/models` and set env vars.

## SEO Notes

- Metadata configured in `layout.tsx`
- Semantic section structure and hierarchy
- Optimized headings and descriptive content

## Customization Tips

- Update content in `src/lib/data.ts`.
- Replace procedural 3D meshes with compressed GLTF + DRACO assets for production art direction.
- Connect booking and chatbot components to real backend APIs.
