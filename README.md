# Mobile transportation app

Веб-приложение для управления транспортировкой: заявки, рейсы, водители и клиенты. Интерфейс адаптирован под мобильные экраны и десктоп.

🌐 **Открыть сайт онлайн:** [kokosik-style.github.io/Mobile-transportation-app](https://kokosik-style.github.io/Mobile-transportation-app/)

📁 **Репозиторий:** [github.com/KokoSik-style/Mobile-transportation-app](https://github.com/KokoSik-style/Mobile-transportation-app)

## Что внутри

| Папка | Описание |
| --- | --- |
| `transportation/` | Фронтенд на Vue 3 + Vite (интерфейс приложения) |
| `backend/` | Демо-сервер на Express с тестовыми API `/api/dashboard` и `/api/orders` |

### Экраны интерфейса

- `/login` — страница входа (демо, без реальной авторизации)
- `/` — дашборд: статистика, активный рейс, маршрут
- `/orders` — заявки
- `/trips` — рейсы
- `/drivers` — водители
- `/clients` — клиенты

Данные на экранах сейчас демонстрационные (заданы в коде компонентов и в `backend/index.js`).

## Запуск локально

Потребуется Node.js 18+.

### Фронтенд

```bash
cd transportation
npm install
npm run dev
```

Приложение откроется по адресу, который выведет Vite (обычно `http://localhost:5173`).

### Бэкенд (опционально)

```bash
cd backend
npm install
npm start
```

Сервер слушает `http://localhost:3000`.

### Сборка статического сайта

```bash
cd transportation
npm install
npm run build
```

Готовая статика появляется в `transportation/dist` — её можно открыть через любой статический хостинг, включая GitHub Pages.

## Публикация на GitHub Pages

Сайт автоматически собирается и публикуется при каждом пуше в ветку `main` через GitHub Actions (`.github/workflows/deploy.yml`). Для размещения используется `base: './'` и hash-навигация, поэтому все страницы работают на подпути репозитория без дополнительных настроек сервера.

## Стек

Vue 3 · Vue Router · Vite · lucide-vue-next · Express (демо-API)
