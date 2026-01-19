const readLine = require("readline-sync");

let input = readLine.question("Introduce el radio de la circunferencia: ");
let radio = parseFloat(input);

radio = comprobarNumero(radio);
longitudCircunferencia(radio);

function longitudCircunferencia(radio){

    const pi = Math.PI;
    const longitud = 2 * pi * radio;
    console.log("La circunferencia es: " + longitud);
}

function comprobarNumero(num){
    
    while (isNaN(num) || num <= 0) {

    input = readLine.question("Por favor, introduce un numero valido para el radio (mayor que 0): ");
    num = parseFloat(input);

}
    return num;
}