const readLine = require("readline-sync");
let input = readLine.question("Introduce un texto: ");
let esPalindromo = verificarPalindromo(input);
if (esPalindromo) {
    console.log("El texto es un palíndromo.");
}else{
    console.log("El texto no es un palíndromo.");
}
function verificarPalindromo(texto) {
    let textoLimpio = texto.replace(/[\W_]/g, '').toLowerCase();
    let textoInvertido = textoLimpio.split('').reverse().join('');
    return textoLimpio === textoInvertido;
}

