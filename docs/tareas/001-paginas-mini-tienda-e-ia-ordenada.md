# Tarea 001 de la landing: páginas /mini-tienda y /servicios/ia-ordenada, y enlaces desde la home

Escribí en español. Trabajá en la rama `paginas-mini-tienda-ia`, creada desde `master` actualizado. Commits chicos. **No hagas push ni merge**: lo hace Claude después de revisar.

## Skills obligatorias
- **`dar-activos-digitales-design`**: es el `SKILL.md` de la raíz de este repo, con su `README.md`, `colors_and_type.css`, `ui_kits/` y `assets/`. Es la identidad de la marca y **manda sobre cualquier otra guía de estilo**.
- `frontend-design`, para la calidad de la interfaz.
- `ub-mode`, para la forma de trabajar.

## Texto
El texto de las dos páginas está en `~/dev/mini-tienda/founder/landing-page.md`. Usalo tal cual: no inventes testimonios ni números. Los testimonios entre corchetes **no se publican**: en su lugar va un bloque que muestre las demos funcionando. La línea "sin contrato de permanencia" del cierre de la mini tienda **no se publica**, porque todavía no está confirmada.

## Qué construir
1. **`public/mini-tienda.html`** (con `cleanUrls` queda en `/mini-tienda`):
   - Mismo encabezado, menú, pie y botón flotante de WhatsApp que `public/index.html`.
   - Links a las demos `https://tienda.daractivosdigitales.com.ar/alma` y `/dona-elsa`, con una captura o un mockup de celular. No nombres ni enlaces La Ribera.
   - Precio: "Consultá el precio".
2. **`public/servicios/ia-ordenada.html`**:
   - Seguí el estilo de las páginas de `public/servicios/` que ya existen (estructura, metadatos y JSON-LD).
   - Incluí la tabla de precios de lanzamiento y la sección del caso de la mini tienda.
3. **Botones**: todos van al WhatsApp comercial `5493815549057`, con estos mensajes:
   - mini tienda: "Hola, vengo del sitio y quiero una mini tienda para mi comercio"
   - IA ordenada: "Hola, vengo del sitio y quiero un diagnóstico de mi prototipo"
   Usá el mismo mecanismo que los botones actuales del sitio.
4. **Home (`public/index.html`)**: agregá enlaces y botones hacia las dos páginas, sin romper nada de lo que hay:
   - en el menú;
   - en la sección de servicios o soluciones (por ejemplo, una tarjeta "Mini tienda por WhatsApp" y otra "De prototipo con IA a producto");
   - en "Lo más reciente" (destacados), si encaja.
5. **SEO**:
   - title, meta description y keywords de cada página, tomados del texto;
   - canonical, Open Graph y JSON-LD `Service`, como en las páginas de servicio existentes;
   - agregá las dos URLs a `public/sitemap.xml` y a `public/llms.txt`.

## Verificación (criterio de listo)
- **Playwright headless con viewport 360×800 y 1280×800**, contra un servidor local de `public/`, en `/`, `/mini-tienda` y `/servicios/ia-ordenada`:
  - cero errores de JS;
  - sin scroll horizontal en el celular;
  - todos los links internos responden 200;
  - los botones arman la URL de WhatsApp correcta.
- **Capturas** de las 3 páginas en los dos tamaños, en `docs/capturas/` (no se publican, porque no están en `public/`).
- No modifiques `privacidad.html`, `privacy-policy.html` ni el PR #1 (blog en Astro).

## Entrega
Un informe corto con:
- archivos cambiados;
- qué agregaste en la home;
- resultado de las pruebas;
- **bitácora**.
