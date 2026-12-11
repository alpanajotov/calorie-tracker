# Calorie Tracker plan

## What We Built

- A single-page calorie tracker with a local SQLite database.
- Quick add from 30 common foods, AI lookup from a description, and AI analysis of a
  meal photo, with a review step before anything is saved.
- Daily calorie goal with a green, yellow and red progress bar.
- Macro breakdown (donut and table).
- Breakfast, Lunch, Dinner and Snack groups with card entries.

## What We Improved

- A consistent visual identity: fig brand colour, two typefaces, shared button and
  field styles, app icon.
- Desktop layout with the add panel always in view; phone layout with a bottom sheet.
- Move entries between meals, remove with Undo, confirmation toasts.
- Reset today's log, with a confirmation step and Undo.
- Loading placeholders, first-use guidance, retry on load failure, plain error messages.
- Keyboard support: visible focus, arrow keys on tabs, Escape closes, focus returns.
- Reduced-motion support.

## Future Roadmap

1. Deploy to Vercel (needs a hosted database, login and rate limiting first).
2. Food history charts.
3. User preferences.
4. Barcode scanning.

Smaller items: edit an entry's portion, add automated tests, test on a real phone.
