# Calorie Tracker

A single-page web app for logging meals against a daily calorie goal, built to deploy
on Vercel. No accounts: the log lives in the browser. See `README.md` for deploying.

## What it does

- **Three ways to add food:** quick add from 30 built-in foods, describe a meal in
  plain English, or take/upload a photo. AI results are reviewed before saving.
- **Meals:** entries are grouped into Breakfast, Lunch, Dinner and Snack, and can be
  moved between them. The meal is preselected from the time of day.
- **Daily goal:** editable (500 to 10,000 cal, default 2,000). The progress bar is
  green below 85%, yellow from 85% to 100%, red above.
- **Macros:** donut and table of protein, carbs and fat with their share of calories.
- **Reset today's log:** clears today's entries after a confirmation, with Undo.
- Remove with Undo, toasts, loading, empty and error states, phone bottom sheet.

## How to run

Needs Node.js 24. Describe and Photo need `GEMINI_API_KEY` in `.env`. A production
build also needs `APP_ACCESS_CODE`.

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # route types + tsc
npm run build      # production build
```

There is no automated test suite or linter yet.

## Tech stack

- Next.js 16 (App Router), React 19, TypeScript 5.9 strict
- Tailwind CSS 4 (design tokens in `app/globals.css`)
- Fonts: Bricolage Grotesque (headings, numbers) and Figtree (text) via `next/font`
- Food log and goal in `localStorage`
- Gemini `gemini-3.5-flash-lite` over its REST API (no SDK)

## Folder structure

```
app/
  page.tsx, layout.tsx, globals.css, icon.svg
  api/nutrition/text/route.ts   POST a meal description
  api/nutrition/image/route.ts  POST a meal photo
components/
  CalorieTracker.tsx   state and all log/goal requests
  AppHeader.tsx        app name and date
  DailySummary.tsx     calories, progress bar, goal editor
  MacroChart.tsx       macro donut and table
  MealLog.tsx          meal groups and entry cards
  AddFood.tsx          add panel (sidebar on desktop, sheet on phones)
  FoodSearch.tsx  DescribeMeal.tsx  PhotoUpload.tsx  ReviewItems.tsx
  ResetDay.tsx         reset button and confirmation
  Toast.tsx  Spinner.tsx  Icon.tsx  ui.ts (shared class names)
lib/
  types.ts  foods.ts  meals.ts  goal.ts  nutrition.ts
  store.ts    food log and goal in localStorage (browser only)
  gemini.ts   Gemini call and output checks (server only)
  api.ts      helpers for the AI routes (server only)
  analyze.ts  browser calls to the AI routes, photo resizing
docs/              decision logs
PLAN.md            what was built, improved, and what's next
```

## API

| Route | Body |
| --- | --- |
| `POST /api/nutrition/text` | `{ description }`, up to 500 characters |
| `POST /api/nutrition/image` | multipart `image`, up to 4 MB (JPEG, PNG, WEBP, HEIC, HEIF) |

Both need the `x-access-code` header (URL-encoded `APP_ACCESS_CODE`). They return
`{ items: [{ name, servingSize, calories, protein, carbs, fat }], total }` and save
nothing. Errors return `{ error }`.

## Things to know

- `lib/store.ts` accepts the same URL and method calls a server API would, so a
  hosted database can replace it without changing the components.
- Entry nutrition is copied in, so editing `lib/foods.ts` does not change history.
- "Today" is the browser's local date.
- Green, yellow and red are reserved for goal status; the brand colour is fig.
- Photos are resized in the browser and never stored.
- `GEMINI_API_KEY` and `APP_ACCESS_CODE` are server only. Never prefix them with
  `NEXT_PUBLIC_`.

## Adding a food

Add one `food(id, name, servingSize, calories, protein, carbs, fat)` line to
`lib/foods.ts`. Keep `id` unique.

## Next Steps

1. **Sync across devices:** accounts and a hosted database.
2. **Rate limits** on the AI routes, on top of the access code.
3. **Food history charts:** browse past days, weekly calorie and macro trends.
4. **User preferences:** macro targets, units, dark mode, custom foods.
5. **Barcode scanning:** camera scan with a product nutrition database.
