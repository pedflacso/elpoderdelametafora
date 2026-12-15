# Revisión responsive del 15/12

Sobre la última versión publicada, se ajustaron dos regresiones:

- En celular y tablet hasta 1024 px, el gráfico de Mariposa se recompone con los mismos textos, colores y papeles como tarjetas legibles, en lugar de reducir el PNG completo. No se repone el desplegable redundante retirado. En escritorio se conserva el PNG original.
- La caja usa una columna con tarjetas de ancho completo. Se mantiene la revelación acumulativa de las cuatro preguntas. Se elimina la transición de visibilidad en esa composición y se fuerza el flujo de lectura para evitar cambios entre dos disposiciones.
- La indicación de las seis partes admite saltos de línea hasta 1024 px, también al ampliar el texto.

Verificación con Chromium en 360, 390, 768, 1024, 1440 y 1920 px, once sectores por tamaño. Sin desbordamiento horizontal, errores de ejecución ni controles visibles menores de 44 px en las muestras revisadas. Texto al 200 % sin desbordamiento. Comprobación adicional de los controles de la caja y lectura visual de sus tarjetas en 360 px.

El informe no sustituye una auditoría completa WCAG ni pruebas en dispositivos físicos.
