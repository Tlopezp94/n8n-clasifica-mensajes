// Comprueba que el código incrustado en flujo-n8n.json se ejecuta como lo haría el nodo Code de n8n.
const assert = require('node:assert');
const flujo = require('./flujo-n8n.json');
const nodo = flujo.nodes.find((n) => n.name === 'Extraer datos');
const ejecutar = new Function('$input', nodo.parameters.jsCode);

let r = ejecutar({ item: { json: { body: { mensaje: 'Soy Pablo, quiero mesa el jueves a las 20:30 para 2 personas' } } } });
assert.deepStrictEqual(r.json, { nombre: 'Pablo', dia: 'jueves', hora: '20:30', personas: '2', faltan: [], completo: true });
r = ejecutar({ item: { json: {} } });
assert.strictEqual(r.json.completo, false);

// Las conexiones apuntan a nodos que existen.
const nombres = new Set(flujo.nodes.map((n) => n.name));
for (const [origen, c] of Object.entries(flujo.connections)) {
  assert.ok(nombres.has(origen));
  for (const salida of c.main) for (const d of salida) assert.ok(nombres.has(d.node), d.node);
}
assert.ok(!/require\(|module\.exports/.test(nodo.parameters.jsCode));
console.log('El flujo es coherente y su código se ejecuta');
