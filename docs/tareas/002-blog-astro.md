# Tarea 002 de la landing: blog con Astro sólo para /blog

Escribí en español. Trabajá en la rama `blog-astro`, creada desde `master` actualizado. Commits chicos. **No hagas push ni merge**: lo hace Claude después de revisar. Al terminar, escribí la línea `FIN` al final de `docs/tareas/002.log`.

## Skills obligatorias
- **`dar-activos-digitales-design`**: es el `SKILL.md` de la raíz del repo, con su `README.md`, `colors_and_type.css`, `ui_kits/` y `assets/`. Manda sobre cualquier otra guía de estilo.
- `frontend-design`, para la calidad de la interfaz.
- `ub-mode`, para la forma de trabajar.
- Para Astro, usá **sólo la documentación oficial** (docs.astro.build). No instales skills ni plantillas de terceros.

## Contexto: por qué es chico
El PR #1 (rama `feat/blog-astro-hosting`) se cerró sin mergear. Convertía la home en Astro, cambiaba Firebase a `dist/`, reemplazaba los workflows y generaba su propio sitemap y `llms.txt`. **Nada de eso se hace ahora.** Podés mirar esa rama como referencia de estilos del blog, pero no copies su estructura.

## Qué construir
1. **Proyecto Astro en `blog/`** (en la raíz del repo, con su propio `package.json` y `package-lock.json`):
   - Versión estable actual de Astro. Fijá las versiones en el lockfile.
   - `base: '/blog'` y `outDir: '../public/blog'`, para que el build caiga dentro de `public/`, que es lo que publica Firebase. **No toques `firebase.json`.**
   - Agregá `public/blog/` al `.gitignore`: el build no se commitea.
   - Content collection `posts` en Markdown o MDX, con frontmatter: `title`, `description`, `fecha`, `draft` (boolean). Las notas con `draft: true` no se publican.
2. **Páginas**:
   - `/blog`: un índice con las notas publicadas, de la más nueva a la más vieja.
   - `/blog/<slug>`: la nota.
   - Mismo encabezado, menú, pie y botón flotante de WhatsApp (`5493815549057`) que `public/index.html`, con la misma marca. Los links del menú apuntan a las secciones de la home (`/#...`) y a `/mini-tienda` y `/servicios/ia-ordenada`.
   - SEO en cada página: title, meta description, canonical (`https://daractivosdigitales.com.ar/blog/...`), Open Graph y JSON-LD (`Blog` en el índice, `BlogPosting` en cada nota).
3. **Primera nota: `/blog/como-llegamos-aca`** (ver la sección "Texto de la primera nota").
4. **Nota de .NET del PR #1**: traela como `draft: true`, sin cambios. No se publica.
5. **Workflows** (`.github/workflows/firebase-hosting-merge.yml` y `firebase-hosting-pull-request.yml`): agregá antes del paso de deploy:
   - `actions/setup-node` con Node 22 y caché de npm sobre `blog/package-lock.json`;
   - `npm ci --prefix blog`;
   - `npm run build --prefix blog`.
   No cambies nada más de los workflows: ni el secreto ni el `channelId`.
6. **Home, sitemap y llms.txt**:
   - Agregá "Blog" al menú de `public/index.html` y de las páginas de `public/servicios/` y `public/mini-tienda.html`.
   - Agregá `/blog` y `/blog/como-llegamos-aca` a `public/sitemap.xml` y a `public/llms.txt`, a mano y con el mismo formato que las entradas que ya están.

## Texto de la primera nota
Título: **¿Cómo llegamos acá?** Bajada: "De una idea a un producto en producción en dos días: caos primero, orden después."

Arrancá con esta intro, **tal cual**:

> Un comercio de Tucumán abre Telegram, toca "Nalga" y en unos segundos su tienda online muestra "Sin stock hoy". Del otro lado, un cliente arma su pedido desde el celular (cantidades, cortes y si es envío o retiro) y lo manda por WhatsApp, completo y con el total.
>
> En dos días pasamos de nada a esto.
>
> No hubo un equipo de diez personas ni meses de planificación. Hubo una idea, inteligencia artificial trabajando rápido y un método en dos tiempos que parece contradictorio: primero, dejar que el caos construya; después, ordenarlo todo con las reglas más estrictas que conozco.
>
> Esta es la historia de cómo pasamos de una idea a un producto en producción. Incluye el momento en que un pedazo de carne nos mostró que el caos ya había cumplido su función.

Después, tres secciones cortas (entre 600 y 900 palabras en total contando la intro), en primera persona de David:
1. **Primero, que funcione.** Lean Startup: un prototipo rápido hecho con IA, sin CI/CD ni controles exhaustivos, para aprender qué necesitaba de verdad el comercio. La planilla de Google como fuente de verdad y el bot de Telegram para el stock.
2. **El error de Nalga.** Un producto sin stock se podía agregar igual al carrito: la regla de "¿está disponible?" estaba repetida en 6 lugares y cada uno decía algo distinto. Ese fue el aviso de que el caos ya había cumplido su función.
3. **Después, que quede bien.** Reestructuración con los criterios de Clean Code de Robert C. Martin: la regla en un solo lugar, con pruebas. El primer lote tuvo 54 pruebas automáticas. Después, el cambio de tecnología a Vite + Preact en unas 7 horas, por lotes y con vuelta atrás, sin cortar el servicio.

Cierre, tal cual: **"Si tenés un prototipo hecho con IA y no sabés cómo seguir, escribime."** Con un botón a WhatsApp con el mensaje "Hola, leí ¿Cómo llegamos acá? y tengo un prototipo hecho con IA", y un link a `/servicios/ia-ordenada`.

**Reglas del texto**:
- Sólo los hechos de arriba. No inventes números, clientes, testimonios ni herramientas.
- **No nombres ni enlaces La Ribera.** Si hace falta mostrar la tienda, linkeá las demos `https://tienda.daractivosdigitales.com.ar/alma` y `/dona-elsa`.
- No uses rayas (— ni –). Frases cortas y voseo.

## Verificación (criterio de listo)
- `npm ci --prefix blog && npm run build --prefix blog` sin errores ni advertencias, y `public/blog/` generado.
- **Playwright headless con viewport 360×800 y 1280×800**, contra un servidor local de `public/` que respete `cleanUrls`, en `/`, `/blog`, `/blog/como-llegamos-aca`, `/mini-tienda` y `/servicios/ia-ordenada`:
  - cero errores de JS;
  - sin scroll horizontal en el celular;
  - todos los links internos responden 200, incluido el link "Blog" del menú;
  - el botón de WhatsApp arma la URL correcta;
  - la nota de .NET **no** aparece en `/blog` ni responde 200.
- **Capturas** de `/blog` y de la nota en los dos tamaños, en `docs/capturas/`.
- `git diff master --stat`: la home y las páginas de servicio sólo cambian en el menú.

## Entrega
Un informe corto con:
- archivos cambiados;
- versión de Astro y de Node;
- resultado del build y de las pruebas;
- **bitácora**.
