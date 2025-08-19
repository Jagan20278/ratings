# ABS Backend (Movies/Series/Anime + Phone OTP Login)

Features
- Phone number + OTP login (JWT issued on verify)
- Content catalog for Movies, Series, Animes
- Public ratings (1–10) with per-user one rating per item; average & count aggregation
- Public comments
- Search endpoint with prefix matching (e.g., `naru` -> `Naruto`)
- Seed script with a few titles (Naruto included)
- Admin-only content creation via `X-Admin-Key` header

## Quick Start
```bash
cp .env.example .env
pnpm i # or npm i / yarn
npm run dev  # runs on http://localhost:4000
npm run seed # seeds a few items
```

**ENV**
- `MONGODB_URI` — your Mongo connection
- `JWT_SECRET` — long random
- `ADMIN_KEY` — to allow POST /api/content
- `DEV_SMS` — when `true`, OTPs are logged to console

## Auth Flow
- `POST /api/auth/send-otp` { phone }
- `POST /api/auth/verify-otp` { phone, code } -> { token, user }

## Main Endpoints
- `GET /api/content` list with filters: `?type=anime|movie|series&lang=en&tag=&q=&page=1&limit=20`
- `GET /api/content/:id` returns item + `ratingSummary`
- `POST /api/content` (admin) create
- `POST /api/ratings` { contentId, value } (auth)
- `GET /api/ratings/:contentId/summary`
- `POST /api/comments` { contentId, text } (auth)
- `GET /api/comments/:contentId`
- `GET /api/search?q=nar` -> suggestions by title

### Frontend Search (example)
```js
// on input change:
const r = await fetch(`${API}/api/search?q=${encodeURIComponent(term)}`);
const data = await r.json(); // [{_id,title,type,year,posterUrl}]
```
