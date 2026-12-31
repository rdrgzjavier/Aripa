Fuente HTML canónica: https://aripa.es/conversion-movil-vs-escritorio-ga4

[CRO y conversión](https://aripa.es/recursos#cro-conversion)

# ¿Por qué mi web convierte peor en móvil que en ordenador?

Compara la tasa de conversión por dispositivo, comprueba si el tráfico es comparable y detecta qué conviene mejorar en la experiencia móvil.

[Aripa](https://aripa.es/sobre-aripa)  Diciembre de 2026  Lectura estratégica  6 min de lectura

Tu web puede recibir la mayoría de sus visitas desde el móvil y, sin embargo, conseguir más consultas desde el ordenador. Antes de cambiar el diseño, conviene entender si la diferencia se debe a la experiencia móvil, al tipo de usuario que llega a cada dispositivo o a cómo estás midiendo los resultados.

No hace falta empezar con una auditoría de toda la web. Una comparación bien planteada en Google Analytics 4 (GA4), seguida de unas pocas comprobaciones, ayuda a identificar qué merece tu atención.

## 1. Compara tasas, no solo el número de contactos

Un dispositivo puede generar más consultas sencillamente porque recibe más tráfico. Para comparar, utiliza el porcentaje de sesiones en las que se produce la acción relevante para el negocio: por ejemplo, un formulario cuya recepción está confirmada.

Imagina una empresa de reformas. Estos datos son ilustrativos, no resultados de una auditoría real:

| Dispositivo | Sesiones | Sesiones con consulta confirmada | Tasa de conversión |
| --- | --- | --- | --- |
| Móvil | 800 | 16 | 2 % |
| Ordenador | 200 | 10 | 5 % |
| Total | 1.000 | 26 | 2,6 % |

El móvil aporta más consultas, pero su tasa es inferior. Hay una diferencia de tres puntos porcentuales que merece investigarse, no una prueba de que el diseño móvil esté mal.

Fíjate en el denominador: estamos midiendo sesiones con al menos una consulta, no el número de veces que se hizo clic en un botón. Si una persona pulsa dos veces «Enviar», no debería convertirse en dos clientes potenciales.

## 2. Cómo verlo en GA4

Antes de abrir un informe, comprueba que la acción que utilizas como referencia se registra cuando el formulario se ha recibido correctamente. Si tu negocio capta por teléfono, un clic en el número no equivale automáticamente a una llamada atendida.

Puedes empezar con esta revisión:

- Abre **Informes, Adquisición y Adquisición de tráfico**. La ubicación puede cambiar según la configuración de los informes de tu propiedad.

- Selecciona un intervalo representativo, por ejemplo, las últimas cuatro semanas completas.

- Añade «Categoría de dispositivo» como dimensión adicional, junto al canal de la sesión. Si quieres investigar una campaña concreta, acota el canal correspondiente.

- Consulta las sesiones y la tasa de eventos clave por sesión. Selecciona el evento clave de consulta, si está disponible en el selector de la métrica, en vez de mezclar todos los eventos clave configurados.

- Compara las cifras de móvil, ordenador y tableta por separado. Si la tableta apenas tiene sesiones, conserva el dato sin extraer conclusiones.

El [informe de detalles tecnológicos](https://support.google.com/analytics/answer/12980150?hl=es) permite identificar las categorías de dispositivo. El [informe de adquisición de tráfico](https://support.google.com/analytics/answer/12923437?hl=es) explica cómo se calculan las sesiones y las tasas de eventos clave. Si necesitas cruzar más variables, utiliza una [exploración libre](https://support.google.com/analytics/answer/9327972?hl=es) y comprueba que las dimensiones y métricas sean compatibles.

No filtres toda la tabla únicamente por el nombre del evento de envío: podrías dejar fuera sesiones que no convirtieron y alterar la comparación. Delimita el grupo de sesiones por canal, dispositivo o página de entrada sin excluir de entrada las que no enviaron una consulta.

## 3. Averigua si estás comparando experiencias equivalentes

Supongamos que casi todas las visitas móviles llegan de una campaña en redes sociales, mientras que las de ordenador provienen principalmente de búsquedas de marca. Es razonable que ambos grupos tengan intenciones distintas.

Antes de atribuir la diferencia al diseño, revisa:

- **Canal y campaña:** ¿llegan las personas desde el mismo contexto?

- **Página de entrada y servicio:** ¿ven la misma oferta y el mismo contenido?

- **Medición:** ¿el evento se dispara correctamente en iPhone, Android y ordenador? ¿Hay consentimientos o bloqueos que afecten a los datos?

- **Otros canales de contacto:** ¿el móvil facilita llamar directamente y estás evaluando solo formularios?

- **Volumen:** ¿hay suficientes sesiones y contactos para distinguir un patrón de una variación puntual?

Puedes descubrir que la aparente diferencia se reduce cuando comparas usuarios que visitan la misma página desde el mismo canal. También es posible que una persona descubra una empresa desde el teléfono y solicite presupuesto después desde el ordenador. No atribuyas a un único dispositivo todo el proceso de compra si no tienes datos que lo respalden.

## 4. Realiza una prueba desde un móvil real

Si la diferencia se mantiene, recorre la página como lo haría alguien que no conoce tu negocio. Busca el contacto, consulta el servicio, abre el formulario y prueba sus estados de validación en un entorno seguro, sin generar solicitudes ficticias en producción.

Hay cinco detalles especialmente útiles:

- ¿Se entiende qué haces y en qué zona trabajas antes de desplazarse mucho por la página?

- ¿El botón de contacto está visible y es fácil de pulsar sin tapar contenido importante?

- ¿Se puede rellenar el formulario con el teclado adecuado para cada campo?

- ¿Los errores indican qué falta y permiten mantener lo que ya se ha escrito?

- ¿Tras enviar aparece una confirmación clara y fiable, sin que el botón quede indefinidamente en «Enviando»?

Comprueba también si la página tarda demasiado en mostrar su contenido principal o responde lentamente al tocar un control. En Insights explicamos el papel de [LCP](https://aripa.es/lcp-web-pymes) e [INP](https://aripa.es/inp-web-movil-conversion). Son señales útiles, pero una buena puntuación de rendimiento no demuestra por sí sola que el recorrido sea fácil.

## 5. Prioriza un cambio que puedas comprobar

Con los datos del ejemplo, una hipótesis sería que el formulario móvil resulta incómodo por la cantidad de campos. Antes de eliminar información necesaria, estudia qué datos necesita el negocio para responder de forma útil y cuáles pueden esperar.

Prueba una única mejora, por ejemplo, situar el dato opcional de disponibilidad al final del formulario y aclarar los campos obligatorios. Mide la tasa de sesiones con consulta confirmada y, como control, la proporción de consultas que realmente puede atender el equipo comercial.

Si tienes volumen suficiente, un experimento controlado permite contrastar mejor la hipótesis. Si no, documenta las comprobaciones, prueba con unas pocas personas y compara periodos equivalentes sin presentar un antes y un después como evidencia causal. [Tenemos una guía para mejorar cuando falta tráfico para un test A/B](https://aripa.es/experimentar-poco-trafico).

## ¿Hay una tasa de conversión móvil que deba alcanzar?

No existe una cifra universal que sea buena para todas las pymes. El servicio, el tipo de visita, el precio, la zona y la facilidad para contactar cambian el resultado esperado. La comparación más útil parte de tu propio negocio y de cómo evolucionan las consultas válidas.

El objetivo no es igualar necesariamente la tasa de ordenador. Es reducir dificultades evitables y conseguir que cada dispositivo facilite la siguiente acción que el cliente necesita.

HABLEMOS DE TU PROYECTO

## ¿No sabes si tu web móvil está perdiendo oportunidades?

En Aripa podemos revisar el recorrido, la medición y los datos de captación para identificar un cambio que tenga sentido probar antes de invertir en un rediseño completo. [Conoce nuestros servicios de optimización digital](https://aripa.es/servicios).

[Solicitar análisis](https://aripa.es/#contacto)
