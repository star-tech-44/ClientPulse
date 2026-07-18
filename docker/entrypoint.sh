#!/bin/sh
set -eu

export DB_CONNECTION="${DB_CONNECTION:-sqlite}"
export DB_DATABASE="${DB_DATABASE:-/data/database.sqlite}"
export APP_KEY="${APP_KEY:-$(php artisan key:generate --show --no-ansi)}"

if [ "$DB_CONNECTION" = "sqlite" ]; then
    touch "$DB_DATABASE"
fi

php artisan migrate --force

exec php artisan serve --host=0.0.0.0 --port="${PORT:-8080}"
