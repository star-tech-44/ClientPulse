# ClientPulse

A modern full-stack client relationship workspace built with Laravel 13,
Inertia 3, React 19, TypeScript, and Tailwind CSS 4. ClientPulse is designed as
a public portfolio project demonstrating authentication, authorization,
server-driven SPA architecture, relational data, validation, testing, and
production tooling.

## Highlights

- Client pipeline with search, status filters, and pagination
- Live account, risk, and pipeline-value statistics
- Inline relationship-stage updates
- Secure per-user data isolation
- Registration, login, password reset, email verification, passkeys, and 2FA
- Responsive UI with dark mode and accessible shadcn/ui components
- Form Request validation and database factories
- Feature tests covering creation, authorization, and dashboard isolation
- CI checks for PHP, TypeScript, ESLint, Prettier, and tests

## Stack

- PHP 8.3 and Laravel 13
- Inertia 3 and React 19
- TypeScript and Vite 8
- Tailwind CSS 4 and shadcn/ui
- SQLite by default; MySQL and PostgreSQL are supported
- PHPUnit 12, Larastan, Laravel Pint, ESLint, and Prettier

## Local setup

Requirements:

- PHP 8.3 or newer
- Composer 2
- Node.js 22 or newer

```bash
composer setup
composer dev
```

The setup command installs dependencies, creates `.env`, generates an
application key, migrates the SQLite database, and builds the frontend.

To load sample CRM data:

```bash
php artisan migrate:fresh --seed
```

The demo account is `demo@clientpulse.test` with password `password`. Never use
these credentials in production.

## Quality checks

```bash
composer ci:check
```

This runs:

- Laravel Pint formatting checks
- Larastan static analysis
- PHPUnit feature and unit tests
- ESLint, Prettier, and TypeScript checks

Frontend checks can also be run independently:

```bash
npm run lint:check
npm run format:check
npm run types:check
npm run build
```

## Project structure

```text
app/
├── Enums/ClientStatus.php
├── Http/
│   ├── Controllers/ClientController.php
│   └── Requests/ClientRequest.php
└── Models/
    ├── Client.php
    └── User.php

resources/js/
├── pages/dashboard.tsx
├── pages/welcome.tsx
└── components/
```

## Docker

```bash
docker compose up --build
```

The application is available at <http://localhost:8080>. The container runs
migrations on startup and stores SQLite data in a named volume.

## Security notes

- All client operations require authentication and verified email.
- Controllers verify ownership before updating or deleting records.
- Validation is centralized in a Laravel Form Request.
- `.env`, application keys, databases, and generated assets are ignored.

## License

MIT
