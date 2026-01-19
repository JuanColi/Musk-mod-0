const readLine =  require("readline-sync");

let input = readLine.question("Introduzca una lista de numeros: ");
let listaNumeros = input.split(",").map(Number);
listaNumeros = esNumero(listaNumeros);
let suma = calcularSuma(listaNumeros);
let media = calcularMedia(listaNumeros, suma);
console.log("La suma es: " + suma);
console.log("La media aritmetica es: " + media);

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