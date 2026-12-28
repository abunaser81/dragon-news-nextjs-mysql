# 🐉 Dragon News

Full-stack news portal built with **Next.js 14, TypeScript, MySQL (mysql2)** and a protected **admin dashboard**.

## Features
- Breaking-news ticker, featured hero, top stories and latest-news grid
- Categories: National, International, Politics, Business, Technology, Sports, Entertainment, Health
- Article pages with related news
- Search by headline, excerpt or content
- Admin login and dashboard with statistics
- Create, edit and delete news (CRUD)
- REST API: `GET/POST /api/news`, `PUT/DELETE /api/news/:id`, `GET /api/health`
- MySQL backend with demo seed-data fallback when `DATABASE_URL` is not set

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000 and http://localhost:3000/admin

Default local admin password: `admin123` (change `ADMIN_PASSWORD` in production).

## MySQL setup
1. Create a free MySQL database (for example TiDB Cloud Serverless or Aiven for MySQL).
2. Run `database/schema.sql` in that database.
3. Set `DATABASE_URL=mysql://user:password@host:port/dragon_news` in `.env.local` / Vercel.
4. Set `ADMIN_PASSWORD` and `ADMIN_SECRET`, then redeploy.
5. Verify `/api/health` returns `"database":"mysql-connected"`.

## Project structure
```text
src/app/            pages and API routes
src/components/     Header, Footer, NewsCard, AdminDashboard, AdminLogin
src/lib/            db.ts, news.ts, auth.ts, types.ts
database/schema.sql MySQL schema and seed data
```

## Free deployment
Deploy on Vercel Hobby (free) from this private GitHub repository and add the environment variables above.

## Live
- Website: https://dragon-news-nextjs-mysql.vercel.app
- Admin: https://dragon-news-nextjs-mysql.vercel.app/admin
- API health: https://dragon-news-nextjs-mysql.vercel.app/api/health
- Portfolio: https://ab-naser.vercel.app
