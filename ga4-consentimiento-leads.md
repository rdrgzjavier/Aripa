Fuente HTML canónica: https://aripa.es/ga4-consentimiento-leads

[Analítica y medición](https://aripa.es/recursos#analitica-medicion)

# GA4 y consentimiento: por qué faltan contactos en tus informes

Si recibes consultas en el correo o el CRM, pero GA4 muestra menos, no concluyas enseguida que el formulario mide mal.

[Aripa](https://aripa.es/sobre-aripa/)  Publicado el 4 de octubre de 2026  Lectura estratégica  2 min de lectura

## Hay más de una cifra de «leads»

El formulario puede enviar una solicitud y, a la vez, no registrarla en Analytics si la persona no ha dado consentimiento para esa medición. También puede pasar lo contrario: que se cuente un clic en «Enviar» aunque el servidor haya rechazado el mensaje. Por eso conviene separar tres hechos: intento de envío, recepción correcta y registro analítico.

Google recomienda el evento [generate_lead](https://developers.google.com/analytics/devguides/collection/ga4/reference/events) para el momento en que se genera un lead. En una web con formulario, debería corresponder a una confirmación de recepción, no a la pulsación del botón. Un evento de intento puede servir para investigar abandonos, pero no debería confundirse con una solicitud recibida.

## Revisa el recorrido completo

- **Entrega:** confirma que la solicitud llega al correo o CRM una sola vez y que los errores se muestran al usuario.

- **Eventos:** comprueba que el inicio, el intento y el éxito no se disparan dos veces ni en el momento equivocado.

- **Consentimiento:** verifica que el estado inicial y sus cambios llegan a las etiquetas como corresponde.

- **Informes:** compara periodos y fuentes equivalentes; un panel puede aplicar filtros o condiciones distintas.

El objetivo no es buscar una forma de medir a quien ha rechazado las cookies. Es interpretar bien qué parte de la actividad observas y qué parte no. La [documentación de Google sobre modelos de comportamiento](https://support.google.com/analytics/answer/11161109?hl=es) explica que la modelización depende de requisitos y volumen suficientes; no todas las propiedades tendrán datos modelados.

## Un cuadro de mando que permita decidir

Para gestionar la captación, usa el CRM o la bandeja de entrada como referencia de solicitudes efectivamente recibidas. En GA4 mira tendencias de canales, páginas y eventos, entendiendo sus límites. Si ambos sistemas divergen mucho, investiga antes de aumentar inversión en una campaña o descartar una landing.

La pregunta útil no es «¿cómo hago que todo cuadre al céntimo?», sino «¿qué datos son fiables para decidir dónde mejorar?». Una [auditoría de medición](https://aripa.es/servicios#auditoria-medicion) puede empezar por el formulario y continuar por la calidad de los eventos y el consentimiento, sin cambiar por cambiar toda la configuración.

**Fuentes técnicas:** [eventos recomendados de GA4](https://developers.google.com/analytics/devguides/collection/ga4/reference/events) y [verificación de los ajustes de consentimiento](https://support.google.com/analytics/answer/14275483?hl=es) de Google.

Si tu web recibe consultas por teléfono, consulta [cómo medir los clics para llamar sin confundirlos con llamadas atendidas](https://aripa.es/medir-llamadas-web-ga4).

HABLEMOS DE TU PROYECTO

## ¿Quieres que tu web aporte más al negocio?

Cuéntanos qué quieres mejorar. Revisaremos tu solicitud y te propondremos un siguiente paso si podemos ayudarte.

[Ver auditoría de medición](https://aripa.es/servicios#auditoria-medicion)

[Solicitar análisis](https://aripa.es/#contacto)
