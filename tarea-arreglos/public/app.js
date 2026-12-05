// app.js - Frontend: toma los datos, los envia al backend y muestra el resultado

// Convierte "1, 2 3" en [1, 2, 3]. Si algo no es numero, devuelve null.
function leerNumeros(texto) {
  const partes = texto.split(/[\s,;]+/).filter((p) => p !== '');
  const numeros = partes.map(Number);
  if (numeros.some((n) => Number.isNaN(n))) return null;
  return numeros;
}

// Cada funcion convierte la respuesta del backend en un mensaje legible
const formatos = {
  1: (r) => `Valores mayores o iguales a 50: ${r.contador}`,
  2: (r) => `Total acumulado: ${r.total}`,
  3: (r) => `Mayor: ${r.mayor} (posicion ${r.posMayor}) | Menor: ${r.menor} (posicion ${r.posMenor})`,
  4: (r) => (r.encontrado ? `El codigo existe y esta en la posicion ${r.posicion}` : 'El codigo no aparece en el arreglo'),
  5: (r) => {
    const lista = r.posiciones.join(', ');
    return r.hayEmpate
      ? `Puntaje mas alto: ${r.maximo}. Empate entre las posiciones: ${lista}`
      : `Puntaje mas alto: ${r.maximo}. Ganador en la posicion: ${lista}`;
  },
};

function mostrar(caja, mensaje, tipo) {
  caja.textContent = mensaje;
  caja.className = `resultado ${tipo}`;
}

document.querySelectorAll('.card').forEach((card) => {
  const id = card.dataset.ejercicio;
  const cantidad = Number(card.dataset.cantidad);
  const boton = card.querySelector('button');
  const caja = card.querySelector('.resultado');
  const inputValores = card.querySelector('.valores') || card.querySelector('input');
  const inputBuscado = card.querySelector('.buscado');

  boton.addEventListener('click', async () => {
    const valores = leerNumeros(inputValores.value);
    if (valores === null || valores.length !== cantidad) {
      return mostrar(caja, `Escribe exactamente ${cantidad} numeros validos`, 'error');
    }

    const cuerpo = { valores };
    if (inputBuscado) {
      const buscado = Number(inputBuscado.value);
      if (inputBuscado.value.trim() === '' || Number.isNaN(buscado)) {
        return mostrar(caja, 'Escribe un codigo a buscar valido', 'error');
      }
      cuerpo.buscado = buscado;
    }

    try {
      const respuesta = await fetch(`/api/ejercicio/${id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cuerpo),
      });
      const datos = await respuesta.json();
      if (!respuesta.ok) return mostrar(caja, datos.error, 'error');
      mostrar(caja, formatos[id](datos), 'ok');
    } catch (e) {
      mostrar(caja, 'No se pudo conectar con el servidor. Esta encendido?', 'error');
    }
  });
});
