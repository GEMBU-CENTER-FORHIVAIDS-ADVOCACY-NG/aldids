# Deployment Guide

This guide covers deploying the Developer Portfolio application to production.

## Prerequisites

- PHP 8.3+ with extensions: `bcmath`, `ctype`, `curl`, `dom`, `fileinfo`, `filter`, `hash`, `json`, `mbstring`, `openssl`, `pcre`, `pdo`, `session`, `simplexml`, `tokenizer`, `xml`, `gd`
- Composer
- Node.js 18+ and npm
- Database (MySQL 8+, PostgreSQL 14+, or SQLite 3+)
- Queue worker support (for email notifications)

## Option 1: Laravel Forge + VPS (Recommended)

1. **Provision a server** via Laravel Forge (Ubuntu 22.04+ recommended)
2. **Connect your repository** and configure the site
3. **Set up the database** (MySQL recommended)
4. **Configure environment variables** (see `.env.example`)
5. **Build steps** (Forge handles these automatically):
    ```bash
    composer install --optimize-autoloader --no-dev
    npm ci && npm run build
    php artisan migrate --force
    php artisan storage:link
    php artisan optimize
    php artisan queue:work --daemon
    ```

## Option 2: Laravel Vapor (Serverless)

1. Install Vapor CLI: `composer require laravel/vapor-cli`
2. Login: `vapor login`
3. Create a new Vapor team and application
4. Add the `vapor.yml` configuration
5. Deploy: `vapor deploy`

Note: Queue workers require a separate setup for Vapor (SQS + Lambda).

## Option 3: Railway / Render

### Railway

1. Connect your GitHub repository
2. Railway auto-detects Laravel projects
3. Set environment variables in the dashboard
4. Configure a PostgreSQL database
5. Add a background worker service for queues

### Render

1. Create a new Web Service from your repository
2. Set build command: `composer install --optimize-autoloader --no-dev && npm ci && npm run build`
3. Set start command: `php artisan serve --host=0.0.0.0 --port=$PORT`
4. Add a separate Background Worker service: `php artisan queue:work`
5. Configure a PostgreSQL database

## Environment Configuration

Copy `.env.example` to `.env` and configure:

```env
APP_NAME="Your Name - Portfolio"
APP_ENV=production
APP_DEBUG=false
APP_URL=https://yourdomain.com

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=portfolio
DB_USERNAME=your_username
DB_PASSWORD=your_password

MAIL_MAILER=smtp
MAIL_HOST=smtp.mailgun.org
MAIL_PORT=587
MAIL_USERNAME=your_mailgun_username
MAIL_PASSWORD=your_mailgun_password
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS="hello@yourdomain.com"
MAIL_FROM_NAME="${APP_NAME}"

QUEUE_CONNECTION=database
```

## Post-Deployment Steps

### 1. Run migrations and seed

```bash
php artisan migrate --force
php artisan db:seed --force
```

### 2. Create storage link

```bash
php artisan storage:link
```

### 3. Optimize for production

```bash
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

### 4. Set up queue worker

```bash
# Using Supervisor (recommended)
# Or with systemd:
php artisan queue:work --daemon
```

### 5. Configure HTTPS

Use Let's Encrypt via Certbot or your hosting provider's SSL feature.

### 6. Set up the admin user

The `AdminSeeder` creates an admin user from these env variables:

```env
ADMIN_NAME="Your Name"
ADMIN_EMAIL="admin@yourdomain.com"
ADMIN_PASSWORD="your-secure-password"
```

Run: `php artisan db:seed --class=AdminSeeder`

### 7. Install image optimization (optional but recommended)

```bash
composer require intervention/image
```

This enables the WebP conversion and resizing feature for uploaded images.

### 8. Configure file storage (optional)

For S3/R2:

```env
FILESYSTEM_DISK=s3
AWS_ACCESS_KEY_ID=your-key
AWS_SECRET_ACCESS_KEY=your-secret
AWS_DEFAULT_REGION=us-east-1
AWS_BUCKET=your-bucket
```

## Backup Strategy

- **Database**: Set up automated daily backups via your hosting provider
- **Storage**: If using S3/R2, enable versioning; if using local storage, include `storage/app/public` in your backup

## Monitoring

- **Error tracking**: Consider Sentry or Flare
- **Uptime monitoring**: UptimeRobot, Pingdom, or similar
- **Logs**: Configure `LOG_CHANNEL=stack` in `.env`

## Domain Configuration

1. Point your domain's A record to your server
2. Configure your web server (Nginx/Apache) to serve from `public/`
3. Enable HTTPS
4. Update `APP_URL` in `.env`

## Performance Checklist

- [ ] Enable OPcache
- [ ] Use a reverse proxy (Nginx/Caddy)
- [ ] Enable gzip/brotli compression
- [ ] Set up CDN for static assets
- [ ] Configure browser caching headers
- [ ] Run `php artisan optimize` after each deployment
- [ ] Use a production-ready queue driver (database, Redis)

## Troubleshooting

- **500 errors**: Check `storage/logs/laravel.log`
- **Queue not processing**: Verify `QUEUE_CONNECTION` and that the worker is running
- **Emails not sending**: Test with `php artisan tinker` → `Mail::raw('test', fn($m) => $m->to('test@example.com')->subject('test'))`
- **Images not displaying**: Run `php artisan storage:link`
