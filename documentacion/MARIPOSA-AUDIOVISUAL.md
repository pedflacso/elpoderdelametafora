# Mariposa audiovisual

El video «compressMariposa - fondo verde.mp4» reemplaza únicamente la ilustración en el bloque interactivo «Te invitamos a jugar con esta mariposa». Se conservan las seis etiquetas, las líneas, los cuatro botones, las paletas y sus explicaciones. El video se reproduce sin sonido, en bucle y dentro de la página. Se pausa cuando sale de pantalla o la pestaña queda oculta.

Un botón permite pausar/reanudar; la preferencia de movimiento reducido inicia la escena detenida y muestra un fotograma del video. El fondo se integra mediante un borde suavizado. No se reemplazan las ilustraciones del mapa del recorrido ni del cierre.

Las pruebas `mariposa-audiovisual.cjs` y `colores-vinculos.cjs` verifican reproducción, pausa, movimiento reducido, teclado y coherencia de colores entre botones, etiquetas, líneas y explicación en escritorio y móvil.

## Conexiones en capas

La introducción «Mariposa» y su párrafo aparecen antes de la animación. La escena siguiente ocupa el espacio principal y permanece visible durante el scroll: primero el aleteo, luego cuatro conexiones acumuladas. La relación actual se dibuja con el color de su botón y un brillo suave; las anteriores quedan atenuadas. Los extremos se calculan desde las etiquetas para conservar las conexiones al cambiar de tamaño de pantalla.

Se mantienen los botones de selección y la explicación de cada vínculo, además de la pausa del video y el movimiento reducido. En pantallas bajas se usa una presentación sin fijación; en móvil se compactan los controles para evitar superponerlos con las notas. La prueba `mariposa-capas.cjs` verifica las cinco etapas, acumulación, controles manuales y dimensiones de la escena en escritorio y móvil.
