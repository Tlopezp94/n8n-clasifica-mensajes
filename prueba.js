const assert = require('node:assert');
const { extraerDatos } = require('./extraer-datos.js');

let r = extraerDatos('Hola, soy Marta. Quería reservar mesa el viernes a las 21:00 para 4 personas.');
assert.deepStrictEqual(r, { nombre: 'Marta', dia: 'viernes', hora: '21:00', personas: '4', faltan: [], completo: true });

r = extraerDatos('Buenas, necesito cita mañana a las 10h para 2 personas');
assert.strictEqual(r.dia, 'mañana'); assert.strictEqual(r.hora, '10:00'); assert.strictEqual(r.personas, '2');
assert.deepStrictEqual(r.faltan, ['nombre']); assert.strictEqual(r.completo, false);

r = extraerDatos('Hola, quiero reservar para el sábado');
assert.strictEqual(r.dia, 'sábado'); assert.deepStrictEqual(r.faltan, ['nombre', 'hora', 'personas']);

r = extraerDatos('');
assert.strictEqual(r.completo, false);
r = extraerDatos(undefined);
assert.strictEqual(r.completo, false);
console.log('Todas las pruebas pasan');

r = extraerDatos('Soy Pablo, quiero mesa el jueves a las 20:30 para 2 personas');
assert.strictEqual(r.nombre, 'Pablo'); assert.strictEqual(r.completo, true);
r = extraerDatos('Me llamo Ana y quiero cita hoy a las 9h para 1 persona');
assert.strictEqual(r.nombre, 'Ana');
console.log('Pruebas de mayúsculas: OK');
