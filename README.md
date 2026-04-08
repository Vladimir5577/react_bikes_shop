# React Bike Shop — Frontend

Фронтенд магазина велосипедов Carbonara Bike на базе Vite + React + TypeScript.

## Технологии

- **Vite** — сборка и dev-сервер
- **React 19** — UI библиотека
- **React Router DOM** — маршрутизация
- **TypeScript** — типизация
- **Tailwind CSS v4** — стили
- **Framer Motion** — анимации
- **Zustand** — управление состоянием
- **React Helmet Async** — мета-теги

## Запуск в Docker

```bash
docker-compose up
```

Приложение будет доступно по адресу: http://localhost:3000

## Локальный запуск

```bash
npm install
npm run dev
```

## Сборка

```bash
npm run build
npm run preview
```

## Структура

```
src/
├── components/       # Переиспользуемые компоненты
│   ├── catalog/      # Компоненты каталога
│   ├── product/      # Компоненты товара
│   ├── sections/     # Секции главной страницы
│   └── ...
├── pages/            # Страницы приложения
├── lib/              # Утилиты, данные, store
├── types/            # TypeScript типы
├── App.tsx           # Роутинг
├── main.tsx          # Entry point
└── globals.css       # Глобальные стили
```

## Страницы

- `/` — Главная
- `/catalog` — Каталог
- `/catalog/:brand/:slug` — Товар
- `/cart` — Корзина
- `/about` — О компании
- `/contacts` — Контакты
- `/news` — Новости
- `/quiz` — Подбор велосипеда
- `/compare` — Сравнение
