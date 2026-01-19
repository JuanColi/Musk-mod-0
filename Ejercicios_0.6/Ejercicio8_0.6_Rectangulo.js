const readLine = require("readline-sync");
let tipoBase="Base";
let tipoAltura="Altura";
let input = readLine.question("Introduce la altura del rectangulo: ");
let altura = parseInt(input);
altura=comprobarNum(altura, tipoAltura);
input = readLine.question("Introduce la base del rectangulo: ");
let base = parseInt(input);
base = comprobarNum(base, tipoBase);

dibujarRectangulo(altura, base);

function comprobarNum(num, tipo) {

    while (isNaN(num)) {
        console.log("El valor introducido no es una " + tipo + " válido.\n");

        input = readLine.question("Introduce la " + tipo + " del rectangulo: ");
        num = parseInt(input);
    }

    return num;
}

function dibujarRectangulo(altura, base) {
    for (let i = 1; i <= altura; i++) {
        let fila = "";

        for (let j = 1; j <= base; j++) {

            if (i === 1 || i === altura || j === 1 || j === base) {
                fila += "* ";
            } else {
                fila += "  ";
            }
        }

        console.log(fila);
    }
}