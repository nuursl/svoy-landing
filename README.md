# СВОЙ — SaaS для прямых заказов фастфуда в Казахстане

Полноценный full-stack SaaS на **Next.js 15 (App Router) + Tailwind CSS v4 + Prisma + bcryptjs + Zod**.

## Маршруты
- `/` — публичный лендинг
- `/demo`, `/demo/order/[id]`, `/demo/cabinet` — интерактивное демо («Гриль & Донер») без регистрации
- `/pricing`, `/how-it-works`, `/case/burger-na-raione`, `/contacts`, `/privacy`, `/terms` — публичные страницы
- `/login`, `/register`, `/forgot-password`, `/onboarding` — авторизация и 4-шаговый онбординг
- `/cabinet` (+ `/orders`, `/menu`, `/guests`, `/analytics`, `/settings`, `/billing`, `/support`) — защищённый кабинет владельца
- `/s/[slug]` и `/s/[slug]/order/[id]` — публичная витрина заведения
- `/admin` — платформенная админка (только роль `ADMIN`)
- `/robots.txt`, `/sitemap.xml`, `/opengraph-image` — SEO

## Быстрый старт локально
```powershell
npm install
Copy-Item .env.example .env
npx prisma generate
npx prisma db push
npx tsx prisma/seed.ts
npm run dev
```

Открыть: http://localhost:3000

### Учётная запись админа (после seed)
Задаётся переменными `SEED_ADMIN_EMAIL` и `SEED_ADMIN_PASSWORD` в `.env` (по умолчанию для локальной разработки: `admin@cvoy.mooo.com` / `ChangeMeAdmin2026!` — обязательно смените в production).

## Переключение на PostgreSQL в production
1. В `prisma/schema.prisma` замените `provider = "sqlite"` на `provider = "postgresql"`.
2. Задайте `DATABASE_URL` в окружении (`postgresql://USER:PASSWORD@HOST:5432/svoy?schema=public`).
3. Запустите `npx prisma db push` и `npx tsx prisma/seed.ts`.

## Переменные окружения (`.env.example`)
- `DATABASE_URL` — строка подключения к БД
- `NEXT_PUBLIC_SITE_URL` — канонический URL (`https://cvoy.mooo.com`)
- `SESSION_SECRET` — длинная случайная строка
- `TELEGRAM_BOT_TOKEN`, `TELEGRAM_ADMIN_CHAT_ID` — уведомления о заявках и заказах в Telegram (опционально)
- `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD` — сидирование платформенного администратора
- `S3_*` / `CLOUDINARY_URL` — опционально (без них фото блюд сохраняются в `public/uploads/`, до 2 МБ, JPG/PNG/WebP)

## Важно про хостинг
Текущая статическая версия на **GitHub Pages** (`https://cvoy.mooo.com/`) поддерживает только `output: "export"` и не умеет выполнять API routes, HttpOnly-сессии и Prisma. Для запуска полноценного full-stack SaaS разверните проект на Node/container-хостинге (Railway, Render, Fly.io, VPS с PostgreSQL) и направьте домен туда.
