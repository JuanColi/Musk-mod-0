const readLine = require('readline-sync');
let input = readLine.question("Introduce un texto: ");
let mapaFrecuencias = frecuenciaCaracteres(input);

console.log("Mapa de frecuencias:");
console.log(mapaFrecuencias);

function frecuenciaCaracteres(cadena) {
    let mapa = new Map();

    for (let caracter of cadena.toLowerCase()) {
        if (mapa.has(caracter)) {
            mapa.set(caracter, mapa.get(caracter) + 1);
        } else {
            mapa.set(caracter, 1);
        }
    }

    return mapa;
}
