/**
 * EJERCICIO 2 — FizzBuzz
 * Clase: https://www.aprendejavascript.dev/clase/estructuras-de-control/bucles-con-for
 * (Inspirado en la clase)
 *
 * ENUNCIADO
 * Crea fizzBuzz(n) que devuelva un array del 1 al n. Los múltiplos de 3 se
 * cambian por "Fizz", los de 5 por "Buzz" y los de ambos por "FizzBuzz".
 *
 * EJEMPLOS
 * fizzBuzz(5)   // [1, 2, "Fizz", 4, "Buzz"]
 * fizzBuzz(15)  // el último elemento es "FizzBuzz"
 *
 * EXPLICACIÓN
 * Un for de 1 a n con condiciones dentro. El orden importa: si preguntas
 * primero por 3, nunca llegarás a "FizzBuzz". Revisa el caso más específico primero.
 *
 * PISTA
 * Un número es múltiplo de 3 y de 5 a la vez si es múltiplo de 15.
 *
 * Cuando termines, verifica tu solución con:
 *   node --test tests/ejercicio-02.test.js
 *
 * CÓMO LO RESOLVÍ (escríbelo con tus palabras):
 * Se creo un array vacio que se llama resultado,, despues hice un for que empieza en 1 y va hasta n,sumando de uno en uno. 
 * Adentro del for pregunte primero si el numero era multiplo del 15, porque ese es el que es de 3 y del 5 a la vez, y si sí era le metia "fizzbuzz". si no era , preguntaba si era multiplo de 3 y le metia "fizz", y si no era preguntaba si era multiplo de 5 y le metia "Buzz". Si no era ninguno ,metia el numero tal cual.
 */

function fizzBuzz(n) {    // tu código aquí
 let resultado= [];
 
for (let i=1; i <=n ;i++){
  if (i % 15=== 0){
    resultado.push("FizzBuzz");
  }else if(i % 3=== 0) {
    resultado.push("Fizz");

  }else if (i % 5=== 0) {
    resultado.push("Buzz");
  }else{
    resultado.push(i);
  }
}

 return resultado 
}

console.log(fizzBuzz(5));

console.log(fizzBuzz(15));


// No borres esta línea: permite que los tests usen tu función
module.exports = { fizzBuzz }
