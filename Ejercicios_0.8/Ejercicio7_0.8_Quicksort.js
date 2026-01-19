const SIZE = 100000;
const array = [];

for (let i = 0; i < SIZE; i++) {
    array.push(Math.floor(Math.random() * SIZE));
}

const startTime = process.hrtime.bigint();

quickSort(array);

const endTime = process.hrtime.bigint();

const timeInSeconds = Number(endTime - startTime) / 1e9;

console.log(
    `El algoritmo quicksort ha tardado ${timeInSeconds.toFixed(2)} segundos en ordenar ${SIZE} elementos.`
);

function quickSort(arr) {
    if (arr.length <= 1) {
        return arr;
    }

    const pivot = arr[arr.length - 1];
    const left = [];
    const right = [];

    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] < pivot) {
            left.push(arr[i]);
        } else {
            right.push(arr[i]);
        }
    }

    return [...quickSort(left), pivot, ...quickSort(right)];
}