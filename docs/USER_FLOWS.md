# User flows

All flows run on local mock data. Demo helpers: any email + 8-char password logs in; promo code `VANTAGE10` gives 10% off; a card ending `0000` triggers the payment-failed state.

## 1. Discover and buy
Home -> Shop (filter by category, price, stock, rating; sort) -> hover card -> Quick view or open Product -> choose colour/size (validation if size missing) -> Add to cart (toast) -> Cart (change quantity, remove; low-stock and unavailable states) -> Checkout: Delivery -> Shipping -> Payment -> Order placed -> Customer dashboard.

## 2. Ask the AI
Header search or Home prompt -> `/ai` -> prompt (optional budget and image) -> 4-step processing indicator -> recommendation cards with match score -> Add to cart / tick Compare -> side-by-side comparison. Typing a prompt containing "error" shows the error bubble with Retry. Stop cancels.

## 3. Visual search
`/visual-search` -> upload JPG/PNG (progress, success, error states) or pick a sample -> processing steps -> similar products with similarity -> refine by price and stock.

## 4. Virtual try-on
`/try-on` -> pick a piece -> upload photo -> Generate preview (placeholder overlay) -> choose colour/size -> Add to cart.

## 5. Mood to product
`/mood` -> choose a mood chip or describe one -> palette and matching products update.

## 6. Autonomous mission
`/mission` -> choose goal and budget (validated) -> Start -> simulated steps and log -> review proposed basket, untick items, over-budget warning -> Approve adds to cart only; payment still needs checkout.

## 7. Collaborative room
`/collab` -> switch person -> vote, comment, add or remove items -> top pick highlighted -> Add to cart.

## 8. Account
Login / Register (inline validation, password strength) -> Account (profile, wishlist, preferences) -> Dashboard (orders filter, tracking timeline, notifications).

## 9. Admin
`/admin` overview KPIs and chart (table view and CSV export) -> Orders (filter, mark pending as shipped) -> Products (toggle active) -> Customers -> Inventory (+10 restock) -> AI insights (mock forecast). Observatory streams simulated requests; pause/resume and filter.

## Responsive behaviour
Mobile (<768px): bottom tab bar, hamburger drawer, 2-column grids, sticky add-to-cart, filters in a slide-over. Tablet: hamburger menu, filters slide-over. Desktop: full nav and side filters.
