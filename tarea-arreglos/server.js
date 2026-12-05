// server.js - Backend con Express
const express = require('express');
const path = require('path');
const L = require('./logica');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public'))); // sirve el frontend

// Cada ejercicio: cuantos valores necesita y que funcion ejecuta
const ejercicios = {
  1: { cantidad: 6, ejecutar: (v) => L.contarAprobatorios(v) },
  2: { cantidad: 5, ejecutar: (v) => L.sumaTotal(v) },
  3: { cantidad: 7, ejecutar: (v) => L.mayorMenor(v), enteros: true },
  4: { cantidad: 6, ejecutar: (v, b) => L.buscarCodigo(v, b), enteros: true },
  5: { cantidad: 5, ejecutar: (v) => L.empatesPrimerLugar(v), enteros: true },
};

app.post('/api/ejercicio/:id', (req, res) => {
  const ej = ejercicios[req.params.id];
  if (!ej) return res.status(404).json({ error: 'Ejercicio no existe' });

  const { valores, buscado } = req.body;

  if (!Array.isArray(valores) || valores.length !== ej.cantidad) {
    return res.status(400).json({ error: `Debes enviar exactamente ${ej.cantidad} valores` });
  }
  const validos = valores.every(
    (n) => typeof n === 'number' && Number.isFinite(n) && (!ej.enteros || Number.isInteger(n))
  );
  if (!validos) {
    return res.status(400).json({ error: ej.enteros ? 'Todos los valores deben ser numeros enteros' : 'Todos los valores deben ser numeros' });
  }

  if (req.params.id === '4' && !Number.isInteger(buscado)) {
    return res.status(400).json({ error: 'Debes enviar un codigo a buscar (numero entero)' });
  }

  res.json(ej.ejecutar(valores, buscado));
});

app.listen(PORT, () => {
  console.log(`Servidor listo en http://localhost:${PORT}`);
});
