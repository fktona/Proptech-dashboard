# Proptech Dashboard

A pixel-perfect Figma-to-code conversion of a property technology dashboard, built with Next.js 15, Tailwind CSS v4, and TypeScript.

## Tech Stack

- **Framework**: Next.js 15 (App Router, Turbopack)
- **Styling**: Tailwind CSS v4 with `@theme inline` CSS variables
- **Language**: TypeScript
- **Font**: Euclid Circular B (self-hosted via `next/font/local`) + Inter
- **Package manager**: pnpm

## Features

- **Custom SVG bar chart** — grouped 3-color bars, threshold line, scroll navigation, hover tooltips
- **Custom dark calendar** — animated open/close, today highlight, date selection
- **Icons namespace** — 24 custom SVG icons in a single unified `Icons` object
- **Nav** — tooltips on all icons, calendar popup, budget modal trigger, user dropdown with hover card
- **Create Budget modal** — animated header with blur background, feature list, CTA
- **Sales Overview** — bar chart + amount cards with gain/loss indicators
- **Featured Listings** — image cards with badge overlays and dot indicators
- **Listings & Users Overview** — stat cards with view-all actions
- **Fully responsive** — hamburger + slide-in drawer on mobile (navigation, tools, account), horizontal snap-scroll listings on tablet/mobile

## Project Structure

```
app/
├── components/
│   ├── ui/          # Reusable primitives (Calendar, Tooltip, UserDropdown, MobileDrawer...)
│   ├── shared/      # Feature compositions (SalesOverview, FeaturedListings, AmountCard...)
│   ├── nav.tsx
│   └── sub-nav.tsx
├── icons/           # Unified Icons namespace
├── page.tsx
└── globals.css      # CSS variables + Tailwind @theme
data/                # Dummy data constants
lib/                 # cn() utility, formatAmount()
types/               # Shared TypeScript interfaces
public/
├── fonts/           # Self-hosted Euclid Circular B (.ttf)
└── ...
```

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## Build

```bash
pnpm build
```
