# Decision log — Mini-shop (Task 3)

## 2026-12-22 — Стейт-менеджмент: выбор библиотеки (Zustand)

- **Did:** Выбрана библиотека глобального стора для Mini-shop; реализация ещё не начата.
- **Options considered:** Redux Toolkit vs Zustand; критерии — структура и объём бойлерплейта, селективные подписки (частичные обновления), модель иммутабельности, middleware/персистентность, тестируемость и сброс стора между тестами, связка с query-библиотекой в Task 4 (Redux → RTK Query, Zustand → TanStack Query). Чтение: `docs/state-management.md`.
- **Decision & justification:** Zustand — проще и современнее.
- **Concepts explained:** —
- **TODO:** форма стора/срезов (корзина: id + quantity; производные totals), подход к персистентности корзины, Context для темы, тесты.

## 2026-12-22 — Форма стора (корзина)

- **Did:** Решён состав и форма стора; реализация ещё не начата.
- **Options considered:** товары в сторе vs только корзина (каталог грузится локально); элемент корзины `{ id, quantity }` vs снимок товара `{ id, title, price, image, quantity }`; хранить count/total vs считать селекторами. Критерии — server state vs client state, самодостаточность корзины после reload, рассинхрон с каталогом, гранулярность селекторов и partial updates, персистентность. Чтение: `docs/state-management.md` (Zustand Path, Questions to weigh), `docs/TASK.md` (Feature 3, Feature 7).
- **Decision & justification:** в сторе только корзина — только клиентское состояние; элемент корзины — снимок товара — чтобы работало после перезагрузки; count/total считать селекторами — для актуальности данных.
- **Concepts explained:** устройство Zustand (стор вне React, селекторы, `set`, производные значения), server state vs client state, нормализованная ссылка vs снимок, гранулярность подписок и `useShallow`, связь формы стора с `persist` и тестами.
- **TODO:** Context для темы vs стор; подход к персистентности корзины (`persist` middleware vs ручной хук); установка и настройка Zustand; E2E scope.

## 2026-12-22 — Структура проекта и компоненты

- **Did:** Запланированы структура `src/` и состав заглушек; уточнено по факту: добавлен `Header.tsx`, типы в `src/types/types.ts`, каталог читает локальный `src/data/products.json` через `src/data/products.ts`.
- **Options considered:** группировка по типам vs по фичам; откуда компоненты берут данные (каталог из локального JSON через props vs из стора; корзина через селекторы); тема в Context вокруг `App` vs в сторе; стор одним файлом vs разбивка на слайсы; один экран с flyout vs навигация между экранами. Критерии — где живёт состояние, кто его читает и что ререндерится, связность и размер файлов, тестируемость. Чтение: `docs/state-management.md` (Zustand Best Practices), `docs/context-api.md` (Understanding Context API), `docs/TASK.md` (Features 3–5).
- **Decision & justification:** группировка по типам; каталог импортирует данные напрямую (локальный `products.json`) и передаёт через props, корзина читает стор через селекторы; `ThemeProvider` оборачивает `App`, тема читается через `useTheme`; стор одним файлом; достаточно одного экрана с flyout; типы — в `src/types/types.ts`, в шапке — `Header` с `ThemeToggle` — простота приложения.
- **Concepts explained:** —
- **TODO:** создать заглушки; персистентность корзины (`persist` vs subscribe); rationale Context vs стор; E2E scope.

## 2026-12-22 — Персистентность корзины (persist) и форма элемента

- **Did:** Выбран способ персистентности корзины; форма элемента уточнена до `{ product: Product; qty: number }` (файл `src/store/useCartStore.ts`); персистентность ещё не добавлена.
- **Options considered:** Zustand `persist` middleware vs ручной `store.subscribe` с чтением `localStorage` при инициализации vs свой storage-адаптер; критерии — где живёт логика синхронизации, гидратация при загрузке, `version`/`migrate`, тестируемость, формат хранения. Чтение: `docs/state-management.md` → Zustand Path. Форма элемента: вложенный снимок `{ product, qty }` vs плоский `{ id, title, price, image, quantity }`.
- **Decision & justification:** `persist` middleware — этот инструмент удобнее; элемент корзины — `{ product, qty }` (уточнение ранее залогированного снимка).
- **Concepts explained:** —
- **TODO:** обернуть `useCartStore` в `persist` (`key`, `partialize`, `version`/`migrate`), прогнать `pnpm format:fix`, селекторы count/total, подключить стор в `ProductCard`/`CartFlyout`.
