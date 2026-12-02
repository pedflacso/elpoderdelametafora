# Mariposa audiovisual

El video «compressMariposa - fondo verde.mp4» reemplaza únicamente la ilustración en el bloque interactivo «Te invitamos a jugar con esta mariposa». Se conservan las seis etiquetas, las líneas, los cuatro botones, las paletas y sus explicaciones. El video se reproduce sin sonido, en bucle y dentro de la página. Se pausa cuando sale de pantalla o la pestaña queda oculta.

Se retiró el botón de pausa a pedido del equipo. La preferencia de movimiento reducido inicia la escena detenida y muestra un fotograma del video. El fondo se integra mediante un borde suavizado. No se reemplazan las ilustraciones del mapa del recorrido ni del cierre.

Las pruebas `mariposa-audiovisual.cjs` y `colores-vinculos.cjs` verifican reproducción, pausa, movimiento reducido, teclado y coherencia de colores entre botones, etiquetas, líneas y explicación en escritorio y móvil.

## Palabras e hilos por aleteo

Después de la introducción, la mariposa mantiene su tamaño protagónico. En cada vuelta del video aparece una de las seis partes con su hilo fino hacia el ala correspondiente. Las palabras y sus hilos quedan visibles al avanzar. No se usan resplandores ni trazos gruesos. La secuencia sigue el tiempo real del video y se detiene al pausarlo o salir de la escena.

Los cuatro controles permiten explorar las relaciones: al elegir uno se muestran las seis partes y se destacan dos hilos finos con el color de la relación. Con movimiento reducido, las seis partes aparecen desde el inicio. La escena permanece fija durante el tramo de aparición. El scroll asegura la revelación de las seis partes antes del 80 % del avance para que no se abandone incompleta, aunque se baje más rápido que el aleteo. No se bloquea ni se captura la rueda.

La prueba `mariposa-aleteo.cjs` verifica palabra e hilo por ciclo, pausa de la secuencia, seis partes, trazo fino, selección y ausencia de errores en escritorio y móvil. Sustituye la prueba de capas por scroll.
