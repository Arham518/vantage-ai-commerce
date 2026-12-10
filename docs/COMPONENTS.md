# Component reference

All components take plain props and work with mock JSON. Live examples of every state are on `/design-system`.

## `components/ui.jsx`
`Icon`, `Button` (variant primary|secondary|ghost|danger, size, loading, icon), `Badge`/`AITag`/`SampleTag`/`StatusBadge`, `Rating` (display|input), `Stars`, `Price`, `Input`, `Select`, `Checkbox`, `Radio`, `RangeSlider`, `Upload` (empty, drag, uploading, success, error), `Tabs`, `PageTitle`.

## `components/nav.jsx`
`Header` (guest/returning), `Navbar`, `MobileDrawer`, `TabBar`, `Footer`, `Layout`, `Sidebar` (expanded/collapsed), `DashLayout`.

## `components/shop.jsx`
`ProductCard` (default, hover quick view, wishlisted, sale, out of stock), `ProductCardSkeleton`, `CategoryCard`, `ProductGallery`, `WishlistButton`, `CartItem` (default, low-stock, unavailable), `StockBadge`.

## `components/ai.jsx`
`ChatBubble` (user/assistant; default, streaming, error), `PromptInput` (empty, filled, busy, error), `ProcessingIndicator`, `RecommendationCard`, `InsightPanel`, `ProductComparison`, `useStepper` (simulated progress hook).

## `components/dash.jsx`
`AnalyticsCard`, `BarChart` (chart/table toggle, CSV), `LineChart`, `DataTable` (sort, select, empty), `orderColumns`, `Notification`, `Toasts`, `ActivityTimeline`.

## State
`context/Store.jsx` exposes `cart`, `lines`, `subtotal`, `wish`, `user`, `addToCart`, `toast`, `dispatch`; persisted to `localStorage` (`vantage-state-v1`).

## Tokens
`src/tokens.css` mirrors the design Handoff board: colours, spacing (4px scale), radii, shadows, motion, fonts. Components use tokens, not raw hex, except illustrative product-colour swatches.
