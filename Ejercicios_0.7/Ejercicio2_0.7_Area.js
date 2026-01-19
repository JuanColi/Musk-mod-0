const readLine = require("readline-sync");

let input = readLine.question("Introduce el radio de la circunferencia: ");
let radio = parseFloat(input);

radio = esNumero(radio);
areaCircunferencia(radio);

function areaCircunferencia(radio){

    const pi = Math.PI;
    const area = pi * radio * radio;
    console.log("El área del círculo es: " + area);
}

function esNumero(num){
    
    while (isNaN(num) || num <= 0) {

    input = readLine.question("Por favor, introduce un numero valido para el radio (mayor que 0): ");
    num = parseFloat(input);

}
    return num;
}