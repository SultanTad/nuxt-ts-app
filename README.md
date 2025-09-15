# Nuxt Minimal Starter

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Развернутое приложение на тестовом сервере

https://insan-volunteers.netlify.app
[![Netlify Status](https://api.netlify.com/api/v1/badges/b6180177-d6de-4959-a4c5-7f87439fcdff/deploy-status)](https://app.netlify.com/sites/insan-volunteers/deploys)

## Setup

### Описание файла `.env.local`

Для корректной работы приложения необходимо создать и настроить файл `.env.local` в корне проекта. Этот файл предназначен для хранения переменных среды, которые используются в процессе разработки и развертывания приложения, а также для настройки специфичных параметров для вашего окружения.

## Пример содержимого `.env.local`:

```env
API_URL=http://your-api-url
ANOTHER_SECRET_KEY=your-secret-value
```

Make sure to install dependencies:

```bash
# npm
npm install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build
```

Locally preview production build:

```bash
# npm
npm run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
