const readLine = require("readline-sync");
let input = readLine.question("Introduce una lista de elementos: ");
let listaElementos = input.split(",").map(item => item.trim());
let listaRepetidos = buscarRepetidos(listaElementos);

if (listaRepetidos.length === 0) {
    console.log("Todos los elementos son únicos.");
} else {
    console.log("Los elementos repetidos son: " + listaRepetidos.join(", "));
}

function buscarRepetidos(lista){
    let repetidos = [];
    let vistos = new Set();
    for (let elemento of lista) {
        if (vistos.has(elemento)) {
            if (!repetidos.includes(elemento)) {
                repetidos.push(elemento);
            }
        } else {
            vistos.add(elemento);
        }
    }
    return repetidos;
}
