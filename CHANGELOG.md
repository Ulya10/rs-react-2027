# Decision log — Character Catalog (Task 2)

## 2026-12-11 — Структура исходников Task 2

- **Did:** В `src/` добавлена `pages/`; оставлены прежние `components/`, `api/`, `hooks/`, `utils/`, `__tests__/`; E2E-спеки — в готовой `e2e/`. Пустых папок в git нет, структура фиксируется по мере появления файлов.
- **Options considered:** (1) стартовая структура как есть (файлы в корне `src/`); (2) заранее расписать полный набор папок под все фичи Task 2; (3) добавить сейчас только `pages/` и определять остальное по мере работы. Критерии: читаемость, риск пустых папок, где лежат маршруты vs переиспользуемые компоненты.
- **Decision & justification:** Минимальный каркас — добавить `pages/`, остальные папки оставить.
- **Concepts explained:** Git не отслеживает пустые папки; разделение «страницы (маршруты) / компоненты»; `e2e/` уже в стартере под Playwright.
- **TODO:** Определять папки по мере добавления файлов; выбрать роутер.

## 2026-12-11 — Выбор роутера

- **Did:** Для Task 2 выбран React Router (к установке и настройке ещё не приступали).
- **Options considered:** React Router vs TanStack Router. Критерии: API под вложенный layout с `Outlet`, param детали и search-параметры (page, search) с их сбросом; модель загрузки данных (loaders/actions vs фетч из компонентов/хука); стоимость обучения и объём примеров; bundle и качество типизации; связка с будущими state/query-инструментами (Task 3–4), не как предписание; предсказуемость URL для Playwright E2E. Чтение: `docs/router.md` → Getting Started, Basic Routing, API Reference, Navigation and Outlet, Hooks; `docs/TASK.md` → Decision points, Features 2–5; `docs/README.md`.
- **Decision & justification:** React Router — «он проще на данном этапе».
- **Concepts explained:** Разница declarative и data-режимов React Router; вложенные маршруты и `Outlet`; URL как источник истины для пагинации/детали/поиска; типизированные params/search в TanStack Router; как выбор роутера связан с будущими заданиями.
- **TODO:** Решение: data vs declarative mode; URL-схема (пагинация, деталь, поиск); E2E-scope.

## 2026-12-11 — Типы данных Rick and Morty API

- **Did:** Создан `src/types/api.ts`: `Character`, `CharacterLink`, `Info`, `PaginatedResponse<T>`, `CharactersResponse`, `ApiError`, `CharacterStatus`, `CharacterGender`.
- **Options considered:** (1) описать полный ответ API vs (2) только используемые в UI поля; для `status`/`gender` — `string` vs литеральные union из документации. Чтение: rickandmortyapi.com/documentation → Info and Pagination, Character schema, Filter characters.
- **Decision & justification:** Сужено до используемых полей; `status`/`gender` — литеральные union по докам.
- **Concepts explained:** Пагинация API (`info.pages/next/prev`, 20 на страницу), параметры поиска `?name=`, форма единичного ответа `/character/:id`, `results` не путать с массивом.
- **TODO:** data vs declarative mode, URL-схема (пагинация/деталь/поиск), API-клиент.

## 2026-12-11 — Режим React Router: declarative

- **Did:** Установлен `react-router@8.5.5`; для маршрутов выбран declarative mode (`<BrowserRouter>` + `<Routes>`/`<Route>`); код маршрутов ещё не написан.
- **Options considered:** Declarative mode (маршруты JSX, данные грузятся компонентом/хуком) vs data mode (`createBrowserRouter`, `loader`, `useLoaderData`, `errorElement`). Критерии: где живёт загрузка данных; кто отвечает за loading/error; вложенный layout + `Outlet`; params/`useSearchParams` в компоненте vs в `loader`; тестируемость в RTL (`MemoryRouter` vs `createMemoryRouter` + моки loader); размер приложения (4–5 GET-маршрутов); E2E/деплой. Чтение: `docs/router.md` → Getting Started, Basic Routing (declarative/data installation), API Reference, Navigation and Outlet, Hooks (`useSearchParams`, `useParams`); `docs/TASK.md` → Features 2–5, 8.
- **Decision & justification:** Declarative mode — «раньше с ним работала».
- **Concepts explained:** Разница declarative/data, где живут loading/error, что такое `loader`/`createBrowserRouter`, вложенные маршруты с `Outlet` в обоих режимах, варианты тестирования маршрутов.
- **TODO:** URL-схема для пагинации, детали и поиска; установка уже сделана.

