# Wulalo landing page

Pre-launch landing page for Wulalo—one API and wallet for sending tuition and upkeep from **Zimbabwe (`ZW`), South Africa (`ZA`), Botswana (`BW`), Eswatini (`SZ`), and Lesotho (`LS`)** straight into **Zambia (`ZMW`)** for regional university students.

Built with React, TypeScript, Vite, [Motion](https://motion.dev) and Lenis.

```bash
npm install
npm run dev            # local development
npm run build          # production site in dist/
npm run build:single   # one self-contained HTML file in dist-single/
```

## Supported corridors (planned)

| Sending Market | Source Currency | FX Relationship | Local Collection Rails | Draft Source Providers |
|---|---|---|---|---|
| Zimbabwe (`ZW`) | `USD` / `ZWG` | USD-settled / cross-rate to `ZMW` | EcoCash, InnBucks, OneMoney, Bank | `ECOCASH`, `ONEMONEY`, `INNBUCKS`, `BANK` |
| South Africa (`ZA`) | `ZAR` | Floating vs `ZMW` | Bank / EFT, Card, Instant Wallet | `EFT`, `CARD`, `BANK` |
| Botswana (`BW`) | `BWP` | Floating (crawling peg basket) | Orange Money, MyZaka (Mascom), Smega, Bank | `ORANGE_MONEY`, `MYZAKA`, `SMEGA`, `BANK` |
| Eswatini (`SZ`) | `SZL` | 1:1 pegged to `ZAR` (CMA) | MTN MoMo, Eswatini Mobile (eMali), Bank | `MTN_MOMO`, `EMALI`, `BANK` |
| Lesotho (`LS`) | `LSL` | 1:1 pegged to `ZAR` (CMA) | M-Pesa (Vodacom), EcoCash, Bank | `MPESA`, `ECOCASH`, `BANK` |

All corridors settle in **`ZMW`** to **`MTN_MOMO`**, **`AIRTEL_MONEY`**, **`ZAMTEL`**, or **`BANK`** in Zambia.

## Where things live

| Path | What it holds |
|---|---|
| `src/content.ts` | Copy, nav links, status pill, corridor table rows, products, stages, use cases, protections, waitlist |
| `src/lib/quote.ts` | Corridor registry (`CORRIDORS`), illustrative FX rates into `ZMW`, CMA peg flags, fees and comparison notes |
| `src/components/Corridors.tsx` | Sending markets & local collection rails reference table + draft provider enum registry |
| `src/components/FeeCalculator.tsx` | Live multi-corridor calculator with `ZAR peg margin (1:1 CMA)` callout for `SZ` and `LS` |
| `src/components/snippets.ts` | Draft API examples (`Create Transfer`, `Quote FX`, `Webhook`) synced to the selected corridor |
| `src/motion/` | Masked headings, scroll skew, magnetic buttons, tilt, progress bar |
| `src/components/` | One file per section |
| `src/styles/` | Design tokens in `base.css`, then one stylesheet per area |

## Status: not live

The page is worded as pre-launch: the pill says `ZW · ZA · BW · SZ · LS → ZMW · Coming soon` and features are described as plans.
When something does ship, update the wording for that item only.

- The example rates into `ZMW` (e.g., `1 ZAR = 1.22 ZMW`), the 2% transfer fee, and the 1% FX margin are illustrative placeholders in `src/lib/quote.ts`. Eswatini (`SZL`) and Lesotho (`LSL`) show a `0.00` ZAR peg margin due to the 1:1 Common Monetary Area (CMA) peg.
- The API endpoints and payloads are a draft design aiming for ISO 20022 conventions (e.g. `targetCurrency: "ZMW"`, `chargeBearer: "CRED"`, `debtor.country` enum), not a validated `pain.001` message.
- The 10% comparison figure should be re-checked against current provider prices.
- Referenced data:
  - **Higher Education Authority (HEA) National Student Database (Zambia)**: 26,503 active foreign students out of ~189,840 enrolments (~14%).
  - **World Bank Remittance Prices Worldwide**: 14.7% average cost of sending USD 200 from South Africa to Zambia in Q3 2025.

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
