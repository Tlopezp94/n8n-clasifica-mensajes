// Lógica del nodo "Code" de n8n (modo: Run Once for Each Item).
// Lee el texto de un mensaje de cliente y saca nombre, día, hora y personas.
// Se mantiene en un archivo aparte para poder probarla fuera de n8n.
function extraerDatos(texto) {
  const dias = ['lunes', 'martes', 'miércoles', 'miercoles', 'jueves', 'viernes',
    'sábado', 'sabado', 'domingo', 'hoy', 'mañana'];
  const bajo = String(texto || '').toLowerCase();
  const r = {};
  const nom = String(texto || '').match(/(?:[Ss]oy|[Mm]e llamo)\s+([A-ZÁÉÍÓÚÑ][\wáéíóúñ]+)/);
  if (nom) r.nombre = nom[1];
  r.dia = dias.find((d) => bajo.includes(d));
  const hm = bajo.match(/a las\s+(\d{1,2})(?:[:.h](\d{2}))?|(\d{1,2})[:.](\d{2})|\b(\d{1,2})\s*h\b/);
  if (hm) {
    const hh = hm[1] || hm[3] || hm[5];
    const mm = hm[2] || hm[4] || '00';
    if (Number(hh) < 24 && Number(mm) < 60) r.hora = ('0' + hh).slice(-2) + ':' + mm;
  }
  const p = bajo.match(/(\d+)\s*(?:personas|comensales|pax)|para\s+(\d+)\b(?!\s*[:h.])/);
  if (p) r.personas = p[1] || p[2];
  const faltan = ['nombre', 'dia', 'hora', 'personas'].filter((k) => !r[k]);
  return { ...r, faltan, completo: faltan.length === 0 };
}

module.exports = { extraerDatos };
