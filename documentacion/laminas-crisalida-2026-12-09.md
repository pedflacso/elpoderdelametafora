# Crisálida: láminas con scroll

La versión aprobada se implementa sobre el contenido completo existente, conservando los 14 bloques originales, ejemplos, referencias, enlaces y notas. La pregunta de Nombrar se mueve del primer bloque a una lámina propia al cerrar esa etapa (15 láminas en total). Relacionar y Diseñar mantienen sus preguntas de cierre.

Se conservan los colores de cada etapa. Texto y dibujo alternan su composición; las preguntas ocupan el ancho completo sobre dibujos tenues. En escritorio las láminas se superponen con el scroll. En celular, pantallas bajas, lecturas largas y movimiento reducido se despliegan sin fijación, de modo que nada quede oculto.

La expedición, el caso, los audios y la animación de Mariposa se mantienen.

## Restaurar

Fuente anterior: `respaldo-antes-laminas-2026-12-09` (389b9a5).
Publicación anterior: `respaldo-publicado-antes-laminas-2026-12-09` (bbdd7b2).

Para recuperar la presentación previa, retirar las cargas de `crisalida-laminas.css` y `crisalida-laminas.js` al final de index.html, restaurar identidad-preguntas.js y mejoras-diciembre.js desde la etiqueta anterior, actualizar las versiones de caché y publicar. No hubo cambios en las notas guardadas ni migraciones.

## Comprobación

Chromium, 1365 y 390 px: comparación de todos los textos de las 14 tarjetas previas, 15 láminas nuevas, tres preguntas, acceso al cuaderno, acceso al escenario y cuatro paradas del río; sin desbordes ni errores de JavaScript. Movimiento reducido sin láminas fijas. Prueba existente de Mariposa por aleteo conservada.
