const TAMANO = 100000;

let array = generarArrayAleatorio(TAMANO);

let inicio = Date.now();
bubbleSort(array);
let fin = Date.now();

let tiempoSegundos = (fin - inicio) / 1000;

console.log(
    `El algoritmo bubble sort ha tardado ${tiempoSegundos} segundos en ordenar ${TAMANO} elementos.`
);

function bubbleSort(array) {
    let n = array.length;
    let intercambiado;

    do {
        intercambiado = false;
        for (let i = 0; i < n - 1; i++) {
            if (array[i] > array[i + 1]) {
                let aux = array[i];
                array[i] = array[i + 1];
                array[i + 1] = aux;
                intercambiado = true;
            }
        }
        n--;
    } while (intercambiado);

    return array;
}

function generarArrayAleatorio(tamano) {
    let array = [];
    for (let i = 0; i < tamano; i++) {
        array.push(Math.floor(Math.random() * 100000));
    }
    return array;
} 