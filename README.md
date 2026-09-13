# ecmRef

## Docker, laravel, VueJs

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
