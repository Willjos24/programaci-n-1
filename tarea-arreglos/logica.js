// logica.js
// Aqui esta la logica de los 5 ejercicios (equivalente a los algoritmos de PSeInt).
// OJO: en PSeInt las posiciones empiezan en 1. En JavaScript el indice empieza en 0,
// por eso al mostrar la posicion usamos (i + 1).

// Ejercicio 1: contar valores >= 50  (CONTADOR)
function contarAprobatorios(puntajes) {
  let contador = 0;
  for (let i = 0; i < puntajes.length; i++) {
    if (puntajes[i] >= 50) {
      contador++;
    }
  }
  return { contador };
}

// Ejercicio 2: suma total (ACUMULADOR)
function sumaTotal(ventas) {
  let total = 0;
  for (let i = 0; i < ventas.length; i++) {
    total = total + ventas[i];
  }
  return { total };
}

// Ejercicio 3: mayor y menor con su posicion
function mayorMenor(numeros) {
  let mayor = numeros[0];
  let menor = numeros[0];
  let posMayor = 1;
  let posMenor = 1;

  for (let i = 1; i < numeros.length; i++) {
    if (numeros[i] > mayor) {
      mayor = numeros[i];
      posMayor = i + 1;
    }
    if (numeros[i] < menor) {
      menor = numeros[i];
      posMenor = i + 1;
    }
  }
  return { mayor, posMayor, menor, posMenor };
}

// Ejercicio 4: buscar un codigo (BANDERA)
function buscarCodigo(codigos, buscado) {
  let encontrado = false;
  let posicion = 0;

  for (let i = 0; i < codigos.length; i++) {
    if (codigos[i] === buscado) {
      encontrado = true;
      posicion = i + 1;
    }
  }
  return { encontrado, posicion };
}

// Ejercicio 5: empates en el primer lugar (dos recorridos)
function empatesPrimerLugar(votos) {
  // Recorrido 1: encontrar el maximo
  let maximo = votos[0];
  for (let i = 1; i < votos.length; i++) {
    if (votos[i] > maximo) {
      maximo = votos[i];
    }
  }

  // Recorrido 2: guardar TODAS las posiciones que igualan el maximo
  const posiciones = [];
  for (let i = 0; i < votos.length; i++) {
    if (votos[i] === maximo) {
      posiciones.push(i + 1);
    }
  }
  return { maximo, posiciones, hayEmpate: posiciones.length > 1 };
}

module.exports = {
  contarAprobatorios,
  sumaTotal,
  mayorMenor,
  buscarCodigo,
  empatesPrimerLugar,
};
