const readLine = require("readline-sync");
let input = readLine.question("Introduce el tamanyo de la matriz cuadrada: ");
let tamaño = parseInt(input);
tamaño = comprobarNumeroValido(tamaño);
let matriz = crearMatrizCuadrada(tamaño);
imprimirMatriz(matriz);


function comprobarNumeroValido(num){
    while (isNaN(num) || num <= 0) {
    input = readLine.question("Por favor, introduce un numero valido para el tamanyo de la matriz (mayor que 0): ");
    num = parseInt(input);
}
    return num;
}

function crearMatrizCuadrada(tamaño) {
    let matriz = [];
    for (let i = 0; i < tamaño; i++) {
        let fila = [];
        for (let j = 0; j < tamaño; j++) {
            fila.push(i*j);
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