# Deployment

The public qingxi demo can be served as static files. It does not need a backend.

## Build The Static Demo

From the repository root:

```bash
npm run build:demo
```

This creates:

```text
deploy/qingxi-demo/
```

Use that directory as the web root. It includes:

```text
index.html
assets/
images/
compare.html
stages/
exports/final.html
exports/manifest.json
public/images/
```

The important public URLs are:

```text
/                  workbench
/compare.html      overlay comparison
/exports/final.html final handoff page
```

## Nginx Example

Upload `deploy/qingxi-demo/` to a server directory, for example:

```text
/var/www/ui-replica-lab-demo
```

Then configure Nginx:

```nginx
server {
  listen 80;
  server_name demo.example.com;

  root /var/www/ui-replica-lab-demo;
  index index.html;

  location / {
    try_files $uri $uri/ =404;
  }
}
```

This demo is safest when served from a domain or subdomain root. If you serve it
from a subpath, update asset paths before publishing.
