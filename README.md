# The Artisan Kiln — Ceramic Tile Order Form

An interactive web form for ordering handcrafted ceramic tiles. Features a shopping cart, a 7×7 tile visualization grid with drag-and-drop (desktop only), and a full checkout form with payment method selection.

## Demo
https://frontend-tile-exp.vercel.app/

## Quick Start

```bash
npm install
npm run dev      # development server → http://localhost:3000
npm run build    # production build
npm run start    # serve production build
npm test         # unit tests (Vitest)
```

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) + TypeScript `strict: true` |
| Styling | Tailwind CSS v4 — all design tokens via `@theme` in `globals.css` |
| State | Redux Toolkit + react-redux, typed `useAppDispatch`/`useAppSelector` |
| Forms | react-hook-form + zod (conditional validation for credit card) |
| Drag & Drop | @dnd-kit/core — accessible, keyboard-navigable |
| Animations | framer-motion — cart rows, totals, DnD overlay, payment form |
| Testing | Vitest + @testing-library/react |
| Fonts | Google Fonts: Oswald (headings) + Source Sans 3 (body) |

## Architecture — Feature-Sliced Design (FSD)

```
src/
  app/                   # Next App Router (layout, page, providers)
    _providers/          # Redux store + StoreProvider + typed hooks
  widgets/               # Page-level composite blocks
    order-form/          # Header, PageTitle, Footer, DesktopDesignArea
    shopping-cart/       # CartTable + CartTotals + AddTileButton
    design-tool/         # DesignGrid (7×7) + PaletteTile (desktop only)
    order-summary/       # CheckoutForm + PaymentMethodSelector + OrderTotals
  entities/              # Business entities: slices, selectors, types
    tile/                # Tile catalog (10 patterns), TileCard UI
    cart/                # cartSlice, selectors, calc.ts (pure functions)
    grid/                # gridSlice, selectors
    order/               # orderSlice (paymentMethod + status)
  shared/                # Framework-agnostic utilities
    ui/                  # Button, Input, RadioCard, Money, QuantityInput
    lib/                 # formatCurrency, useMediaQuery
    config/              # SHIPPING_THRESHOLD, SHIPPING_FEE, GRID_SIZE
    types/               # TilePatternKey, PaymentMethod
    assets/              # 10 SVG tile pattern components
```

Import rule: each layer can only import from layers **below** it (`app → widgets → features → entities → shared`).

## Business Logic

- `Subtotal` = Σ(quantity × pricePerUnit) stored as **integer cents** to avoid float errors
- `Shipping` = $25.00 if subtotal ≤ $500, else FREE
- `Grand Total` = Subtotal + Shipping
- Tile catalog: Ocean Wave $28 · Forest Fern $30 · Terracotta Dot $26 · Yellow Star $29 (+ 6 more)
- Memoized selectors via `createSelector` (reselect)

## Key Decisions

- **Cents in store** — all monetary values stored as integers (`2800` = $28.00); `formatCurrency()` handles display
- **Conditional zod schema** — `superRefine` validates card fields only when `paymentMethod === "credit-card"`; Luhn check included
- **DnD + click fallback** — select tile from palette → click cell places it (keyboard accessible); drag-and-drop as progressive enhancement
- **Design tool desktop-only** — `useMediaQuery("(min-width: 1024px)")` controls visibility, hydration-safe with SSR-safe initial state
- **Order form state** — react-hook-form owns form state; Redux owns `paymentMethod` and submit status (single source of truth where needed)

## Tests

```bash
npm test
```

20 unit tests covering:
- `calcSubtotal` — empty cart, single item, multiple items, zero quantity
- `calcShipping` — below threshold, exactly at threshold, above threshold, well above
- `calcGrandTotal` — combined scenarios
- `cartSlice` reducers — add, remove, update quantity (negative clamping), addNewTile (dedup)
