"""Genera flujo-n8n.json a partir de extraer-datos.js (una sola fuente de la lógica)."""
import json
import re
from pathlib import Path

aqui = Path(__file__).parent
codigo = (aqui / "extraer-datos.js").read_text(encoding="utf-8")
codigo = re.sub(r"\nmodule\.exports.*\n?", "\n", codigo).strip()
codigo += "\n\nconst mensaje = $input.item.json.body?.mensaje ?? '';\nreturn { json: extraerDatos(mensaje) };\n"

flujo = {
    "name": "Clasificar mensaje de cliente",
    "nodes": [
        {"parameters": {"httpMethod": "POST", "path": "clasificar-mensaje",
                        "responseMode": "responseNode", "options": {}},
         "name": "Mensaje recibido", "type": "n8n-nodes-base.webhook", "typeVersion": 2,
         "position": [0, 0], "webhookId": "clasificar-mensaje"},
        {"parameters": {"mode": "runOnceForEachItem", "jsCode": codigo},
         "name": "Extraer datos", "type": "n8n-nodes-base.code", "typeVersion": 2,
         "position": [240, 0]},
        {"parameters": {"conditions": {
            "options": {"caseSensitive": True, "leftValue": "", "typeValidation": "strict"},
            "conditions": [{"id": "datos-completos", "leftValue": "={{ $json.completo }}",
                            "rightValue": True,
                            "operator": {"type": "boolean", "operation": "true", "singleValue": True}}],
            "combinator": "and"}, "options": {}},
         "name": "¿Datos completos?", "type": "n8n-nodes-base.if", "typeVersion": 2,
         "position": [480, 0]},
        {"parameters": {"respondWith": "json",
                        "responseBody": "={{ JSON.stringify({ estado: 'listo', datos: $json }) }}",
                        "options": {}},
         "name": "Responder: todo listo", "type": "n8n-nodes-base.respondToWebhook",
         "typeVersion": 1.1, "position": [720, -80]},
        {"parameters": {"respondWith": "json",
                        "responseBody": "={{ JSON.stringify({ estado: 'faltan_datos', faltan: $json.faltan, datos: $json }) }}",
                        "options": {}},
         "name": "Responder: faltan datos", "type": "n8n-nodes-base.respondToWebhook",
         "typeVersion": 1.1, "position": [720, 80]},
    ],
    "connections": {
        "Mensaje recibido": {"main": [[{"node": "Extraer datos", "type": "main", "index": 0}]]},
        "Extraer datos": {"main": [[{"node": "¿Datos completos?", "type": "main", "index": 0}]]},
        "¿Datos completos?": {"main": [
            [{"node": "Responder: todo listo", "type": "main", "index": 0}],
            [{"node": "Responder: faltan datos", "type": "main", "index": 0}]]},
    },
    "settings": {"executionOrder": "v1"},
}
(aqui / "flujo-n8n.json").write_text(json.dumps(flujo, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print("flujo-n8n.json generado")
