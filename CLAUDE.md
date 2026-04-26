# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Elite Prestige Barber Shop** — a static, single-page marketing website for a barbershop in Medellín, Colombia. Spanish-language content. No build system, no package manager, no dependencies to install.

## Development

Open `index.html` directly in a browser — there is no dev server or build step. All assets are relative paths so the file can be opened from the filesystem.

## Architecture

Single-page site with three sections in one `index.html`:

- **Hero** (`hero-section`) — full-viewport background image with parallax, animated title and CTA button (`#reservar` anchor, not yet wired to a booking system).
- **Services** (`services-section`) — menu-style list of four services with prices. Items animate in via `IntersectionObserver` in `main.js`.
- **Gallery** (`gallery-section`) — CSS `column-count` masonry grid; no JS masonry library is used.
- **Footer** — social links currently point to `#` (not yet set to real profiles).

**Styling** ([assets/css/styles.css](assets/css/styles.css)): Design tokens are CSS custom properties in `:root`. Color palette: deep matte black (`#0a0a0a`), dark carbon gray (`#141414`), polished gold (`#D4AF37`), cream white (`#FDFBF7`). Typography: `Cinzel` (headings) and `Montserrat` (body) via Google Fonts. Responsive breakpoints at 992 px, 768 px, and 576 px. `background-attachment: fixed` (parallax) is disabled on mobile (`≤768 px`) to fix iOS rendering issues.

**JS** ([assets/js/main.js](assets/js/main.js)): Vanilla JS. Three responsibilities: scroll-triggered fade-in for `.service-item` elements, smooth scroll for `a[href^="#"]` links, and a stub for future JS masonry (currently a no-op).

**External CDNs**: Google Fonts and Font Awesome 6.4.0 — no local copies.

## Key Pending Items

- The CTA button links to `#reservar` but no booking section with that ID exists yet.
- Social media links in the footer (`Instagram`, `Facebook`, `WhatsApp`) point to `#`.
