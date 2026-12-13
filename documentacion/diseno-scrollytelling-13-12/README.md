# Prueba separada de diseño — 13/12/2026

Entrada publicada: `prueba-diseno.html`. Registro e inventario: `revision-diseno.html`.

`index.html`, la animación original de Mariposa, los audios y el almacenamiento del cuaderno no cambian. La prueba carga las mismas funciones base y añade solamente `prueba-diseno.css` y `prueba-diseno.js`. Los originales descargados se conservan en `/workspace/work/diseno-scrollytelling-originales`; los derivados web, sus nombres de origen y dimensiones están en `version-1-autoasistida/diseno-prueba`.

## Montaje

- Iconos transparentes recortados al área de tinta; fondos de papel conservados en orientaciones y puerta para contrastar con el botón verde.
- Navegación de Crisálida: tres botones reales con nombres, colores y nuevos iconos. No se utiliza una captura como sustituto de controles.
- Larva: nueva placa al cerrar las relaciones; se oculta la repetición de la placa anterior, se conservan las etapas previas.
- Crisálida: preguntas nuevas con alternativa de texto accesible. En móvil se prioriza texto ampliable en vez de reducir imágenes con letras.
- Eclosión: las dos piezas se incorporan en el esquema «De los materiales a un recorrido», manteniendo los textos y las acciones de la curaduría. La parte b se recorta desde el 62% de altura para eliminar el papel vacío.
- Mariposa: reemplazo de la placa sobre aportes de la metáfora. Se mantienen el video, las seis palabras, los hilos y los controles.
- Los MOV originales QTRLE se convierten a WebM VP9 con alfa a 960 px de ancho y se generan posters PNG. El MP4 blanco se conserva como variante; se utiliza la transparente sobre color.
- Slot `data-animation-slot="larva-inicio"` en apertura, con el recurso actual como fallback.
- Dos indicadores de scroll que se atenúan tras 85 px de desplazamiento; estáticos con reducción de movimiento.

## Verificación

Prueba con Chromium/Playwright: 1440, 1024 y 390 px de ancho, altura 1000 px. Carga de diseños, ausencia de desborde horizontal, consola sin errores, navegación de ejes, selección de relaciones y seis palabras reveladas; video original de Mariposa conservado. Preferencia oscura del sistema no modifica la paleta clara del módulo. Con `prefers-reduced-motion: reduce`, las nuevas animaciones permanecen pausadas. Revisión visual adicional de Eclosión a 1440 y 390 px.

## Decisiones pendientes

1. Entrega de animación de larva sola para apertura.
2. Revisar descripción de Recursos en el original de Larva (repite Contenidos); no se retocó el archivo recibido.
3. Revisar con el equipo si se mantiene la mano del cuaderno.
4. Validar en Safari real: no disponible en el entorno. Se entregan posters transparentes como fallback.

## Correcciones de la revisión

- La placa de Diseñar se limita a su pregunta correspondiente. Se excluyen explícitamente la expedición y las preguntas del río; su contenido se conserva sin sustituciones.
- Metamorfosis e indicador de scroll se reproducen con fotogramas RGBA originales en un canvas transparente. Se elimina la dependencia de la reproducción WebM con alfa, que en ciertos navegadores producía un rectángulo negro. La transformación dura cuatro segundos al entrar en vista y se puede volver a ver al salir y regresar. Con reducción de movimiento se muestra un fotograma estático.
- «De los materiales a un recorrido» recupera el título, propósito y tres decisiones en HTML original. Una consigna visible explica cómo recorrerlo con el scroll. Del diseño recibido se usa la ilustración recortada; las etiquetas de la imagen dejan de aparentar controles.

Verificación de estas correcciones: se comprueba el canal alfa del canvas (esquina con alfa 0), avance efectivo de fotogramas al entrar en vista, cuatro preguntas distintas del río sin clases de sustitución, una sola placa de Diseñar, tres pasos originales de curaduría y detención de fotogramas al activar reducción de movimiento. Prueba a 1440 y 390 px.

## Ajustes editoriales y preguntas

Se cambia el título a «De los materiales a un recorrido posible» y el párrafo del propósito por la redacción exacta indicada por la usuaria. Se elimina «Una experiencia con pistas y relaciones por construir» tanto del resultado anterior como de la placa de cierre; el resto del cierre se conserva como texto, sin reiterarlo. La pregunta de investigación mantiene el texto indicado y enfatiza «construir una explicación» en verde y cursiva.

Las preguntas de texto del recorrido usan papel texturado del diseño recibido, Lora ciruela y tamaños según contexto (tarjetas, río o cierre). Su contenido no se sustituye por preguntas de otras etapas. La textura se recorta del sector vacío del papel original de Eclosión. Los controles de actividad y el aula simulada conservan su identidad funcional.

## Mariposa y escala editorial

- Consigna: «Cada aleteo suma una palabra y el hilo da cuenta de un vínculo posible. Podés hacer clic en cada dupla de palabras para explorar su explicación».
- Se retira el mensaje «Las seis partes, en relación» del cierre del indicador, sin modificar la revelación de las seis palabras y los hilos ni el video original.
- Recuadros y duplas en tonos progresivos de malva a salvia, con selección por borde además del color.
- Se reduce la escala del texto de lectura y de títulos que sobresalían respecto de la referencia recibida. Se conserva el tamaño de controles y el texto ampliable.
- El esquema de la propuesta usa cuatro notas de papel, encabezado serif ciruela con énfasis verde y cuerpo sans verde, conservando su información. Se excluye del tratamiento general de preguntas para evitar carteles dentro de las tarjetas.
- A pedido de la usuaria, las preguntas de la caja recuperan su presentación anterior sin papeles interiores; se conservan la caja abierta, las cuatro preguntas y los hilos de conexión.

## Consolidación responsive y publicación principal

Se integra la versión ajustada en `index.html`; `prueba-diseno.html` conserva el indicador de prueba. Respaldo previo: etiqueta Git `respaldo-antes-responsive-13-12`.

Verificación en Chromium: 360, 390, 768, 1024, 1440 y 1920 px, once momentos del recorrido por ancho. Sin desbordes horizontales ni errores JavaScript registrados; controles visibles de al menos 44 px. Cuerpo de 18 a 19,8 px; preguntas aproximadamente 2 px mayores, con énfasis por color. Ampliación del texto al 200 % sin desborde horizontal. Animaciones detenidas con Reducir movimiento. Cuaderno y escenario comprobados en 360, 768 y 1440 px, sin modificar notas guardadas.

Optimización: HTML de unos 15 MB a 736 KB; 27 recursos de imagen de 40,2 MB a 8,25 MB, conservando originales; fuentes WOFF y carga diferida de animaciones. Simulación local de 4G: primera pintura con contenido de 1,5 s, pero elemento principal de 6,9 s y preparación completa de 16,4 s; rendimiento todavía mejorable. No equivale a una medición de dispositivos reales ni certificación completa WCAG. Safari real pendiente.

## Composición compacta y descargables

Preguntas centradas sobre papel rasgado, bloques de hipótesis y pausa ajustados a la medida de lectura y sin altura mínima innecesaria. El cuadro final se convierte en un cierre breve con dos descargas: guía propia de dos páginas (cuatro ejes y espacio para responder) y kit original aportado, conservado sin cambios (tres páginas, doce campos rellenables). Los PDF no dependen de la función de imprimir del navegador. Se verificaron descargas reales y composición en los seis anchos establecidos.
