# MODIFICACIONES.pdf · aplicación del 14 de diciembre

## Archivos recibidos e inventario

| Archivo | Tipo y contenido | Formato | Fondo |
| --- | --- | --- | --- |
| Scroll down animación.mov | Indicador de scroll, 1920 × 1080, 9,2 s, 29.323.270 bytes | QuickTime, qtrle, ARGB | Canal alfa verificado |
| MODIFICACIONES.pdf | Cuatro páginas con indicaciones y capturas de referencia | PDF, 2.792.344 bytes | Documento de referencia |

SHA256 del MOV aportado: `4b9024478875d6f7914bb927b2cf3ce1e2809dc189ed873e3c73404a8a71f481`.

Se conserva la animación del MOV como 110 fotogramas RGBA a 12 fps en un atlas WebP (104 × 170 por fotograma, 227 KB). Solo se recortan los márgenes transparentes y se escala; no se inventa un indicador nuevo. El centro blanco pertenece al dibujo original. Canvas evita las diferencias de soporte del canal alfa entre códecs de video.

## Cambios

- Indicadores abajo a la izquierda, en espacios de transición. La apertura espera al final de la composición inicial; Mariposa espera las seis palabras. Se atenúan al avanzar, permiten continuar al pulsarlos y quedan estáticos con Reducir movimiento.
- Mapa compacto con una sola línea de ubicación y menor altura; mapa desplegado acotado y desplazable. Se conserva el tamaño táctil del control.
- Nombrar/Relacionar/Diseñar pasan a ser indicadores de progreso, sin saltos por pulsación. Se conserva su iconografía y color. Se agregan controles explícitos Anterior/Siguiente entre ideas.
- Se retiran las ilustraciones de larva/crisálida repetidas detrás de las capas y los bordes decorativos. La pregunta de cierre de Nombrar se une al último contenido: cinco momentos en lugar de seis.
- Diseñar conserva sus dos contenidos, con lectura en flujo y espacio para los controles. El esquema educativo de Relacionar permanece.
- El acceso a la hipótesis conserva solo el botón de cuaderno, sin el segundo marco que lo envolvía. Las claves de almacenamiento de notas no cambian. La página del cuaderno llama a la primera nota «Mi primera hipótesis del caso».
- La caja abre y revela los cuatro ejes de manera acumulativa. El avance numérico se ubica arriba. En pantallas cortas o con texto ampliado, se usa flujo normal para que el contenido pueda leerse completo.
- Más ancho para el texto del caso y distribución más clara del acceso al escenario. En celular, texto e ilustraciones del botón se distribuyen en dos filas.
- Se explicita arriba del acceso «Investigación del caso · Podcast y aula simulada». El podcast mantiene su lugar dentro de la investigación para conservar el orden hipótesis → caso → revisión; no se adelantan los testimonios antes de la hipótesis.
- Icono blanco en el botón de comparación. Botón Descargar mis notas reutiliza la exportación existente; si no hay notas, abre el cuaderno y muestra el estado correspondiente.
- Interlineado unificado en la idea de Odetti. Paleta de las piezas del caso alineada con los tonos del módulo.
- El apoyo gráfico de Eclosión usa la mancha, sin un segundo papel compacto detrás. La frase sobre curaduría queda antes de la pregunta, en flujo normal.
- Mariposa conserva el MP4 original, sus tiempos y la lógica de las seis palabras. Un canvas elimina únicamente el fondo verde uniforme y conserva los trazos; se verifica alfa 0 en el exterior y 255 en el centro del dibujo. No se sustituye su animación.
- La guía nueva incorpora los logos extraídos del encabezado del kit aportado. Se eliminan los contadores de páginas de los botones y se usa «editable» en el segundo descargable. El kit original y sus campos se conservan.

## Verificación

Chromium, 360, 390, 768, 1024, 1440 y 1920 px: sin desbordes horizontales ni errores de JavaScript registrados. Accesos de primera hipótesis y cierre de Nombrar abren sus campos correctos. Descarga real de la guía comprobada. Fotogramas del indicador avanzan, exterior transparente, Reducir movimiento detiene la animación. Fondo de Mariposa transparente en los seis tamaños. Se adjunta el resultado automatizado de la revisión. También se verifica la secuencia acumulativa de la caja y ampliación de texto al 200 % en 360 y 1440 px. No se modificaron notas guardadas para realizar las pruebas.

## Pendiente

La indicación «readaptar imagen en función de lo que modifique Luqui» requiere esa nueva imagen o sus cambios concretos. Se conserva el gráfico actual de aportes de la metáfora hasta recibirla; no se inventa una sustitución.
