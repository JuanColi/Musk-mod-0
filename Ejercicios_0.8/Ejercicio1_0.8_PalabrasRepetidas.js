const readLine = require("readline-sync");

let input = readLine.question("Introduce un texto: ");

let texto = new Map();
texto = anyadirPalabras(input);
let repetidas = contarPalabrasRepetidas(texto);
imprimirPalabrasRepetidas(repetidas);

function anyadirPalabras(frase) {
    let palabras = frase
        .toLowerCase()
        .replace(/[.,;]/g, '')
        .split(/\s+/);

    let mapaPalabras = new Map();

    for (let palabra of palabras) {
        if (mapaPalabras.has(palabra)) {
            mapaPalabras.set(palabra, mapaPalabras.get(palabra) + 1);
        } else {
            mapaPalabras.set(palabra, 1);
        }
    }

    return mapaPalabras;
}

function contarPalabrasRepetidas(mapa) {
    let repetidas = new Map();

    for (let [palabra, contador] of mapa) {
        if (contador > 1) {
            repetidas.set(palabra, contador);
        }
    }

    return repetidas;
}

function imprimirPalabrasRepetidas(mapaPalabras) {
    if (mapaPalabras.size === 0) {
        console.log("No hay palabras repetidas");
        return;
    }

    let resultado = [];
    for (let palabra of mapaPalabras.keys()) {
        resultado.push(palabra);
    }

    console.log("Se repiten las siguientes palabras:", resultado.join(", "));
}
