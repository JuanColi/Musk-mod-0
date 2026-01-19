const readLine = require("readline-sync");
let input = readLine.question("Introduce el tamanyo de la matriz cuadrada: ");
let tamano = parseInt(input);
tamano = comprobarNumeroValido(tamano);
let matriz = crearMatrizCuadrada(tamano);
imprimirMatriz(matriz);

function comprobarNumeroValido(num){
    
    while (isNaN(num) || num <= 0) {

    input = readLine.question("Por favor, introduce un numero valido para el tamanyo de la matriz (mayor que 0): ");
    num = parseFloat(input);

}
    return num;
}

function crearMatrizCuadrada(tamano) {
    let matriz = [];
    let contador = 1;
    for (let i = 0; i < tamano; i++) {
        let fila = [];
        for (let j = 0; j < tamano; j++) {
            fila.push(contador);
            contador++;
        }
        matriz.push(fila);
    }
    return matriz;
}

function imprimirMatriz(matriz) {
     let resultado = '[';
    for (let i = 0; i < matriz.length; i++) {
        if(matriz.length === i + 1){
            resultado += '[ ' + matriz[i].join(', ') + ' ]';
            
        }else{
        resultado += '[ ' + matriz[i].join(', ') + ' ],\n';
        }
    }
    resultado += ']';
    console.log(resultado);
}