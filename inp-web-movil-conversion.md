Fuente HTML canónica: https://aripa.es/inp-web-movil-conversion

[UX y comportamiento](https://aripa.es/recursos#ux-comportamiento)

# INP en móvil: cuando tu web tarda en responder

Una página puede aparecer rápido y aun así quedarse «pensando» cuando alguien abre el menú, elige una opción o envía un formulario.

[Aripa](https://aripa.es/sobre-aripa/)  Publicado el 4 de octubre de 2026  Lectura estratégica  2 min de lectura

## Cargar rápido no basta

INP, o Interaction to Next Paint, mide cuánto tarda una página en mostrar una respuesta visual después de que alguien hace clic, toca la pantalla o usa el teclado. Es una de las métricas Core Web Vitals. [web.dev considera buena una experiencia con INP de 200 milisegundos o menos](https://web.dev/articles/inp) en el percentil 75 de las visitas, separando móvil y ordenador. Es una referencia técnica, no una promesa de ventas.

En una web de captación, el problema se nota en acciones corrientes: abrir el menú, desplegar una FAQ, elegir un motivo en el formulario o pulsar «Enviar». Si la interfaz parece inmóvil, algunas personas repiten el toque o creen que algo falla. El efecto comercial hay que comprobarlo con datos propios.

## Empieza por las interacciones que importan

No tiene sentido optimizar una animación secundaria mientras el formulario responde tarde. Abre las páginas clave en un móvil corriente y recorre el camino real desde la landing hasta la solicitud. Anota dónde hay espera, bloqueos o cambios inesperados. Después contrasta esa observación con los datos de campo de PageSpeed Insights o Search Console cuando haya volumen suficiente.

Un resultado de laboratorio es útil para reproducir el problema, pero no sustituye lo que experimentan tus visitantes. Si no hay datos de campo para una URL, evita presentar una puntuación aislada como si describiera a todos los usuarios.

## Qué suele merecer una revisión técnica

- **JavaScript que bloquea:** scripts de terceros o tareas largas pueden retrasar la respuesta al toque.

- **Interfaz demasiado pesada:** menús, filtros o formularios con demasiado trabajo de renderizado pueden tardar en actualizarse.

- **Falta de feedback:** una acción que tarda debe mostrar pronto que se ha recibido, especialmente al enviar datos.

La solución depende de la causa. A veces basta con cargar un script más tarde; otras hay que simplificar una interacción. No conviene eliminar medición o consentimiento para ganar velocidad aparente: deben seguir funcionando correctamente.

## Evalúa la mejora en dos planos

Comprueba que la interacción sea más rápida en móvil y que no haya errores nuevos. Después mira si cambia el avance por el recorrido: aperturas del formulario, intentos de envío y solicitudes recibidas. Una mejora de INP no demuestra por sí sola que haya causado más conversiones, pero elimina una fricción que el usuario sí percibe.

Si el problema se concentra en una página concreta, puede abordarse dentro de una [mejora de web o landing](https://aripa.es/servicios#optimizacion-landing) sin rediseñar todo el sitio.

**Fuente técnica:** [web.dev: Interaction to Next Paint](https://web.dev/articles/inp) y su guía para [optimizar INP](https://web.dev/articles/optimize-inp).

HABLEMOS DE TU PROYECTO

## ¿Quieres que tu web aporte más al negocio?

Cuéntanos qué quieres mejorar. Revisaremos tu solicitud y te propondremos un siguiente paso si podemos ayudarte.

[Ver UX y comportamiento](https://aripa.es/servicios#ux)

[Solicitar análisis](https://aripa.es/#contacto)
