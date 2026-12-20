import { test } from 'node:test';
import assert from 'node:assert/strict';
import { barajar, limpiarNombre } from '../src/js/baraja.js';

const mazo = Array.from({ length: 52 }, (_, i) => i);

test('barajar conserva las 52 cartas y no toca el original', () => {
    const copia = [...mazo];
    const resultado = barajar(mazo);
    assert.deepEqual(mazo, copia);
    assert.equal(new Set(resultado).size, 52);
    assert.deepEqual([...resultado].sort((a, b) => a - b), mazo);
});

test('cada carta sale primera y última con frecuencia pareja', () => {
    const N = 52000;
    const primeras = new Array(52).fill(0);
    const ultimas = new Array(52).fill(0);
    for (let t = 0; t < N; t++) {
        const r = barajar(mazo);
        primeras[r[0]]++;
        ultimas[r[51]]++;
    }
    // esperado 1000 por carta; con 52 000 barajeos, ±200 es más de 6 desviaciones
    for (const cuenta of [...primeras, ...ultimas]) {
        assert.ok(cuenta > 800 && cuenta < 1200, `cuenta fuera de rango: ${cuenta}`);
    }
});

test('limpiarNombre: cancelar o dejar vacío conserva el nombre anterior', () => {
    assert.equal(limpiarNombre(null), null);
    assert.equal(limpiarNombre('   '), null);
    assert.equal(limpiarNombre('  Enrique  '), 'Enrique');
    assert.equal(limpiarNombre('Un nombre muy largo de verdad'), 'Un nombre muy la');
});
