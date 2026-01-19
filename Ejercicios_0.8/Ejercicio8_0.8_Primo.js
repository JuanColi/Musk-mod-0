const readline = require("readline-sync");

readline.question("Introduzca un numero para saber si es primo o no: ");
let numero = parseInt(readline.question());
numero=comprobarNumero(numero);
esPrimo(numero);

function comprobarNumero(numero) {
    while (isNaN(numero) || numero < 1) {
        console.log("Entrada no valida. Por favor, introduzca un numero entero positivo.");
        numero = parseInt(readline.question("Introduzca un numero para saber si es primo o no: "));
    }
    return numero;
}

function esPrimo(numero) {

    let esPrimo = true;

    for (let i = 2; i <= Math.sqrt(numero); i++) {
        if (numero % i === 0) {
            esPrimo = false;
            break;
        }
    }
    if (esPrimo && numero !== 1) {
        console.log(`El numero ${numero} es primo.`);
    } else {
        console.log(`El numero ${numero} no es primo.`);
    }
}
