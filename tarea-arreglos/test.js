// Pruebas rapidas de la logica: npm test
const assert = require('assert');
const L = require('./logica');

assert.deepStrictEqual(L.contarAprobatorios([50, 49, 80, 10, 100, 51]), { contador: 4 });
assert.deepStrictEqual(L.sumaTotal([10, 20, 30, 40, 50]), { total: 150 });
assert.deepStrictEqual(L.mayorMenor([5, 9, -3, 7, 9, 1, 0]), { mayor: 9, posMayor: 2, menor: -3, posMenor: 3 });
assert.deepStrictEqual(L.buscarCodigo([101, 102, 103, 104, 105, 106], 104), { encontrado: true, posicion: 4 });
assert.deepStrictEqual(L.buscarCodigo([101, 102, 103, 104, 105, 106], 999), { encontrado: false, posicion: 0 });
assert.deepStrictEqual(L.empatesPrimerLugar([10, 25, 25, 8, 25]), { maximo: 25, posiciones: [2, 3, 5], hayEmpate: true });

console.log('Todas las pruebas pasaron');
