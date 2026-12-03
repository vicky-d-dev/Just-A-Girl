# Just A Girl

A curated ecommerce frontend for beauty, fashion, accessories, and feminine lifestyle shopping.

## Overview
Just A Girl is a multi-page React ecommerce project built to create a softer, more intentional shopping experience. The site brings beauty, fashion, accessories, and decor into one brand space, with a focus on curation, ease of use, and responsive presentation across devices.

## Problem
Many small ecommerce storefronts feel visually crowded, inconsistent, or disconnected across pages. For a brand aimed at a feminine lifestyle audience, that kind of experience weakens trust and makes shopping feel random instead of curated.

This project was built to explore a more thoughtful storefront experience: one that feels cleaner, easier to navigate, and more aligned from homepage to checkout.

## Action
I designed and developed a responsive React frontend that includes:

- a multi-section homepage with curated brand messaging
- category browsing and product detail flows
- shared search with live suggestions
- cart, wishlist, and checkout experiences
- about, contact, and support/service pages
- reusable UI pieces such as shared CTA buttons and search bar components
- cleaned project structure for pages, layout, shared components, assets, styles, and product-related logic

I also refactored repeated UI patterns, improved footer and navigation behavior, cleaned unused assets, and aligned pricing displays with the naira currency symbol.

## Result
The result is a cleaner, more consistent ecommerce frontend that feels more portfolio-ready and easier to maintain. The app now has stronger structure, improved responsiveness, reusable UI foundations, and a smoother shopping flow across browsing, support, and checkout pages.

## Features
- Homepage with hero, trust/value section, top sellers, hot search, testimonials, and FAQ
- Category pages for product browsing
- Product detail page with quantity control and related products
- Search page and live search suggestions
- Cart and wishlist flows
- Checkout with delivery details, an expandable order summary, and a simulated bank transfer (no payment or receipt required)
- About, contact, and support pages
- Responsive navbar, mobile navigation tab, and footer
- Shared CTA button system

## Tech Stack
- React
- React Router
- Context API
- CSS
- Font Awesome

## Getting Started
Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm start
```

Create a production build:

```bash
npm run build
```

## Where to make changes
- `src/pages` contains the screens registered in `src/App.js`. A page assembles its sections or uses a shared component directly.
- `src/sections` groups each page's own pieces; `src/shared` holds components used in multiple places. Site navigation and the footer live in `src/layout`.
- `src/styles` follows the same paths: for example, `src/sections/home/TopSellers.js` uses `src/styles/sections/home/TopSellers.css`. Pages only have styles when needed.
- `src/pages/services` holds the services overview, consultations, and personal shopper screens. They reuse `ServiceIntro` and `ServiceCards` from `src/sections/services`. Tracking, returns, and policies live in `src/pages/support`.
- `src/pages/ProductDetails.js` displays one product; `src/products/catalog.js` lists all products.
- `src/products` contains the catalog, search rules, and cart/wishlist state. Imported images stay in `src/assets`.
- `src/tests` holds the tests. Run them once with `npm test -- --watchAll=false --runInBand`. The runner loads `src/setupTests.js` automatically.

## Future Improvements
- backend authentication flow
- real payment integration
- persistent newsletter subscription backend
- real order tracking flow
- admin/product management dashboard

## Notes
This project currently focuses on the frontend product experience and UI architecture. Some flows, such as newsletter signup and contact form submission, are implemented as frontend-first interactions unless a backend endpoint is connected.
