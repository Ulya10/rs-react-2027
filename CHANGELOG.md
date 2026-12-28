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

## 2026-12-22 — Стратегия unit-тестов (Vitest + RTL)

- **Did:** Выбрана стратегия тестирования; тесты и вынесение count/total в селекторы ещё не начаты.
- **Options considered:** юнит-тесты функций стора (actions/селекторы) vs RTL-тесты через компоненты; `persist` через `localStorage` vs только E2E; тема через `ThemeToggle` + тест ошибки `useTheme` вне провайдера vs только UI; count/total вынести в селекторы vs оставить inline; сброс стора и `localStorage` в `beforeEach`. Критерии — скорость и изоляция, поведение vs реализация, покрытие веток, без дублирования E2E. Чтение: `docs/TASK.md` Feature 8, `docs/README.md` → Vitest/RTL, `docs/state-management.md` → Zustand Testing.
- **Decision & justification:** юнит-тесты для функций стора + RTL для компонентов — нужны оба: юнит-тесты быстрые, RTL проверяют действия на компонентах; `persist` — юнитами через `localStorage` — быстрее и изолированнее; тема — через `ThemeToggle` + тест ошибки `useTheme` вне провайдера; count/total — вынести в отдельные функции в сторе и покрыть отдельно.
- **Concepts explained:** —
- **TODO:** вынести селекторы count/total в `useCartStore.ts` и перевести на них `CartButton`/`CartSummary`; тесты стора/`persist`, компонентов, темы; сброс состояния и `localStorage` между тестами.

## 2026-12-22 — E2E scope и структура (Playwright)

- **Did:** Выбраны сценарии и структура E2E-тестов; спеки ещё не написаны.
- **Options considered:** обязательный минимум Feature 9 vs расширенный набор (удаление товара, очистка корзины, пустая корзина, закрытие flyout); reload как проверка «cart persists across navigation» в SPA без router; один файл inline vs два файла по доменам vs page-object/helper-функции; локаторы по ролям и доступным именам vs `data-testid` vs CSS; изоляция через `beforeEach` + `localStorage.clear()`, удаление шаблонного `e2e/example.spec.ts`. Критерии — проверка пользовательского поведения на собранном приложении, независимость тестов, читаемость и устойчивость локаторов. Чтение: `docs/TASK.md` Feature 9, `docs/README.md` → Playwright.
- **Decision & justification:** обязательный минимум — в SPA без react-router reload достаточно; два файла по доменам без page object — для удобства; локаторы по ролям и доступным именам — отражают поведение пользователя; в `beforeEach` очистка `localStorage`, шаблон удалить.
- **Concepts explained:** —
- **TODO:** написать `e2e/cart.spec.ts` и `e2e/theme.spec.ts`, удалить `e2e/example.spec.ts`, прогнать `pnpm e2e`.

## 2026-12-28 — Rationale: Context vs store (Feature 6)

- **Did:** Сформулировано письменное обоснование разделения темы и корзины; код не менялся.
- **Options considered:** тема и корзина в Context vs тема в Context, корзина в Zustand-сторе. Критерии — частота изменений, число потребителей, наличие селективной подписки, частичные обновления. Чтение: `docs/context-api.md` → Understanding Context API, `docs/state-management.md`.
- **Decision & justification:** Тема — в Context: она меняется редко и затрагивает все компоненты, которые должны перерисоваться. Корзина — в store: при изменении значения контекста перерисовываются все его потребители, селективной подписки нет; корзина же меняется часто, и Context вызывал бы перерисовку всего приложения, что плохо для производительности. Partial updates — один из основных смыслов React: перерисовывать только то, что меняется, не затрагивая остальное.
- **Concepts explained:** —
- **TODO:** деплой на GitHub Pages, PR `state-management_Ulya10` → `state-management`.

## 2026-12-28 — Деплой: GitHub Pages

- **Did:** Выбран хостинг GitHub Pages; добавлен `.github/workflows/deploy.yml` с trigger на `state-management_Ulya10`, сборкой `vite build --base=/rs-react-2027/` и деплоем через `actions/deploy-pages`.
- **Options considered:** GitHub Pages (переиспользовать workflow из `routing_Ulya10`, поменять trigger на `state-management_Ulya10`, `base=/rs-react-2027/`) vs Netlify/Vercel (отдельный URL, Task 2 деплой не трогается). Критерии — что уже настроено, один URL Pages на репозиторий и затирание деплоя Task 2, `base`/SPA fallback, простота получения ссылки. Чтение: `docs/TASK.md` Technical Requirements п.5, GitHub Pages docs.
- **Decision & justification:** GitHub Pages — как в Task 2; затирание деплоя Task 2 не важно, Task 2 деплой больше не нужен.
- **Concepts explained:** —
- **TODO:** включить Settings → Pages → Source = GitHub Actions, запушить ветку, проверить `https://ulya10.github.io/rs-react-2027/`, добавить ссылку в PR.

## 2026-12-28 — Note: деплой через шаблонный workflow модулей

- **Did:** Удалён собственный `.github/workflows/deploy.yml`; он падал без запуска шагов и конфликтовал с шаблонным деплоем. Деплой Task 3 выполняет workflow `Deploy course modules to Pages` из `main` (запускается на `workflow_run` после успешного CI): собирает ветку `state-management_*` с `--base=/rs-react-2027/state-management/` и публикует в `https://ulya10.github.io/rs-react-2027/state-management/`. Корень `/rs-react-2027/` — это 404-страница, скопированная из сборки `routing` (отсюда ошибка `<Router basename="/rs-react-2027/routing">`), а Task 2 живёт на `/rs-react-2027/routing/`.
- **Decision & justification:** Хостинг остаётся GitHub Pages (решение выше); используется штатный workflow шаблона из `main`, отдельный deploy-workflow не нужен.
- **Concepts explained:** —
- **TODO:** добавить в PR ссылку `https://ulya10.github.io/rs-react-2027/state-management/`.
