const readline  = require("readline-sync");

let texto = readline.question("Introduzca un texto: ");
texto=comprobarParentesis(texto);
let bool = parentesisBalanceados(texto); 

if (bool == true){
    
    console.log("Los parentesis estan balanceados");
}else{
    console.log("Los parentesis no estan balanceados"); 
}

function comprobarParentesis(texto) {
    while (typeof texto !== "string" || texto.length === 0) {
        console.log("Entrada no valida. Por favor, introduzca un texto valido.");
        texto = readline.question("Introduzca un texto: ");
    }
    for (let char of texto) {
        if (char !== '(' && char !== ')') {
            
            console.log("Entrada no valida. Por favor, introduzca un texto valido.");
            texto = readline.question("Introduzca un texto: ");
            return comprobarParentesis(texto);
        }
    }
    return texto;
}

function parentesisBalanceados(texto) {
    let contador = 0;

    for (let char of texto) {
        if (char === '(') {
            contador++;
        } else if (char === ')') {
            contador--;
        }

        if (contador < 0) {
            return false;
        }
    }
    return contador === 0;
}