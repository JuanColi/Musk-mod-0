const readline = require("readline-sync");
let array1 = generarArrayAleatorio(5, 10);
let array2 = generarArrayAleatorio(4, 10);
console.log("Array 1:", array1);
console.log("Array 2:", array2);
let diferencia = diferenciaArrays(array1, array2);
console.log("La diferencia de ambos conjuntos es", diferencia);


function diferenciaArrays(array1, array2) {
    let resultado = [];

    for (let elemento of array1) {
        if (!array2.includes(elemento)) {
            resultado.push(elemento);
        }
    }

    return resultado;

}

function generarArrayAleatorio(tamano, max) {
    let array = [];

    for (let i = 0; i < tamano; i++) {
        array.push(Math.floor(Math.random() * max) + 1);
    }

    return array;
}

