
let fibonacci = [1,1,2,3,5,8,13,21,34,55];
fibonacci=dobleFibonacci(fibonacci);
console.log(fibonacci);

function dobleFibonacci(fibonacci) {
    for (let i = 0; i < fibonacci.length; i++) {
        fibonacci[i] = fibonacci[i] * 2;
    }
    return fibonacci;
}

