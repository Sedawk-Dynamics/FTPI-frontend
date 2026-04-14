# FTPI Frontend

Next.js 14 web app for the Federation of Tax Practitioners India.

## Stack

- Next.js 14 (App Router) + React 18 + TypeScript
- Tailwind CSS
- react-hook-form for forms
- axios + js-cookie for API / auth
- lucide-react icons, react-hot-toast notifications

## Setup

```bash
npm install
cp .env.local.example .env.local   # fill in values
npm run dev
```

App runs on http://localhost:3000.

## Environment variables

```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_RAZORPAY_KEY_ID=
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm start` | Run production build |
| `npm run lint` | Lint with Next/ESLint |

## Layout

```
src/
  app/           routes (App Router)
    (auth)/      login, register
    dashboard/   member area
    admin/       admin area
  components/    ui + layout components
  contexts/      React contexts (auth)
  lib/           api client, helpers
  types/         shared TS types
```
