FROM php:8.3-cli-alpine AS php-base

RUN apk add --no-cache icu-dev libzip-dev oniguruma-dev sqlite-dev \
    && docker-php-ext-install intl mbstring pdo_sqlite zip

FROM php-base AS build

RUN apk add --no-cache git nodejs npm unzip
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /app
COPY . .

RUN composer install --no-dev --prefer-dist --no-interaction --optimize-autoloader \
    && npm install \
    && npm run build \
    && rm -rf node_modules

FROM php-base AS runtime

WORKDIR /app
COPY --from=build /app /app
COPY docker/entrypoint.sh /usr/local/bin/client-pulse

RUN chmod +x /usr/local/bin/client-pulse \
    && addgroup -g 10001 -S app \
    && adduser -u 10001 -S app -G app \
    && mkdir -p /data \
    && chown -R app:app /app/storage /app/bootstrap/cache /data

USER app
EXPOSE 8080
VOLUME ["/data"]

ENTRYPOINT ["client-pulse"]
