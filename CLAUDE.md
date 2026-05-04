# CLAUDE.md

## Стек проекта
- Next.js 14+ (App Router)
- TypeScript (без any)
- Tailwind CSS (только утилити-классы)
- Framer Motion (для анимаций)

## Дизайн-принципы
- Mobile-first (сначала мобильный, потом расширяем)
- Каждый блок страницы — отдельный компонент в папке /components
- Плавные анимации через Framer Motion (duration 0.3-0.6s)
- Цвета только через CSS переменные в globals.css

## Структура компонента
- Путь: components/ИмяКомпонента/index.tsx
- Экспортируй как default
- Props типизируй через interface
- Принимай className как prop

## Запрещено
- Никаких inline стилей
- Никаких жёстких цветов напрямую
- Никаких any в TypeScript

## Команды
- npm run dev — запуск локально
- npm run build — сборка продакшена