# Evaluación del recorrido publicado

13 de diciembre de 2026. Sitio revisado después de publicar: https://pedflacso.github.io/elpoderdelametafora/

## Diagnóstico de diseño

La identidad visual es más consistente y la lectura recupera una escala razonable. Source Sans 3 sostiene la explicación y las acciones; Lora y el color ciruela distinguen las preguntas. El verde, el papel y los trazos mantienen continuidad entre etapas. El entorno Moodle conserva una diferencia deliberada que ayuda a reconocer la entrada al caso.

La consistencia visual está más resuelta que el ritmo del desplazamiento. No recomendaría sumar nuevas animaciones antes de revisar la longitud de algunos tramos y la cantidad de elementos persistentes en celular.

| Momento | Evaluación | Próxima mejora recomendada |
| --- | --- | --- |
| Apertura y Larva | La ilustración y la invitación al scroll introducen la metáfora con continuidad. Hay un espacio preparado para la futura animación inicial. | Revisar con personas si el comienzo comunica suficientemente rápido dónde empieza la lectura y dónde está la bienvenida sonora. |
| Nombrar, Relacionar, Diseñar | Color e iconografía permiten reconocer los ejes. Las preguntas ya no compiten por tamaño con todo el contenido. Las capas largas pasan a flujo normal cuando no caben, para priorizar lectura. | Nombrar tiene nueve momentos. Conviene revisar qué transiciones aportan una idea nueva y cuáles pueden compartir pantalla, conservando el texto pedagógico. |
| Expedición | En escritorio, mapa y parada dialogan; la ilustración permite comprender la explicación. Se mantienen las cuatro preguntas originales y distintas. | Es uno de los tramos más extensos: unos 6.500 px en escritorio y 7.500 px en celular en la comprobación. Evaluar menos distancia entre paradas, sin apurar la lectura. Estas alturas no son tiempos de lectura. |
| Investigación y caso | Las tres acciones expresan una secuencia reconocible: hipótesis, exploración, revisión. El escenario simulado se distingue del recorrido principal. | Validar con estudiantes que interpreten la hipótesis como una explicación inicial y que sepan volver al cuaderno después de explorar. |
| Caja y cuatro preguntas | La vista de conjunto devuelve la relación entre las preguntas. Se quitó la duplicación de papeles dentro de tarjetas. | Conservar esta síntesis al cierre de la secuencia, evitando duplicar nuevamente cada enunciado en una introducción. |
| Materiales y recorrido posible | La consigna explica qué observar: selección, relación y disposición. Texto y piezas se corresponden. | Es un tramo conceptualmente denso. Si se revisa editorialmente, priorizar ejemplos concretos y comprobar cuánto del texto se lee mientras avanza la imagen. |
| Mariposa | Video original, palabras e hilos conservados. Las duplas usan una gama gradual; la consigna indica qué sucede y dónde hacer clic. | Comprobar con una persona que descubra las duplas sin ayuda. El movimiento debe acompañar la comprensión y dejar tiempo para leer las explicaciones. |
| Propuesta propia | Cuatro tarjetas de papel con preguntas legibles; sin titulares enormes dentro de cada tarjeta. La relación con el gráfico anterior es más clara. | Mantener la distinción entre síntesis conceptual y aplicación personal; no convertir toda pregunta en un control. |

## Prioridades

1. **Ritmo de Crisálida.** Es la principal oportunidad. Nombrar y la expedición tienen más extensión que otros tramos. Antes de eliminar contenido, probar reducir distancias de transición y agrupar ideas relacionadas.
2. **Orientación móvil menos presente.** El mapa compacto permanece sobre el recorrido y ocupa parte del alto visible; junto al cuaderno reduce el espacio de lectura. No hay desborde horizontal, pero eso no equivale a ausencia de interferencia visual. Conviene probar una versión inicialmente contraída que se expanda a pedido.
3. **Rendimiento en 4G.** Se redujo sustancialmente el peso de imágenes y HTML, pero una simulación local todavía mostró 6,9 s para el elemento principal y 16,4 s para la preparación completa. No daría esta meta por cerrada.

Estas recomendaciones no se aplicaron como recortes o cambios de contenido: requieren una nueva pasada editorial o validación de uso.

## Verificación realizada

- Composición comprobada en Chromium a 360, 390, 768, 1024, 1440 y 1920 px, en once momentos por ancho: sin desborde horizontal ni errores JavaScript registrados.
- Cuerpo entre 18 y 19,8 px, interlineado entre 1,4 y 1,6; preguntas de lectura aproximadamente 2 px mayores. Los títulos mantienen su jerarquía.
- Texto ampliado al 200 % sin desborde horizontal. Es una prueba de ampliación de texto; no sustituye pruebas en todos los navegadores y dispositivos.
- Controles visibles examinados de al menos 44 px; foco de teclado visible. Cuaderno y escenario abiertos en 360, 768 y 1440 px, sin alterar notas guardadas.
- Reducir movimiento detiene las animaciones. Transparencia de los fotogramas y progresión de Mariposa comprobadas; se mantiene el video original.
- Pares de color representativos medidos entre 5,71:1 y 11,33:1. No constituye una certificación integral WCAG, especialmente respecto de texto incrustado en ilustraciones.
- Segunda revisión sobre la URL pública en 1440 y 390 px: once momentos por tamaño, sin errores de consola o respuestas HTTP de error observadas; sin insignia de prueba en el sitio principal.
- Safari real y pruebas con estudiantes pendientes. La apariencia general es coherente; la facilidad de uso necesita también observación de personas, especialmente en los cambios de interacción.

## Reversibilidad

Cambios integrados en la versión principal. Respaldo del código anterior: `respaldo-antes-responsive-13-12`; respaldo publicado: `respaldo-publicado-antes-responsive-13-12`.
