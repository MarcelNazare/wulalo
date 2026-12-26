# Wulalo landing page

React, TypeScript, Vite, [Motion](https://motion.dev) and Lenis.

```bash
npm install
npm run dev            # local development
npm run build          # production site in dist/
npm run build:single   # one self-contained HTML file in dist-single/
```

## Where things live

| Path | What it holds |
|---|---|
| `src/content.ts` | Copy, nav links, status pill, products, stages, use cases, protections |
| `src/lib/quote.ts` | Exchange rate, fee, FX margin and comparison percentages |
| `src/motion/` | Masked headings, scroll skew, magnetic buttons, tilt, progress bar |
| `src/components/` | One file per section |
| `src/styles/` | Design tokens in `base.css`, then one stylesheet per area |

## Status: not live

The page is worded as pre-launch: the pill says "Coming soon" and features are described as plans.
When something does ship, update the wording for that item only.

- The rate (1.22 ZMW per ZAR, December 2026) and the 2% fee and 1% FX margin are examples in `src/lib/quote.ts`.
- The API endpoints and payloads are a draft design, not a validated ISO 20022 `pain.001` message.
- The 10% comparison figure should be re-checked against current provider prices.

## Early access form

Set `VITE_SANDBOX_ENDPOINT` (for example in `.env.local`) to a URL that accepts a JSON `POST`.
Without it, the form validates and then says that nothing was sent.

## Waiting list

Set `VITE_WAITLIST_ENDPOINT` to a URL that accepts a JSON `POST` with `email`, `role` and `route`
(a form service such as Formspree, or your own API), then rebuild. Without it, sign-ups are not saved.
Options and wording are in `waitlist` in `src/content.ts`.

## Motion and accessibility

With "reduce motion" on, smooth scrolling, parallax, skew, tilt and the packet animation stop,
and the pinned pipeline becomes a normal grid.
