# Hashtarg backend

Laravel 12 API for the website and its admin panel. Needs PHP 8.2 and MySQL.

```bash
composer install
cp .env.example .env          # then set the database, ADMIN_EMAIL and ADMIN_PASSWORD
php artisan key:generate
php artisan migrate --seed    # creates the tables, the original content and the administrator
php artisan storage:link      # makes uploaded pictures public
php artisan serve             # http://localhost:8000
php artisan test
```

- Seeding again never overwrites content that already exists.
- `app/Services/SiteContent.php` reads, checks and saves the content. The original content is in `database/data/content.json`.
- On the live server set `APP_ENV=production`, `APP_DEBUG=false`, `SESSION_SECURE_COOKIE=true` and the live domain in `APP_URL` and `SANCTUM_STATEFUL_DOMAINS`.
