# SEOUL — персональный путеводитель

Next.js 15 · TypeScript · Tailwind CSS 4 · Lucide · статический экспорт.

## Запуск
    npm install
    npm run dev        # http://localhost:3000
    npm run build      # статическая сборка в /out

## Деплой на Vercel
Вариант 1 — CLI: `npx vercel --prod` в папке проекта (войдите в аккаунт, настройки по умолчанию подходят).
Вариант 2 — GitHub: залейте папку в репозиторий → vercel.com/new → Import. Framework: Next.js, больше ничего не нужно.

## Google Maps
Без ключа на странице «Карта» показывается официальная встраиваемая карта Google выбранного места.
Чтобы видеть все места маркерами сразу:
1. console.cloud.google.com → создать проект → включить **Maps JavaScript API** → создать API key.
2. Ограничить ключ по HTTP referrer: `https://ваш-домен.vercel.app/*`.
3. В Vercel → Settings → Environment Variables: `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY = ключ` → Redeploy.

## Структура
Главная (кино-вступление + оглавление) и отдельные страницы: /districts, /places, /map, /food, /markets, /lifestyle, /todo, /routes, /apps, /phrases, /tools.

## Где менять данные
- `data/locations.ts` — личные места (из Takeout), личные рекомендации (House of No.), редакционные места
- `data/districts.ts`, `food.ts`, `routes.ts`, `apps.ts`, `phrases.ts`, `guide.ts` — остальные разделы
- `data/guide.ts → config.myMapsEmbedUrl` — ссылка встраивания Google My Maps (без неё показывается схема)
- `data/credits.ts` — авторы фото (Wikimedia Commons, Pexels)

Импорт Google Takeout работает прямо на сайте (раздел «Мои места»), данные остаются в браузере.
