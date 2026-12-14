export const SITE_URL = 'https://daractivosdigitales.com.ar';
export const BLOG_URL = `${SITE_URL}/blog`;
export const WHATSAPP_NUMERO = '5493815549057';
export const OG_IMAGE_URL = `${SITE_URL}/img/og-dar.png`;
export const AUTOR_NOMBRE = 'David Ariel Raskovsky';

/**
 * Excluye borradores y ordena las notas publicadas de la más nueva a la más vieja.
 * No muta el arreglo recibido.
 */
export function filtrarYOrdenarPosts(posts) {
  return posts
    .filter((post) => !post.data.draft)
    .sort((a, b) => b.data.fecha.getTime() - a.data.fecha.getTime());
}

/**
 * Formatea una fecha en español argentino usando UTC para evitar corridas por huso horario.
 */
export function formatearFechaLarga(fecha) {
  return new Intl.DateTimeFormat('es-AR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(fecha);
}

/**
 * Formatea una fecha como ISO YYYY-MM-DD (UTC) para metadatos y JSON-LD.
 */
export function formatearFechaIso(fecha) {
  return fecha.toISOString().slice(0, 10);
}

/**
 * Construye la URL canónica del índice o de una nota dentro de /blog sin barra final.
 */
export function construirCanonicalBlog(slug = '') {
  const limpio = String(slug).replace(/^\/+|\/+$/g, '');
  return limpio ? `${BLOG_URL}/${limpio}` : BLOG_URL;
}

/**
 * Construye la URL oficial de WhatsApp de DAR Activos Digitales con mensaje codificado.
 */
export function construirUrlWhatsApp(mensaje) {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
}

/**
 * Arma el bloque JSON-LD de tipo Blog para el índice /blog.
 */
export function construirJsonLdBlog(posts) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${BLOG_URL}#blog`,
    url: BLOG_URL,
    name: 'Blog | DAR Activos Digitales',
    description:
      'Notas sobre desarrollo de software, prototipos hechos con IA llevados a producción, Clean Code y sistemas para negocios en Argentina.',
    inLanguage: 'es-AR',
    publisher: {
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#org`,
      name: 'DAR Activos Digitales',
      url: `${SITE_URL}/`,
    },
    blogPost: posts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.data.title,
      description: post.data.description,
      datePublished: formatearFechaIso(post.data.fecha),
      url: construirCanonicalBlog(post.id),
      author: {
        '@type': 'Person',
        '@id': `${SITE_URL}/#david`,
        name: AUTOR_NOMBRE,
      },
    })),
  };
}

/**
 * Arma el bloque JSON-LD de tipo BlogPosting para una nota individual.
 */
export function construirJsonLdPost(post) {
  const url = construirCanonicalBlog(post.id);
  const fechaIso = formatearFechaIso(post.data.fecha);

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: post.data.title,
    description: post.data.description,
    datePublished: fechaIso,
    dateModified: fechaIso,
    inLanguage: 'es-AR',
    url,
    image: OG_IMAGE_URL,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    author: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#david`,
      name: AUTOR_NOMBRE,
      url: `${SITE_URL}/#trayectoria`,
    },
    publisher: {
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#org`,
      name: 'DAR Activos Digitales',
      url: `${SITE_URL}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/favicon.png`,
      },
    },
  };
}
