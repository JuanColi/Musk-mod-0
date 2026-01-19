const readline = require("readline-sync");

let texto = readline.question("Introduzca un texto: ");
texto = comprobarSecuencia(texto);
let bool = secuenciaValida(texto);

if (bool == true){
    console.log("La secuencia esta balanceada.");
}else{
    console.log("La secuencia no esta balanceada.");
}

function comprobarSecuencia(texto) {
    while (typeof texto !== "string" || texto.length === 0) {
        console.log("Entrada no valida. Por favor, introduzca un texto valido.");
        texto = readline.question("Introduzca un texto: ");
    }

    for (let char of texto) {
        if (char !== '(' && char !== ')' && char !== '[' && char !== ']' && char !== '{' && char !== '}') {
            console.log("Entrada no valida. Por favor, introduzca un texto valido.");
            texto = readline.question("Introduzca un texto: ");
            return comprobarSecuencia(texto);
        }
    }
    return texto;
}

function secuenciaValida(texto) {
    
    let pila = [];
    let pares = {
        ')': '(',
        ']': '[',
        '}': '{'
    };

    for (let char of texto) {
        if (char === '(' || char === '[' || char === '{') {
            pila.push(char);
        } else {
            if (pila.length === 0 || pila.pop() !== pares[char]) {
                return false;
            }
        }
    }
    return pila.length === 0

}