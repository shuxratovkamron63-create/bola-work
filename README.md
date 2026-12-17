# LALA STORE (`bola-work`)

Командный репозиторий интернет-магазина детской одежды **LALA STORE**.

## Структура проекта

- **Корень репозитория (`src/`, `server/`, `index.html`, `package.json`)** — основное приложение на React + Vite + Express + SQLite.
  ```bash
  npm install
  npm run dev
  ```
- **`tea-max/`** — автономная витрина и карточка товара с админ-панелью на чистом Node.js (`Node 20+`, без внешних зависимостей). Подробнее в [tea-max/README.md](./tea-max/README.md).
  ```bash
  cd tea-max
  npm run dev
  ```
