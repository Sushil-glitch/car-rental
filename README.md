# MetroDrive Car Rental Service — Frontend

A production-quality, frontend-only React + Vite website for a car rental & travel agency. All content is served from static seed data — there is no backend and no admin dashboard.

## Tech stack
React 19 · Vite · React Router DOM · Framer Motion · React Icons · Lucide React · SwiperJS · React Hook Form · React Hot Toast · Tailwind CSS

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL to view the public site.

## Project structure

```
src/
  assets/        static images/logo
  components/    reusable UI, grouped by feature (home, fleet, packages, gallery, testimonials, faq, contact, ui, common)
  layout/        Navbar, Footer, MainLayout, floating buttons
  pages/         one file per public route
  context/       DataContext (serves static seed data), ThemeContext (light/dark, persisted to localStorage)
  hooks/         useLocalStorage, useDebounce, useScrollTop
  services/      localStorage read/write helpers (used only for the light/dark theme preference)
  data/          seed data (vehicles, packages, gallery, testimonials, faqs, pricing, business info)
  utils/         formatting + validation helpers
  styles/        global Tailwind entry + custom CSS
```

## Booking / contact forms

The quick-booking and contact forms simulate a submission (a short delay, a success toast, and a console log) but don't send data anywhere — there's no backend configured. To wire them up to a real backend, edit the `addBooking` function in `src/context/DataContext.jsx` to call your API instead.

## Connecting a real backend for content

All content currently comes from the static files in `src/data/`. To serve it from a real API instead, replace the seed imports in `src/context/DataContext.jsx` with fetch/axios calls — every page/component keeps working unchanged, since they only ever talk to `DataContext`.
