const readLine = require("readline-sync");

let contador = 0;

let input = readLine.question("Introduce una frase: ");

contador = contarVocales(input);

console.log("La cantidad de vocales es: " + contador);

function contarVocales(cadena){

    let contadorVocales = 0;

    for (let i = 0; i < cadena.length; i++) {
        const letra = cadena.charAt(i).toLowerCase();
        if (letra === "a" || letra === "e" || letra === "i" || letra === "o" || letra === "u") {
            contadorVocales++;
        }
    }
    return contadorVocales;
}



