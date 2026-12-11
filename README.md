# Calorie Tracker

Log meals against a daily calorie goal. Add food from a built-in list, by
describing it, or from a photo.

## Deploy

1. **GitHub:** create a repository (private is a good choice) and upload everything
   in this folder, including `.gitignore` and `.env.example`.
2. **Vercel:** Add New, Project, import the repository. Next.js is detected
   automatically; leave the build settings as they are.
3. Before deploying, add two environment variables:

   | Name | Value |
   | --- | --- |
   | `GEMINI_API_KEY` | your Gemini API key |
   | `APP_ACCESS_CODE` | a password you choose, 12 characters or more |

4. Deploy. If you change a variable later, redeploy for it to take effect.

The first time you use Describe or Photo, the app asks for the access code and
remembers it in that browser.

## Good to know

- **The log is stored in each browser.** Your phone and laptop keep separate logs,
  and clearing site data erases them.
- **The access code protects your Gemini quota.** There is no limit on guesses or
  lookups, so use a long code and share it only with people you trust.
- Without `APP_ACCESS_CODE`, Describe and Photo are switched off on the live site.

## Run locally

Needs Node.js 24.

```bash
cp .env.example .env
```

```bash
npm install
```

```bash
npm run dev
```
