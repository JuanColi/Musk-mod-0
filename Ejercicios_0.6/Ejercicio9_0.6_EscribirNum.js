const readLine = require("readline-sync");
let input = readLine.question("Introduce un numero del 1 al 10: ");

let num = parseInt(input);
let bool = esNumero(num);

while (bool === false){
    
    input = readLine.question("Introduce un numero: ");
    num = parseInt(input);
    bool = esNumero(num);

}

escribirNumero(num);


function esNumero(valor) {

    if (isNaN(valor)) {
        return false;
    }
    return true;

}

function escribirNumero(num){
    
    switch(num){

        case 0:
                console.log("cero");
                break;
        case 1:
                console.log("uno");
                break;
        case 2:
                console.log("dos");
                break;
        case 3:
                console.log("tres");
                break;
        case 4:
                console.log("cuatro");
                break;
        case 5:
                console.log("cinco");
                break;
        case 6:
                console.log("seis");
                break;
        case 7:
                console.log("siete");
                break;
        case 8:
                console.log("ocho");
                break;
        case 9:
                console.log("nueve");
                break;
        case 10:
                console.log("diez");
                break;
        default:
                console.log("El numero introducido no esta entre 0 y 10");
                break;

    }
}
