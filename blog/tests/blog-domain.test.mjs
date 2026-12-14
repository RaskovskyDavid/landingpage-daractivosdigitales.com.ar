import test from 'node:test';
import assert from 'node:assert/strict';
import {
  WHATSAPP_NUMERO,
  construirCanonicalBlog,
  construirJsonLdBlog,
  construirJsonLdPost,
  construirUrlWhatsApp,
  filtrarYOrdenarPosts,
  formatearFechaLarga,
} from '../src/lib/blog.mjs';

test('filtrarYOrdenarPosts excluye borradores y ordena de mas nueva a mas vieja sin mutar entrada', () => {
  const entrada = [
    {
      id: 'vieja',
      data: { title: 'Vieja', description: 'd', fecha: new Date('2026-11-01T00:00:00Z'), draft: false },
    },
    {
      id: 'borrador',
      data: { title: 'Borrador', description: 'd', fecha: new Date('2026-12-20T00:00:00Z'), draft: true },
    },
    {
      id: 'nueva',
      data: { title: 'Nueva', description: 'd', fecha: new Date('2026-12-14T00:00:00Z'), draft: false },
    },
  ];
  const copiaIdsOriginales = entrada.map((p) => p.id);

  const resultado = filtrarYOrdenarPosts(entrada);

  assert.deepEqual(
    resultado.map((p) => p.id),
    ['nueva', 'vieja'],
  );
  assert.deepEqual(
    entrada.map((p) => p.id),
    copiaIdsOriginales,
  );
});

test('formatearFechaLarga usa UTC para no correr el dia en Argentina', () => {
  const texto = formatearFechaLarga(new Date('2026-12-14T00:00:00Z'));
  assert.equal(texto, '14 de diciembre de 2026');
});

test('construirCanonicalBlog arma URLs limpias sin barra final', () => {
  assert.equal(construirCanonicalBlog(), 'https://daractivosdigitales.com.ar/blog');
  assert.equal(
    construirCanonicalBlog('como-llegamos-aca'),
    'https://daractivosdigitales.com.ar/blog/como-llegamos-aca',
  );
  assert.equal(
    construirCanonicalBlog('/como-llegamos-aca/'),
    'https://daractivosdigitales.com.ar/blog/como-llegamos-aca',
  );
});

test('construirUrlWhatsApp codifica correctamente el mensaje con el numero oficial', () => {
  assert.equal(WHATSAPP_NUMERO, '5493815549057');
  const url = construirUrlWhatsApp('Hola, leí ¿Cómo llegamos acá? y tengo un prototipo hecho con IA');
  assert.equal(
    url,
    'https://wa.me/5493815549057?text=Hola%2C%20le%C3%AD%20%C2%BFC%C3%B3mo%20llegamos%20ac%C3%A1%3F%20y%20tengo%20un%20prototipo%20hecho%20con%20IA',
  );
});

test('construirJsonLdBlog genera schema Blog con las notas publicadas', () => {
  const schema = construirJsonLdBlog([
    {
      id: 'como-llegamos-aca',
      data: {
        title: '¿Cómo llegamos acá?',
        description: 'Bajada de prueba.',
        fecha: new Date('2026-12-14T00:00:00Z'),
        draft: false,
      },
    },
  ]);

  assert.equal(schema['@context'], 'https://schema.org');
  assert.equal(schema['@type'], 'Blog');
  assert.equal(schema.url, 'https://daractivosdigitales.com.ar/blog');
  assert.equal(schema.inLanguage, 'es-AR');
  assert.equal(schema.blogPost.length, 1);
  assert.equal(schema.blogPost[0]['@type'], 'BlogPosting');
  assert.equal(schema.blogPost[0].url, 'https://daractivosdigitales.com.ar/blog/como-llegamos-aca');
  assert.equal(schema.blogPost[0].datePublished, '2026-12-14');
});

test('construirJsonLdPost genera schema BlogPosting completo', () => {
  const schema = construirJsonLdPost({
    id: 'como-llegamos-aca',
    data: {
      title: '¿Cómo llegamos acá?',
      description: 'Bajada de prueba.',
      fecha: new Date('2026-12-14T00:00:00Z'),
      draft: false,
    },
  });

  assert.equal(schema['@context'], 'https://schema.org');
  assert.equal(schema['@type'], 'BlogPosting');
  assert.equal(schema.headline, '¿Cómo llegamos acá?');
  assert.equal(schema.description, 'Bajada de prueba.');
  assert.equal(schema.datePublished, '2026-12-14');
  assert.equal(schema.url, 'https://daractivosdigitales.com.ar/blog/como-llegamos-aca');
  assert.equal(schema.author['@id'], 'https://daractivosdigitales.com.ar/#david');
  assert.equal(schema.publisher['@id'], 'https://daractivosdigitales.com.ar/#org');
});
