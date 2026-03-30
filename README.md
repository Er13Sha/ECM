# ecmRef

## Docker

Стек поднимает:

- `nginx` на `http://localhost:8000`
- `php-fpm` с автоматической инициализацией Laravel
- `mysql` на `localhost:3307`
- `adminer` на `http://localhost:8080`

### Первый запуск

```bash
cp .env.example .env
docker compose up -d --build
```

Если контейнер `mysql` уже падал из-за `MYSQL_USER="root"`, проверьте, что в `.env` есть:

```env
DB_HOST=mysql
DB_PORT=3306
DB_USERNAME=ecm
DB_PASSWORD=ecm
DB_ROOT_PASSWORD=root
MYSQL_APP_USER=ecm
MYSQL_APP_PASSWORD=ecm
FORWARD_DB_PORT=3307
```

### Что делает контейнер `app`

- ждёт доступности MySQL
- копирует `.env.example` в `.env`, если `.env` отсутствует
- устанавливает Composer-зависимости, если нет `vendor`
- генерирует `APP_KEY`, если ключ ещё не задан
- очищает старые Laravel-кэши
- выполняет `php artisan migrate --force`

### Полезные команды

```bash
docker compose logs -f app
docker compose exec app php artisan migrate
docker compose exec app composer install
docker compose down
```
