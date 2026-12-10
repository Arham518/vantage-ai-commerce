# Vantage - AI Commerce (frontend only)

React + Vite frontend built from the "AI Commerce - Design System and Components" design export.
Pure frontend: all data is local mock data in `src/data`, no backend, no `fetch`, no API calls.
Cart, wishlist and login state live in `localStorage`.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Pages

| Route | Page |
|---|---|
| `/` | Homepage |
| `/design-system` | Colours, typography, spacing, buttons and every reusable component |
| `/shop`, `/product/:id` | Product discovery (filters, sort, quick view) and product details (gallery, 3D placeholder, compare, reviews) |
| `/ai` | AI shopping studio (mock assistant, recommendations, compare) |
| `/visual-search` | Upload / sample photo, mock matches |
| `/try-on` | Virtual try-on (placeholder overlay) |
| `/mood` | Mood to product |
| `/mission` | Autonomous shopping mission (simulated progress, approval step) |
| `/collab` | Collaborative shopping room (local votes and comments) |
| `/cart`, `/checkout` | Cart state, 3-step checkout with validation |
| `/dashboard`, `/account` | Customer dashboard, order tracking, wishlist, profile |
| `/admin/*` | Admin: overview, orders, products, customers, inventory, AI insights |
| `/observatory` | Simulated live system observatory |
| `/login`, `/register` | Auth forms with validation UI |

## Structure

```
src/tokens.css        design tokens (CSS variables from the Handoff board)
src/index.css         type scale and component styles
src/components/       ui, nav, shop, ai, dash (reusable React components)
src/pages/            route pages
src/data/             mock data
src/context/Store.jsx cart, wishlist, user, toasts
docs/                 USER_FLOWS.md, COMPONENTS.md
```

Unfinished or generated-looking features carry honest "Sample data", "Simulated" or "Placeholder" tags, as the design requires.
