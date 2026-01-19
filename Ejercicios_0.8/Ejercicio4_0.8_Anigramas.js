const readLine= require("readline-sync");
let palabra1 = readLine.question("Introduce la primera palabra: ");
let palabra2 = readLine.question("Introduce la segunda palabra: ");

if (sonAnigramas(palabra1, palabra2)) {
    console.log(`Las palabras son anigramas.`);
} else {
    console.log(`Las palabras no son anigramas.`);
}

function sonAnigramas(palabra1, palabra2) {
 
    let mapaFrecuencias1 = obtenerFrecuencias(palabra1);
    let mapaFrecuencias2 = obtenerFrecuencias(palabra2);
    if (mapaFrecuencias1.size !== mapaFrecuencias2.size) {  
        return false;
    }

    for (let [caracter, frecuencia] of mapaFrecuencias1) {
        if (mapaFrecuencias2.get(caracter) !== frecuencia) {
            return false;
        }
    }

    return true;

}

function obtenerFrecuencias(palabra) {
    
    let mapaFrecuencias = new Map();
    for (let caracter of palabra.toLowerCase()) {
        if (mapaFrecuencias.has(caracter)) {
            mapaFrecuencias.set(caracter, mapaFrecuencias.get(caracter) + 1);
        }       
        else {
            mapaFrecuencias.set(caracter, 1);
        }

    }

    return mapaFrecuencias;
}