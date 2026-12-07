# Forestal Paraguay — sitio web

Sitio de Forestal Paraguay (Vite + React): home de una página más una página por servicio. Requiere Node 20 o superior.

## Desarrollo

```sh
npm ci
npm run dev      # http://localhost:5173
```

## Publicar

```sh
npm ci
npm run build    # vite build + prerender de la home
```

`npm run build` prerenderiza la home con Chrome headless para que el HTML salga
con el contenido real (buscadores y asistentes que no ejecutan JavaScript).
Necesita Chrome o Edge instalado; si está en otra ruta, definí `CHROME_PATH`.
Para regenerar solo el HTML sobre un `dist/` existente: `npm run prerender`.

Subir **el contenido de `dist/`** a la raíz pública del hosting (`public_html` o equivalente).

### Configuración del servidor

Las rutas que no existen deben responder **404** (no 200) y mostrar la página
de "no encontrado" del sitio. Apache sirve el SPA desde el documento de error:

```apache
ErrorDocument 404 /index.html
```

Nginx:

```nginx
error_page 404 /index.html;
```

## Datos del negocio

Teléfono, email, dirección y redes están en `src/content/site.ts`. Si cambian, actualizar también el bloque `application/ld+json` de `index.html` (datos para Google).
