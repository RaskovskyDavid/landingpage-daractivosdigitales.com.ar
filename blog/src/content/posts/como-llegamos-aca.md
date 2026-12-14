---
title: "¿Cómo llegamos acá?"
description: "De una idea a un producto en producción en dos días: caos primero, orden después."
fecha: 2026-12-14
draft: false
---

Un comercio de Tucumán abre Telegram, toca "Nalga" y en unos segundos su tienda online muestra "Sin stock hoy". Del otro lado, un cliente arma su pedido desde el celular (cantidades, cortes y si es envío o retiro) y lo manda por WhatsApp, completo y con el total.

En dos días pasamos de nada a esto.

No hubo un equipo de diez personas ni meses de planificación. Hubo una idea, inteligencia artificial trabajando rápido y un método en dos tiempos que parece contradictorio: primero, dejar que el caos construya; después, ordenarlo todo con las reglas más estrictas que conozco.

Esta es la historia de cómo pasamos de una idea a un producto en producción. Incluye el momento en que un pedazo de carne nos mostró que el caos ya había cumplido su función.

## Primero, que funcione

Cuando arranqué con esta idea, elegí seguir el enfoque de Lean Startup. Antes de diseñar una arquitectura prolija, necesitaba comprobar qué necesitaba de verdad el comercio en su día a día.

Usé inteligencia artificial para levantar un prototipo rápido. Lo hice a propósito sin CI/CD ni controles exhaustivos. Si me ponía a armar pipelines, despliegues complejos y controles formales antes de ver la tienda en manos reales, iba a perder el foco. Lo urgente era aprender.

Para que el comercio pudiera operar sin aprender un sistema difícil, elegí dos herramientas conocidas. La planilla de Google quedó como fuente de verdad para productos y precios. Para el stock diario, armé un bot de Telegram donde se marca en segundos qué hay y qué se terminó. Si querés ver cómo se siente hoy esa experiencia desde el lado del cliente, podés probar las demos en [Alma](https://tienda.daractivosdigitales.com.ar/alma) y en [Doña Elsa](https://tienda.daractivosdigitales.com.ar/dona-elsa).

En esa etapa el caos sirvió. Permitió probar el circuito completo en dos días: el dueño actualiza el stock desde el teléfono, la tienda lo refleja y el pedido llega armado por WhatsApp. El problema del caos no es empezar con él. El problema es quedarse ahí cuando el prototipo empieza a usarse en serio.

## El error de Nalga

El aviso llegó con un caso concreto. Un corte marcado como sin stock, Nalga, se podía agregar igual al carrito. En una pantalla aparecía no disponible, pero en otro punto de la tienda el botón seguía dejando sumarlo al pedido.

Cuando entré a mirar el código para arreglarlo, encontré la causa enseguida. La regla de negocio que respondía una pregunta tan simple como "¿está disponible?" estaba repetida en 6 lugares distintos. Y cada uno decía algo diferente.

Uno revisaba un campo, otro miraba una condición distinta y otro asumía un valor por defecto que ya no coincidía con el resto. Arreglar un solo lugar no alcanzaba porque los otros cinco seguían contradiciéndose.

Ese fue el punto de quiebre. El prototipo había probado que la idea servía, pero el desorden acumulado ya nos jugaba en contra. Cada cambio pequeño podía romper otra parte sin avisar. El error de Nalga nos mostró con total claridad que el caos ya había cumplido su función.

## Después, que quede bien

Con el problema a la vista, cambié de modo. Dejé de agregar parches y empecé a reestructurar el proyecto con los criterios de Clean Code de Robert C. Martin.

El primer paso fue concentrar cada regla de negocio en un solo lugar y cubrirla con pruebas automáticas. La pregunta "¿está disponible?" pasó a tener una única definición. Si un producto no tiene stock, nadie puede agregarlo al carrito y ningún componente inventa su propia versión de la regla.

Ese primer lote de ordenamiento cerró con 54 pruebas automáticas. Por primera vez, tocar el código dejó de ser una apuesta. Si algo se rompía, las pruebas avisaban antes de llegar al comercio.

Con esa base ordenada y verificable, pude dar el paso siguiente: cambiar la tecnología del frontend a Vite + Preact. El cambio tomó unas 7 horas. No se hizo apagando la tienda ni reescribiendo todo de golpe a ciegas. Se avanzó por lotes chicos, verificando cada paso y dejando siempre una vuelta atrás disponible, sin cortar el servicio en ningún momento.

Esa es la diferencia entre un prototipo hecho con IA y un producto que podés sostener en producción. La velocidad inicial te ayuda a descubrir qué construir. El orden posterior es lo que hace que siga funcionando cuando ya hay clientes reales comprando.

<aside class="post-cta" aria-label="Contacto y servicio IA ordenada">
  <div class="post-cta-rule" aria-hidden="true"></div>
  <p>Si tenés un prototipo hecho con IA y no sabés cómo seguir, escribime.</p>
  <div class="post-cta-actions">
    <a
      class="btn-cyan"
      href="https://wa.me/5493815549057?text=Hola%2C%20le%C3%AD%20%C2%BFC%C3%B3mo%20llegamos%20ac%C3%A1%3F%20y%20tengo%20un%20prototipo%20hecho%20con%20IA"
      target="_blank"
      rel="noopener"
    >
      Escribirme por WhatsApp
    </a>
    <a class="post-cta-link" href="/servicios/ia-ordenada">Ver el servicio IA ordenada</a>
  </div>
</aside>
