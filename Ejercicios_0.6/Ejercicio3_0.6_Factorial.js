const readLine = require("readline-sync");

const input = readLine.question("Introduce un numero: ");

let num = parseInt(input);

let bool = esNumero(num);

if (bool === false){

    console.log("No es un número");
}else{

    const resultado = factorial(num);
    console.log("El factorial de " + num + " es: " + resultado);
}

function esNumero(valor) {

    if (isNaN(valor)) {
        return false;
    }
    return true;

}
function factorial(numero) {
    if (numero === 0) {
        return 1;
    }
    if (numero < 0) {
        return numero * factorial(numero + 1);
    }
    return numero * factorial(numero - 1);
}