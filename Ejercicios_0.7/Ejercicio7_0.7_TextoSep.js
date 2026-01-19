const readLine = require("readline-sync");
let input = readLine.question("Introduce un texto: ");
let textoSeparado = separarTexto(input);
console.log(textoSeparado);

function separarTexto(texto) {

   let palabras = texto.trim().split(/\s+/);

    let matriz = [];

    for (let i = 0; i < palabras.length; i += 5) {
        matriz.push(palabras.slice(i, i + 5));
    }

    return matriz;
}
