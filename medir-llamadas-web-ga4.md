Fuente HTML canónica: https://aripa.es/medir-llamadas-web-ga4

[Analítica y medición](https://aripa.es/recursos#analitica-medicion)

# Cómo medir las llamadas que genera tu web sin confundir clics con clientes

Distingue los clics en el teléfono de tu web de las llamadas atendidas y de las consultas que pueden acabar en una cita o presupuesto.

[Aripa](https://aripa.es/sobre-aripa)  Diciembre de 2026  Lectura estratégica  4 min de lectura

Si alguien toca «Llamar» en tu web y cancela antes de marcar, Google Analytics puede contar el clic. En el negocio, sin embargo, no suena el teléfono. Esta diferencia importa cuando usas el informe para decidir cuánto invertir en publicidad, qué página mejorar o si necesitas atender más llamadas en ciertas franjas.

La forma más útil de empezar es separar tres datos: **clics para llamar, llamadas atendidas y oportunidades comerciales**. Puedes medir el primero en la web. Para conocer los otros dos necesitas información de la centralita o del equipo que atiende.

## Qué puedes saber con cada dato

| Dato | Qué te cuenta | Dónde mirarlo |
| --- | --- | --- |
| Clic para llamar | Alguien pulsó un enlace telefónico de la web. | GA4 |
| Llamada atendida | Alguien llamó y el equipo respondió. | Centralita o registro de llamadas |
| Oportunidad | La consulta encajaba con tu servicio y daba pie a una cita o presupuesto. | CRM o registro comercial |

Por ejemplo, un cliente puede ver tu número en el ordenador y marcarlo en el móvil. La llamada existe, pero nunca hubo un clic que GA4 pudiera contar. Y, al revés, una persona puede tocar dos veces el botón sin llegar a llamar. Por eso, comparar los clics de GA4 con **todas** las llamadas del negocio no te da una tasa fiable de clic a llamada.

## Cómo medir el botón «Llamar» con Google Tag Manager

- **Identifica los enlaces.** Revisa cabecera, pie, páginas de servicio y botón fijo en móvil. Comprueba que sean enlaces telefónicos con `tel:` y que de verdad abran el marcador.

- **Crea un evento con nombre explícito.** En Google Tag Manager, configura un activador de tipo «Solo enlaces» con «Click URL empieza por `tel:`». Envíalo a GA4 como `phone_click`. Si el botón no es un enlace HTML, adapta el disparo al componente. [Activadores de clic de Google Tag Manager](https://support.google.com/tagmanager/answer/7679320?hl=es-419).

- **Distingue ubicación y servicio sin enviar datos personales.** Usa valores cortos como `cta_location=header` o `cta_location=sticky_mobile`. No envíes el enlace telefónico completo, nombres, teléfonos de clientes ni campos de formulario. Aplica la configuración de consentimiento que tenga tu web. [Guía de privacidad de Google Analytics](https://support.google.com/analytics/answer/6366371/?hl=es).

- **Prueba antes de publicar la etiqueta.** En Tag Assistant y DebugView, verifica que llega un solo evento por toque, que el marcador sigue abriéndose y que el comportamiento respeta el consentimiento. Si ya tenías una etiqueta para medir ese botón, evita duplicarla. [Configuración y prueba de eventos de GA4](https://support.google.com/tagmanager/answer/13034206).

En el informe, muestra **sesiones con algún clic para llamar** además del recuento de eventos: así un doble toque no vale como dos sesiones interesadas. Y mantén el nombre «clic para llamar» aunque decidas marcarlo como evento clave. Sigue siendo una señal de intención.

## Cuándo merece la pena medir la llamada real

Si el teléfono es tu principal vía de captación, añade al registro comercial un resultado sencillo: consulta nueva, cliente actual, fuera de cobertura o cita/presupuesto. Si no puedes vincular una llamada a una sesión, mantén las dos fuentes separadas y usa sus tendencias como pistas, no como prueba de atribución.

Si inviertes en Google Ads, su [seguimiento de llamadas desde el sitio web](https://support.google.com/google-ads/answer/6095883?hl=es) puede servir para distinguir determinadas llamadas procedentes de anuncios mediante un número de desvío, cuando la configuración y el mercado lo permiten. No sustituye a la clasificación comercial ni mide automáticamente todas las llamadas de la web.

**Ejemplo ilustrativo.** Una empresa de climatización registra 60 sesiones con clic para llamar y 18 llamadas perdidas esa semana. No puede concluir que esas 18 proceden de las 60 sesiones. Sí puede comprobar si se concentran al mediodía: si ocurre, probar un aviso con el horario real y ofrecer que el equipo devuelva la llamada. En las siguientes semanas, miraría si disminuyen las llamadas perdidas en esa franja y si aumentan las citas, no solo si cambia el número de clics.

Si también recibes consultas por formulario, consulta [cómo medir la calidad de los leads con GA4 y el CRM](https://aripa.es/medir-calidad-leads-ga4-crm) y [por qué pueden faltar contactos en GA4](https://aripa.es/ga4-consentimiento-leads).

HABLEMOS DE TU PROYECTO

## ¿No sabes cuántas consultas útiles genera tu web?

En [Aripa](https://aripa.es/servicios) podemos ayudarte a medir los contactos que llegan por teléfono y formulario, y a decidir qué vale la pena mejorar primero.

[Ver auditoría de medición](https://aripa.es/servicios#auditoria-medicion)

[Solicitar análisis](https://aripa.es/#contacto)
