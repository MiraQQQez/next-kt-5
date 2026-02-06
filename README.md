# Next.js TypeScript Project

Проект Next.js с TypeScript, созданный для изучения компонентов меню и навигации.

## Особенности

- Next.js 14 с App Router
- TypeScript для строгой типизации
- Компонент меню с навигацией без перезагрузки страницы
- Пример работы с динамическими маршрутами
- Обработка 404 ошибок

## Структура проекта

```
app/
├── comps/           # Компоненты
│   ├── menu/       # Компонент меню
│   ├── ProductList.tsx
│   └── ProductDetail.tsx
├── data/           # Данные
│   └── products.ts
├── products/       # Страницы продуктов
│   ├── page.tsx
│   └── [id]/
│       ├── page.tsx
│       └── not-found.tsx
├── layout.tsx      # Основной макет
└── page.tsx        # Главная страница
```

## Установка и запуск

```bash
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000) для просмотра.

## Навигация

- Главная страница: `/`
- Список продуктов: `/products`
- Детали продукта: `/products/{id}`
