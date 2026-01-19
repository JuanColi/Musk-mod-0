const readLine = require("readline-sync");

const input = readLine.question("Introduce un numero: ");

let num = parseInt(input);

let bool = esNumero(num);

if (bool === false){

    console.log("No es un número");
}else{

    comprobarNumero(num);
}

function esNumero(valor) {

    if (isNaN(valor)) {
        return false;
    }
    return true;

}

function comprobarNumero(numero) {

    if (numero >= 0 && numero % 2 === 0) {
        console.log("El número es positivo y par");
    } else if (numero >= 0 && numero % 2 !== 0) {
        console.log("El número es positivo e impar");
    } else if (numero<0 && numero % 2 === 0) {
        console.log("El número es negativo y par");
    }else{
        console.log("El numero es negativo e impar");

    }
}