## 2026-12-11 — URL-схема

- **Did:** Принята гибридная URL-схема (код ещё не написан): деталь — path-параметр `/characters/:id`, пагинация и поиск — query-параметры `/characters?page=2&search=rick`; при открытой детали `/characters/:id?page=2&search=rick`; первый заход без `:id` — index-маршрут, деталь не выбрана.
- **Options considered:** (1) всё в query (`?page=2&search=rick&character=5`); (2) всё в path (`/characters/:page/:id`); (3) гибрид: деталь в path, пагинация/поиск в query. Критерии: шаринг ссылки, вид URL на первом заходе, поведение кнопки «закрыть», back/forward, сброс `page=1` при смене поиска, валидация параметров, естественность вложенного маршрута с `Outlet`, читаемость `useParams`/`useSearchParams`, удобство E2E. Разобрана разница `useParams` vs `useSearchParams` и распространённая практика (query — для пагинации/поиска; path — для идентичности ресурса). Чтение: `docs/router.md` → Basic Routing (URL values), Hooks (`useParams`, `useSearchParams`), Navigation and Outlet; reactrouter.com URL values; `docs/TASK.md` → Features 3–5, 9.
- **Decision & justification:** Гибрид — для получения преимуществ обоих.
- **Concepts explained:** `useParams` (path, объявляется в маршруте, без сеттера) vs `useSearchParams` (query, с сеттером, дефолты, `URLSearchParams`, перезапись всего query); как гибрид ложится на вложенные маршруты и `Outlet`; где читать `:id`; сохранение query при переходе/закрытии детали; парсинг и валидация строковых параметров.
- **TODO:** Правило сброса `page=1` при смене поиска; E2E scope; API-клиент и компоненты.

## 2026-12-11 — Каркас маршрутов и компонентов-заглушек

- **Did:** Исправлено дерево в `App.tsx`: `/` → `Layout`; `index` → `<Navigate to="/characters?page=1" replace />`; `characters` (список, `<Outlet/>`) → дочерний `:id` (`CharacterDetail`); `about`; `*` → `NotFound`. Созданы заглушки без суффикса `Page`: `src/components/Layout.tsx`, `src/pages/{Characters,CharacterDetail,About,NotFound}.tsx` (функция возвращает заголовок со своим названием). `main.tsx`: `StrictMode` снаружи `BrowserRouter`, формат приведён к oxfmt. `App.test.tsx`: smoke-тест обёрнут в `MemoryRouter` и проверяет редирект на список. `lint`, `tsc`, `test`, `format` зелёные.
- **Options considered:** (1) исходный вариант студента — `characters/:id` сиблингом `index` (список исчезает при открытии детали), список на `/`; (2) список на `/characters` с редиректом с `/`, деталь — дочерний маршрут `characters/:id` с `Outlet` у списка; для имён компонентов — с суффиксом `Page` vs без. Критерии: Feature 4 (деталь рядом со списком через `Outlet`), согласованность с выбранной URL-схемой (`/characters?page=2&search=rick`, `/characters/:id?...`), единообразие имён. Чтение: `docs/TASK.md` → Features 2–4; `docs/router.md` → Navigation and Outlet (`Outlet`), API Reference (`Route`).
- **Decision & justification:** Список на `/characters` с редиректом с `/`, деталь дочерним `:id`; имена без `Page` — «лучше убери page везде». (Исходный сиблинг-вариант отклонён студентом как ошибочный.)
- **Concepts explained:** Вложенные маршруты и `Outlet` (children рендерятся в родителе, поэтому список остаётся видимым); index-маршрут и `Navigate` для редиректа; зачем `BrowserRouter` в `main`, а не в `App` (тестируемость в `MemoryRouter`); `Outlet` обязателен в родителе, иначе дочерние маршруты не видны.
- **TODO:** Наполнять страницы; решить правила пагинации/поиска и сброса `page=1`; E2E scope.

