const readLine = require("readline-sync");

let input = readLine.question("Introduce los valores de la matriz separados por comas y puntos y comas para las filas (ejemplo: 1,2,3;4,5,6;7,8,9): ");
let matriz = crearMatrizDesdeInput(input);

console.log("Matriz original:");
imprimirMatriz(matriz);

let matrizTraspuesta = trasponerMatriz(matriz);
console.log("Matriz traspuesta:");
imprimirMatriz(matrizTraspuesta);

function crearMatrizDesdeInput(input) { 
    let filas = input.split(";");
    let matriz = filas.map(fila => fila.split(",").map(Number));
    return matriz;
}

function trasponerMatriz(matriz) {  
    let filas = matriz.length;
    let columnas = matriz[0].length;

    let matrizTraspuesta = [];

    for (let i = 0; i < columnas; i++) {
        matrizTraspuesta[i] = [];
        for (let j = 0; j < filas; j++) {
            matrizTraspuesta[i][j] = matriz[j][i];
        }
    }

    return matrizTraspuesta;
}

function imprimirMatriz(matriz) {
    let resultado = '[';
    for (let i = 0; i < matriz.length; i++) {
        if (matriz.length === i + 1) {
            resultado += '[ ' + matriz[i].join(', ') + ' ]';
        } else {
            resultado += '[ ' + matriz[i].join(', ') + ' ],\n';
        }
    }
    resultado += ']';
    console.log(resultado);
}
