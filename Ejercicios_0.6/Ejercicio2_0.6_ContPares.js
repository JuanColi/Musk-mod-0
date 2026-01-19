const readLine = require("readline-sync");

let array = [];

for (let i = 0; i < 3; i++) {
    let num;
    let esValido = false;

    while (!esValido) {
        const input = readLine.question("Introduce un numero: ");
        num = parseInt(input);

        if (esNumero(num)) {
            esValido = true;
        } else {
            console.log("El valor introducido no es un numero. Inténtalo de nuevo.");
        }
    }

    array.push(num);
}

let cantidadPares = contarPares(array);
console.log("La cantidad de números pares introducidos es: " + cantidadPares);

function esNumero(valor) {
    return !isNaN(valor);
}

function contarPares(array) {
    let contador = 0;
    for (let i = 0; i < array.length; i++) {
        if (array[i] % 2 === 0) {
            contador++;
        }
    }
    return contador;
}