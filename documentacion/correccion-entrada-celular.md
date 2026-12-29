# Corrección de la entrada en celular

Problema reproducido con emulación táctil y el texto del audio desplegado: la escena conservaba una altura fija y el indicador de scroll tenía posición absoluta. En 360, 390, 430 y 768 px invadía el contenido de la tarjeta.

La composición hasta 56 rem pasa a flujo vertical. La escena y la tarjeta admiten la altura real del contenido, se elimina el scroll interno de la transcripción y el indicador ocupa su propio espacio debajo de la tarjeta. El diseño de escritorio conserva sus reglas actuales.

Comprobaciones:

- Transcripción abierta en 360, 390, 430 y 768 px: separación de 36 px entre tarjeta e indicador; sin superposición ni desbordamiento horizontal.
- Once sectores del recorrido en 360, 390, 430, 768, 1024, 1440 y 1920 px: sin desbordamiento horizontal ni errores de ejecución.
- Texto al 200 % en los cuatro tamaños móviles: sin desbordamiento horizontal.
- Escenario del caso: ventana dentro del viewport en los siete tamaños.
- Cuaderno en 390 px: ventana de 372 × 808 px dentro de viewport 390 × 844 px.

Se verificó con Chromium en emulación móvil. Informe adjunto: verificacion-entrada-celular.json.
