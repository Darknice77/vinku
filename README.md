# Vinku — Landing page

Landing de pre-lanzamiento con lista de espera para **Vinku**, un dispensador inteligente
de alimento para mascotas. Sitio estático (HTML + CSS + JS vanilla, sin build).

## Estructura

```
index.html        Página completa (contenido fijo, funciona sin JS)
styles.css        Estilos (paleta de marca, mobile-first)
main.js           Interacciones (reveals, FAQ, formulario, etc.)
lib/              GSAP + ScrollTrigger + datos de marca (manifest.js)
assets/img/       Imágenes del producto y mascotas
.htaccess         Cabeceras de caché (para hosting Apache/Hostinger)
```

## Antes de lanzar

- **Formulario:** reemplazar `REEMPLAZAR` por el ID real de Formspree en `index.html` y `lib/manifest.js`.
- **WhatsApp:** definir el número en el footer.

## Deploy

Sitio estático: se sirve tal cual. Publicado con GitHub Pages desde la rama `main`.

© 2026 Vinku — Diseñado en Chile
