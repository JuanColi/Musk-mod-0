const readLine = require('readline-sync');
let palabra = readLine.question("Introduce una palabra: ");
let palabraInvertida = invertirConPila(palabra);
console.log(`La palabra invertida es "${palabraInvertida}".`);

function invertirConPila(texto) {
    
    let pila = [];
    for (let caracter of texto) {
        pila.push(caracter);
    }

    let invertida = '';
    
    while (pila.length > 0) {
        invertida += pila.pop();
    }

    return invertida;
}