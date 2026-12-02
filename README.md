# Clasificar mensajes de clientes con n8n

Un flujo de automatización pequeño: recibe el texto de un mensaje de cliente (por ejemplo, «Soy Marta, quiero mesa el viernes a las 21:00 para 4 personas»), **extrae los datos** (nombre, día, hora, personas) y responde si ya están todos o qué falta por preguntar.

Es la base de cualquier automatización de reservas o citas: primero entender el mensaje, después decidir qué hacer.

## Cómo funciona

```
Webhook (POST) ─▶ Extraer datos (código) ─▶ ¿Datos completos? ─ sí ─▶ Responde "listo"
                                                              └ no ─▶ Responde "faltan datos" + lista
```

No usa servicios externos, claves ni datos personales. La lógica de extracción es un código sencillo con reglas, **sin IA**.

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `flujo-n8n.json` | El flujo, listo para importar en n8n. |
| `extraer-datos.js` | La lógica de extracción, separada para poder probarla. |
| `generar_flujo.py` | Crea `flujo-n8n.json` a partir de `extraer-datos.js` (así hay una sola fuente de la lógica). |
| `prueba.js`, `prueba-flujo.js` | Pruebas. |

## Probar la lógica (sin n8n)

Necesitas Node.js 18 o superior.

```bash
node prueba.js
node prueba-flujo.js
```

La segunda prueba ejecuta el código tal como está dentro del flujo y comprueba que las conexiones apuntan a nodos que existen.

## Usarlo en n8n

1. En n8n: **Workflows ▸ Import from File** y elige `flujo-n8n.json`.
2. Pulsa **Execute workflow** para escuchar en la URL de prueba del webhook.
3. Envía un mensaje de prueba (cambia la URL por la que te muestre n8n):

```bash
curl -X POST "https://TU-N8N/webhook-test/clasificar-mensaje" \
  -H "Content-Type: application/json" \
  -d '{"mensaje": "Soy Marta, quiero mesa el viernes a las 21:00 para 4 personas"}'
```

Respuesta esperada cuando está todo:

```json
{"estado":"listo","datos":{"nombre":"Marta","dia":"viernes","hora":"21:00","personas":"4","faltan":[],"completo":true}}
```

Si falta algo, `estado` es `faltan_datos` y `faltan` lista lo que hay que preguntar.

> **Estado:** la lógica y la estructura del flujo están probadas con las pruebas de arriba. **Todavía no he importado el archivo en una instancia real de n8n**, así que puede que algún ajuste menor dependa de tu versión de n8n.

## Siguientes pasos posibles

- Conectar la rama «listo» con Google Calendar o un aviso por correo o WhatsApp.
- En la rama «faltan datos», responder pidiendo exactamente lo que falta.
- Sustituir las reglas por un modelo de lenguaje para entender mensajes más libres.

## Límites

- Entiende frases típicas en español («el viernes a las 21:00 para 4 personas»), no cualquier redacción.
- No distingue fechas concretas (solo día de la semana, «hoy» y «mañana»).

## Autora

Hecho por [Tamara López](https://tamaralopezperez.com): webs, posicionamiento y automatizaciones para autónomos y pequeños negocios.
