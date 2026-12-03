# Multi-stage: build Vite/React static site, serve via nginx:1.27-alpine
# Target: registry.makassarkota.xyz/lontara-makassar/hackmakassar:<commit-sha>-prod

# ---- Stage 1: build ----
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG VITE_SITE_NAME="Makassar Hackathon 2026 — Lontara+ x DevFest Makassar" \
    VITE_SITE_SHORT_NAME="Makassar Hack" \
    VITE_SITE_URL="https://hackathon.makassarkota.go.id" \
    VITE_SITE_DESCRIPTION="Ikuti Makassar Hackathon 2026 (Lontara+ x DevFest): bangun prototipe AI, Cloud & Open Data untuk Makassar." \
    VITE_SENTRY_ENVIRONMENT="production" \
    VITE_SENTRY_TRACES_SAMPLE_RATE="0.2" \
    VITE_SENTRY_REPLAYS_SESSION_SAMPLE_RATE="0.05" \
    VITE_SENTRY_REPLAYS_ON_ERROR_SAMPLE_RATE="1.0"
RUN npm run build

# ---- Stage 2: serve ----
FROM nginx:1.27-alpine

# Pre-create cache/temp dirs owned by nginx user (uid 101) so the container can run
# fully non-root without hitting "mkdir() /var/cache/nginx/... Permission denied".
RUN mkdir -p /var/cache/nginx/client_temp /var/cache/nginx/proxy_temp \
             /var/cache/nginx/fastcgi_temp /var/cache/nginx/uwsgi_temp \
             /var/cache/nginx/scgi_temp \
             /var/lib/nginx /run \
     && chown -R nginx:nginx /var/cache/nginx /var/lib/nginx /run \
     && sed -i '/^user nginx;/d' /etc/nginx/nginx.conf

COPY <<'NGINX_CONF' /etc/nginx/conf.d/default.conf
server {
    listen 80;
    server_name _;
    root /usr/share/nginx/html;
    index index.html;

    add_header X-Content-Type-Options "nosniff" always;
    add_header X-Frame-Options "DENY" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
    add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;

    gzip on;
    gzip_types text/css application/javascript application/json image/svg+xml;
    gzip_min_length 1024;

    # Hashed build assets: immutable
    location /assets/ {
        add_header Cache-Control "public, max-age=31536000, immutable";
        try_files $uri =404;
    }
    # Static media (hero, section images) + PWA icons: cache 30 days.
    # Paths have no content-hash, so no "immutable", but the event assets rarely
    # change - a long max-age means the 1.2MB hero downloads once per visitor.
    location /images/ {
        add_header Cache-Control "public, max-age=2592000";
        expires 30d;
        try_files $uri =404;
    }

    location /icons/ {
        add_header Cache-Control "public, max-age=2592000";
        expires 30d;
        try_files $uri =404;
    }

    # PWA service worker + manifest: always revalidate
    location ~* ^/(sw\.js|workbox-.*\.js|manifest\.webmanifest)$ {
        add_header Cache-Control "public, max-age=0, must-revalidate";
        add_header X-Content-Type-Options "nosniff" always;
        add_header X-Frame-Options "DENY" always;
        add_header Referrer-Policy "strict-origin-when-cross-origin" always;
        add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;
        try_files $uri =404;
    }

    # SPA fallback
    location / {
        try_files $uri /index.html;
    }
}
NGINX_CONF

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
USER 101
