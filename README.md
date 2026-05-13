# Fixtile MATRIX v4 Responsive

Готовая responsive-версия под:
- телефоны
- планшеты
- ноутбуки
- большие экраны

Запуск локально:

```bash
npm install
npm run dev
```

Сборка:

```bash
npm run build
```

Для Vercel:
- Framework: Vite
- Build command: npm run build
- Output directory: dist

Что изменено:
- desktop-версия сохранена;
- добавлена отдельная mobile/tablet версия системного пирога;
- исправлены сетки под телефон/планшет;
- добавлен горизонтальный скролл характеристик/применений на мобиле;
- улучшены breakpoints для 390px, 720px, 1050px, 1320px, 1800px;
- добавлен fallback для reduced motion.