## 2026-12-11 — Контракт API-клиента

- **Did:** (решение принято; файл `src/api/characters.ts` ещё не написан) `getCharacters({ page, name, signal })` и `getCharacter(id, signal)` возвращают размеченный результат `{ ok: true, data } | { ok: false, error: string }` и принимают `AbortSignal`, который передаётся в `fetch`.
- **Options considered:** (1) при ошибке `throw new Error` vs размеченный результат `ok/error`; (2) принимать `AbortSignal` vs игнорировать устаревшие ответы флагом в эффекте. Критерии: где живёт обработка ошибок, тестируемость с моками, риск необработанной ошибки, чистота кода; отмена при размонтировании/смене страницы и поиска, объём кода в эффекте, тестируемость. Чтение: MDN Using Fetch, `Response.ok`, `AbortSignal`; TS discriminated unions; React `useEffect` → Fetching data; `docs/TASK.md` → Features 3–5, 8.
- **Decision & justification:** Размеченный результат (`ok`) — для чистоты кода; `AbortSignal` — для устранения race condition.
- **Concepts explained:** `unknown` в `catch` и сведение к строке; `AbortError` при отмене — не ошибка пользователю; различие HTTP-ошибки/404/пустого `results`/сетевого сбоя; почему оборачивать `fetch` в `try/catch` даже в варианте B; `signal` в зависимостях эффекта и в cleanup.
- **TODO:** Реализовать `src/api/characters.ts`; затем список и деталь.

## 2026-12-11 — Загрузка списка: логика в Characters

- **Did:** (решение принято; код ещё не написан) Загрузка списка размещается прямо в `src/pages/Characters.tsx`: `useSearchParams` для `page`/`search`, `useState` для data/loading/error, `useEffect` с `getCharacters` и `AbortController`; отдельный хук не вводится.
- **Options considered:** (A) всё в `Characters`; (B) хук `useCharacters(page, search)` + URL в странице; (C) хук сам читает и валидирует `useSearchParams` и отдаёт data/loading/error. Критерии: переиспользование (деталь), тестируемость в RTL/`renderHook` с моками, где живут правила URL (`page>=1`, сброс `page=1` при смене поиска), размер компонента и лишние абстракции, число файлов. Чтение: React — Reusing Logic with Custom Hooks, useEffect, Fetching data; `docs/router.md` → Hooks (`useSearchParams`), Basic Routing (URL values); `docs/README.md` → Unit testing strategy.
- **Decision & justification:** Вариант A — хорошо, что всё на виду, хук избыточен.
- **Concepts explained:** Разница между локальным состоянием загрузки и состоянием в URL; как `AbortController` связан с cleanup эффекта; что дают варианты B/C и чем платят; где проверять `signal.aborted`, чтобы не показывать отмену как ошибку.
- **TODO:** Реализовать загрузку списка в `Characters`; затем пагинация/поиск в URL; тесты.

## 2026-12-11 — E2E: scope, структура, сеть

