# Mejoras del documento «Mejoras 2-12»

Se aplica el documento entregado por el equipo el 2 de diciembre, junto con el esquema de aportes de la metáfora.

- Se elimina el botón redundante de regreso al caso al final de Reencuentro y la navegación final bajo las referencias.
- Crisálida conserva su estructura anterior: ilustración de larva/crisálida junto a las lecturas y expedición dentro de Diseñar. Nombrar / Relacionar / Diseñar tienen encabezados propios. Los textos se distribuyen en placas visibles; las lecturas esenciales y los ejemplos no quedan dentro de desplegables. El río conserva su ancho completo y sus cuatro paradas.
- Eclosión conserva una leyenda de etapa. La presentación del caso y su audio se sitúan en un papel cálido, unido mediante un hilo fino al ala. Se retira la composición de panel blanco sobredimensionado.
- El dibujo del acceso al escenario recupera su ancho. El ícono de actividad añadido anteriormente desplazaba los selectores basados en posición; ahora el dibujo y el texto se identifican por clase.
- La nueva consigna «Investigar un objeto de aprendizaje» usa la redacción del documento. No se incorpora la última frase de conversación («Si ninguna te convence...»), que no forma parte de la consigna.
- El título «Investigar con voces: cómo se organiza el caso» y las tarjetas describen lo que se ofrece realmente: testimonios, actividad de Unidad 3, pantallas del aula y ubicación de la guía en Unidad 1. Los audios se conservan.
- La idea sobre traducir una metáfora a otro lenguaje gana jerarquía tipográfica y fondo propio.
- La lista de aportes se reemplaza por tres papeles: Organiza el recorrido / Conecta los componentes / Guía la acción. Se conservan las seis funciones y la advertencia sobre sus alcances. El esquema usa HTML adaptable, la tipografía del módulo, papeles de bordes irregulares y su paleta de verde, crema, azul grisáceo y rosa.

## Validación

`mejoras-diciembre.cjs`: Crisálida visible, textos esenciales a la vista, expedición dentro de Diseñar a tamaño real, cuatro paradas con imágenes cargadas y navegación, gráfico de recortes, Eclosión y ausencia de desbordamiento en 1365 y 390 px.

`eclosion-podcast.cjs`: recorrido, escenario Moodle/actividad, guía en Unidad 1, audios manuales y notas persistentes en escritorio, tableta y móvil con movimiento reducido.

`grafico-propuesta.cjs`: cierre centrado en la metáfora, relaciones desplegables y descarga única de PDF en escritorio y móvil.

## Tarjetones por etapa

Nombrar, Relacionar y Diseñar conservan su estructura y sus textos. Se organizan en tarjetones sucesivos que quedan fijos y se superponen dentro de cada etapa. Nombrar usa rosa/lila, Relacionar verde azulado y Diseñar ocre. Las tarjetas largas mantienen lectura normal para que no se corte contenido; con movimiento reducido todas mantienen lectura normal.

La ilustración original de larva/crisálida forma parte de cada capa, con sus seis etiquetas e hilos finos. La leyenda explica qué añade el dibujo a la tarjeta actual.

La expedición permanece dentro de Diseñar, fuera del apilado, a su ancho completo. La prueba `crisalida-tarjetones.cjs` verifica superposición, colores, integridad de los textos, correspondencia con el dibujo, movimiento reducido y conservación del río.


## Capas de ancho completo

Se elimina la división fija entre ilustración y lectura. Cada tarjetón ocupa el ancho de contenido del sitio e integra dibujo, texto y leyenda en un fondo común. La ubicación de texto y dibujo alterna de izquierda a derecha y un desplazamiento suave acompaña el scroll. Las capas siguen superponiéndose dentro de cada etapa, con los colores rosa/lila, verde azulado y ocre.

En móvil, la composición se ordena verticalmente dentro de la misma capa para mantener la lectura; las tarjetas largas y la preferencia de movimiento reducido conservan desplazamiento normal. La expedición permanece dentro de Diseñar, fuera del apilado, a ancho completo.

`crisalida-ancho-completo.cjs` verifica el ancho real de todas las capas, alternancia, separación entre dibujo y texto, las seis partes, integridad del contenido y conservación del río en escritorio y móvil.
