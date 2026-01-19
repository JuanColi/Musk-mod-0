const readLine = require("readline-sync");

let input = readLine.question("Introduce un numero: ");

let num = parseInt(input);

let bool = esNumero(num);

while (bool === false){

    console.log("El valor introducido no es un número");
    input = readLine.question("Introduce un numero: ");
    num = parseInt(input);
    bool = esNumero(num);

}
  console.log("Tabla de multiplicar del " + num + ":");
    tablaMultiplicar(num);
  


function tablaMultiplicar(numero) {

    for (let i = 1; i <= 10; i++) {
        const resultado = numero * i;
        console.log(numero + " x " + i + " = " + resultado);
    }
}

function esNumero(valor) {

    if (isNaN(valor)) {
        return false;
    }
    return true;

}