# 🚀 Инструкция по запуску проекта
### База данных (Docker)
Запустите инфраструктуру базы данных из корневой директории проекта:

```bash
docker-compose up -d
```

### Запуск Frontend
Откройте новый терминал и выполните:

```bash
cd client/my-app
pnpm install
pnpm run dev
```
Доступен на http://localhost:3000

### Запуск Backend
Откройте еще один терминал и выполните:

```bash
cd server/server
pnpm install
pnpm run start:dev
```