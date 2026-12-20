// Barajeo Fisher–Yates: cada orden de las 52 cartas tiene la misma probabilidad.
// No modifica el arreglo que recibe.
export function barajar(cartas, random = Math.random) {
    const resultado = [...cartas];
    for (let i = resultado.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [resultado[i], resultado[j]] = [resultado[j], resultado[i]];
    }
    return resultado;
}

// Nombre que escribió el jugador en el prompt: null si canceló.
// Devuelve null para dejar el nombre que ya tenía.
export function limpiarNombre(texto) {
    if (texto === null || texto === undefined) return null;
    const limpio = String(texto).trim().substring(0, 16);
    return limpio || null;
}
