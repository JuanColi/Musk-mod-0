const readLine = require("readline-sync");

let input = readLine.question("Introduce un anyo: ");

let num = parseInt(input);

let bool = esNumero(num);

while(bool === false){

    console.log("El valor introducido no es un número");
    input = readLine.question("Introduce un anyo: ");
    let num = parseInt(input);
    let bool = esNumero(num);

}

anyoBisiesto(num);

function anyoBisiesto(numero) {

    if ((numero % 4 === 0 && numero % 100 !== 0) || (numero % 400 === 0)) {
        console.log("El año " + numero + " es bisiesto.");
    } else {
        console.log("El año " + numero + " no es bisiesto.");
    }
}

function esNumero(valor) {

    if (isNaN(valor)) {
        return false;
    }
    return true;

}