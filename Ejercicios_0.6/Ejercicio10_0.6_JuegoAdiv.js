const readLine = require("readline-sync");
const numPc= Math.floor(Math.random()*10)+1;

let input, num = 0 ,bool = false ,contador=0;
console.log("He pensado un numero del 1 al 10, Intenta adivinarlo!!");

while(true){

     input = readLine.question("Adivina:");
     num = parseInt(input);
     bool = esNumero(num);

    while (bool === false){
        
        input = readLine.question("Debe introducir un numero: ");
        num = parseInt(input);
        bool = esNumero(num);
    }

    contador++;
    if (num === numPc){

        console.log("Enhorabuena! has acertado el numero en " + contador + " intentos");
        break;

    };
    console.log("Error, intentelo de nuevo.");

}

function esNumero(valor) {

    if (isNaN(valor)) {
        return false;
    }
    return true;

}