- **Did:** (решение принято; спеки ещё не написаны) Playwright E2E покрывает только реализованное сейчас: загрузка списка с реальным API, переход по nav-ссылке на About, 404 на неизвестном маршруте. Пагинация, поиск и полноценная деталь — после их реализации. `e2e/example.spec.ts` заменяется. Спеки inline, без page objects; сеть — реальный Rick and Morty API, без моков.
- **Options considered:** Scope: минимум из ТЗ (пагинация/деталь/поиск/404) vs только реализованное vs расширенный (About, глубокие ссылки, пустой поиск). Структура: (A) inline-спеки с ролевыми локаторами vs (B) page objects. Сеть: реальный API vs `page.route` + фикстуры vs гибрид. Критерии: стабильность, скорость прогона, читаемость, поддержка, количество файлов, проверка пользовательского поведения. Чтение: Playwright — Getting started, Locators, Mock, Configuration; `docs/README.md` → E2E; `docs/TASK.md` → Feature 9; `playwright.config.ts`.
- **Decision & justification:** Только реализованное — сегодня нужен готовый вариант, остальное доделаю завтра; inline-спеки — уменьшение количества файлов; реальный API — чтобы как у пользователя.
- **Concepts explained:** Ролевые локаторы (`getByRole`), `webServer` в конфиге собирает и запускает preview-сборку, `expect`-ожидания вместо фиксированных таймаутов, авто-retry, почему реальный API может давать нестабильность.
- **TODO:** Написать spec, убрать `example.spec.ts`, прогнать `pnpm e2e`; завтра — пагинация/поиск/деталь и расширение E2E.

## 2026-12-11 — Стратегия unit-тестов

- **Did:** Выбран подход к unit-тестам: Vitest + RTL, компоненты/страницы рендерятся в `MemoryRouter`; сеть мокается на уровне модуля `src/api/characters.ts` через `vi.mock` (не через мок `fetch`).
- **Options considered:** уровень мока — модуль API (`vi.mock('../api/characters')`) vs `fetch`/`global.fetch`; тестирование поведения через RTL-запросы по ролям/тексту vs проверки деталей реализации. Критерии: изоляция от сети и скорости, читаемость, насколько тесты переживут рефакторинг, покрытие (заметка: `vi.mock` подменяет модуль целиком, поэтому `api/characters.ts` этим моком не покрывается — для него нужен отдельный тест с моком `fetch`). Чтение: Vitest docs, RTL docs, `docs/README.md` → Unit testing strategy, `docs/TASK.md` → Feature 8.
- **Decision & justification:** Vitest + RTL с моком модуля `characters.ts` через `vi.mock` — тестируем то, что видит пользователь, и делаем тесты чище.
- **Concepts explained:** `vi.mock` хоистится и заменяет модуль для всех импортов; `vi.mocked`/типизация моков без `any`; `MemoryRouter` с `initialEntries` для проверки URL/редиректов; асинхронные `findBy*` и `act`; что значат пороги покрытия (statements 80%, branch/function/line 50%).
- **TODO:** Написать тесты на существующее (список, About, 404, роутинг) + отдельный тест `api/characters.ts`; расширить после пагинации/поиска/детали.

## 2026-12-11 — Деплой на GitHub Pages

- **Did:** Выбран GitHub Pages: сборка с `base=/rs-react-2027/`, `BrowserRouter` с `basename` из `import.meta.env.BASE_URL`, копия `dist/index.html` → `dist/404.html` для SPA-fallback, workflow `.github/workflows/deploy.yml` (сборка и `deploy-pages`) на push в `routing_Ulya10`.
- **Options considered:** Хостинги: GitHub Pages vs Vercel vs Netlify. Для Pages: сборка под подпуть `/rs-react-2027/` + `404.html` + `basename` vs `HashRouter` (не требует fallback, но меняет выбранную URL-схему на `/#/characters/...`). Критерии: стабильность доступности, поддержка глубоких ссылок и перезагрузок, сохранение гибридной URL-схемы, неизменность локального E2E, объём настройки. Чтение: Vite docs (base/shared options), GitHub Pages (custom 404), actions/configure-pages, actions/deploy-pages; `docs/TASK.md` → Technical #5.
- **Decision & justification:** GitHub Pages — Vercel и Netlify работают нестабильно.
- **Concepts explained:** Project site на подпути и `base`; зачем `basename` в `BrowserRouter`; SPA-fallback через `404.html` (статус 404 при отдаче, но приложение поднимается); права workflow (`pages: write`, `id-token: write`) и environment `github-pages`; запасной вариант Netlify без изменений кода (обычный `pnpm build` с base `/` + rewrite на `index.html`).
- **TODO:** Включить Pages (Source: GitHub Actions), при необходимости разрешить ветку `routing_Ulya10` в Environments → `github-pages`, проверить деплой, добавить живую ссылку в PR.
