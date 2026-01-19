const readLine = require("readline-sync");

let input = readLine.question("Introduzca una lista de numeros: ");
let listaNumeros = input.split(",").map(Number);
listaNumeros = esNumero(listaNumeros);
let suma = calcularSuma(listaNumeros);
let media = calcularMedia(listaNumeros, suma);
console.log("La suma es: " + suma);
console.log("La media aritmetica es: " + media);
calcularListaCuadrada(listaNumeros);
let listaOrdenada = ordenarLista(listaNumeros);
console.log("La lista ordenada de menor a mayor es: " + listaOrdenada);

function esNumero(lista){
        
     while (!Array.isArray(lista) || lista.some(num => isNaN(num))) {

        input = readLine.question("Por favor, introduzca una lista de numeros valida: ");
        lista = input.split(",").map(n => Number(n.trim()));

    }
    
    return lista;

}

function calcularSuma(numeros){
    let suma = 0;
    for (let i = 0; i < numeros.length; i++){
     
        suma += numeros[i];
    
    }
    return suma;
}

function calcularMedia(numeros, suma){
    
    return suma / numeros.length;

}

function calcularListaCuadrada(numeros){

    console.log("La lista de numeros al cuadrado es: [");

    for (let i = 0; i <numeros.length; i++){

        if (i===numeros.length-1){
            console.log(numeros[i]*numeros[i] + "]");
        }else{
        console.log(numeros[i]*numeros[i] + ", ")
        }
    }

}

function ordenarLista(numeros){

    for(let i = 0; i < numeros.length; i++){
        for(let j = 0; j < numeros.length - i - 1; j++){
            if(numeros[j] > numeros[j+1]){
                let temp = numeros[j];
                numeros[j] = numeros[j+1];
                numeros[j+1] = temp;
            }
        }
    }
    return numeros;

}