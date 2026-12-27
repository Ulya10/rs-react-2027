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
