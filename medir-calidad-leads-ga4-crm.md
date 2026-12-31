Fuente HTML canónica: https://aripa.es/medir-calidad-leads-ga4-crm

[Analítica y medición](https://aripa.es/recursos#analitica-medicion)

# Cómo medir la calidad de los leads con GA4 y el CRM

Un envío confirmado no es lo mismo que una oportunidad. Usa GA4 para entender de dónde llega la actividad que puedes medir y el CRM para saber qué consultas encajan y acaban en venta.

[Aripa](https://aripa.es/sobre-aripa)  Diciembre de 2026  Lectura estratégica  4 min de lectura

## Empieza por acordar qué cuenta como un buen contacto

Define un criterio que tu equipo pueda aplicar de forma consistente. Por ejemplo: el servicio solicitado existe, la zona está cubierta y la consulta tiene información suficiente para avanzar. Mantén estados separados: recibido, válido, cualificado y ganado. Registra el motivo si no encaja: fuera de zona, servicio no ofrecido, duplicado o spam.

## Separa la captación de la calificación

- **Web:** registra `generate_lead` cuando tu sistema confirme la recepción, no cuando alguien pulse Enviar. Una pulsación es un intento, no un contacto.

- **CRM:** guarda la fuente y la landing cuando tengas base para hacerlo y puedas recogerlas, junto con el estado comercial. Usa el CRM como referencia del contacto recibido y su resultado.

- **Informe:** compara por semana o mes las solicitudes, los contactos cualificados y las ventas. Deja una categoría «fuente desconocida» en vez de reasignarla a tráfico directo.

Si integras etapas posteriores en GA4, consulta los [eventos recomendados de Google](https://developers.google.com/analytics/devguides/collection/ga4/reference/events) y valida primero si los necesitas. No envíes correos, teléfonos, nombres ni otros datos identificativos a GA4; comprueba también que no se cuelen en URLs, campos del formulario o parámetros de evento. Consulta las [recomendaciones de privacidad de Google Analytics](https://support.google.com/analytics/answer/6366371?hl=es).

## Un ejemplo: más formularios no siempre es mejor

**Ejemplo ilustrativo:** una campaña trae 20 solicitudes y 4 cualificadas. Otra trae 12 y 6 cualificadas. La primera gana en volumen; la segunda tiene mejor tasa de cualificación (50 % frente al 20 %). Antes de mover presupuesto, compara coste por contacto cualificado, ventas y tamaño de la muestra.

## Qué mirar antes de fiarte del informe

Comprueba que no hay envíos duplicados, que el equipo usa los mismos estados y que el periodo da tiempo a cerrar las consultas. Consentimiento, bloqueadores y diferencias de atribución pueden hacer que GA4 y el CRM no cuadren. No fuerces que ambos números coincidan: documenta qué mide cada uno y toma la decisión con esa diferencia a la vista.

Para revisar el origen de la diferencia, consulta [por qué pueden faltar contactos en GA4](https://aripa.es/ga4-consentimiento-leads). Si la fricción está antes del envío, empieza por el [diseño del formulario de contacto](https://aripa.es/formulario-contacto-pymes).

Si el teléfono es otro canal de entrada, revisa [cómo medir los clics para llamar en GA4 y distinguirlos de las llamadas reales](https://aripa.es/medir-llamadas-web-ga4).

HABLEMOS DE TU PROYECTO

## ¿Quieres que tu web aporte más al negocio?

Cuéntanos qué quieres mejorar. Revisaremos tu solicitud y te propondremos un siguiente paso si podemos ayudarte.

[Ver auditoría de medición](https://aripa.es/servicios#auditoria-medicion)

[Solicitar análisis](https://aripa.es/#contacto)
