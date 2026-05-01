# Deployment Guide: Laravel + MongoDB on DigitalOcean

This guide explains how to deploy this application to a DigitalOcean Droplet and connect it to a DigitalOcean Managed MongoDB Cluster.

## 1. Create a DigitalOcean MongoDB Cluster

1. Log in to your DigitalOcean Control Panel.
2. Click **Create** -> **Databases**.
3. Select **MongoDB** as the database engine.
4. Choose your cluster configuration and region (ideally the same as your Droplet).
5. Once created, go to the **Overview** tab of your database cluster.
6. Under **Connection Details**:
   - Select **Connection String**.
   - Note the `Connection String`.
   - Download the **CA Certificate** (`ca-certificate.crt`).

## 2. Create and Set Up a DigitalOcean Droplet

1. Click **Create** -> **Droplets**.
2. Choose **Ubuntu** (latest LTS) and a plan.
3. Once the Droplet is running, SSH into it.
4. Update the system:
   ```bash
   sudo apt update && sudo apt upgrade -y
   ```
5. Install necessary software (PHP 8.2+, Nginx, Git, Composer, Node.js/NPM):
   ```bash
   # Add PHP repository
   sudo add-apt-repository ppa:ondrej/php -y
   sudo apt update

   # Install PHP and extensions
   sudo apt install -y php8.2-fpm php8.2-cli php8.2-common php8.2-mongodb php8.2-curl php8.2-mbstring php8.2-xml php8.2-zip php8.2-bcmath php8.2-intl

   # Install Nginx
   sudo apt install -y nginx

   # Install Composer
   curl -sS https://getcomposer.org/installer | php
   sudo mv composer.phar /usr/local/bin/composer
   ```

## 3. Application Deployment

1. Clone your repository into `/var/www/html`:
   ```bash
   cd /var/www/html
   sudo git clone https://your-repo-url.git my-app
   cd my-app
   ```
2. Install dependencies:
   ```bash
   composer install --optimize-autoloader --no-dev
   npm install
   npm run build
   ```
3. Set permissions:
   ```bash
   sudo chown -R www-data:www-data storage bootstrap/cache
   ```
4. Configure the environment:
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```
5. Upload the **CA Certificate** (`ca-certificate.crt`) you downloaded earlier to the server (e.g., to `storage/app/ca-certificate.crt`).

## 4. Configure MongoDB Connection

Update your `.env` file on the Droplet:

```env
APP_ENV=production
APP_DEBUG=false

DB_CONNECTION=mongodb
MONGODB_URI="mongodb+srv://<username>:<password>@<host>/<database>?authSource=admin&tls=true"
MONGODB_DATABASE=healthcare_db
MONGODB_TLS_CA_FILE="/var/www/html/my-app/storage/app/ca-certificate.crt"
```

The application is already configured to use `MONGODB_TLS_CA_FILE` in `config/database.php`.

## 5. Configure Nginx

Create a new Nginx configuration file:
```bash
sudo nano /etc/nginx/sites-available/my-app
```

Paste the following (adjust `server_name`):
```nginx
server {
    listen 80;
    server_name your_domain_or_ip;
    root /var/www/html/my-app/public;

    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-Content-Type-Options "nosniff";

    index index.php;

    charset utf-8;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location = /favicon.ico { access_log off; log_not_found off; }
    location = /robots.txt  { access_log off; log_not_found off; }

    error_page 404 /index.php;

    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php8.2-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
    }

    location ~ /\.(?!well-known).* {
        deny all;
    }
}
```

Enable the site and restart Nginx:
```bash
sudo ln -s /etc/nginx/sites-available/my-app /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

## 6. Final Steps

1. Run migrations:
   ```bash
   php artisan migrate --force
   ```
2. Optimize Laravel:
   ```bash
   php artisan config:cache
   php artisan route:cache
   php artisan view:cache
   ```
