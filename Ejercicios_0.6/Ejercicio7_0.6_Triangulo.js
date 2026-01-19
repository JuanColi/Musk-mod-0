const readLine= require("readline-sync");
let input = readLine.question("Introduce la altura del triangulo: ");
let altura = parseInt(input);
let bool = esNumero(altura);

while (bool === false){
    console.log("El valor introducido no es un número");
    input = readLine.question("Introduce la altura del triangulo: ");
    altura = parseInt(input);
    bool = esNumero(altura);
}
dibujarTriangulo(altura);

function dibujarTriangulo(altura) {
 const anchoMaximo = altura * 2 - 1;

    for (let i = 1; i <= altura; i++) {

        
        const numAsteriscos = i * 2 - 1;
        const espacios = (anchoMaximo - numAsteriscos) / 2; 

        console.log(" ".repeat(espacios) + "*".repeat(numAsteriscos));
    }
}

function esNumero(valor) {
    if (isNaN(valor)) {
        return false;
    }
    return true;
}

