// Importar la librería seedrandom
const seedrandom = require("seedrandom");

// Inicializar el generador de números aleatorios con la semilla
const rng = seedrandom(1763519);

// Generar los números aleatorios
const cantidadNumeros = 1000000;
let numerosAleatorios = Array.from({ length: cantidadNumeros }, () => rng.int32());

// Consigna 1: Cantidad de números positivos y negativos
let positivos = 0;
let negativos = 0;
numerosAleatorios.forEach((numero) => {
  if (numero > 0) positivos++;
  else if (numero < 0) negativos++;
});
console.log("Cantidad de números positivos:", positivos);
console.log("Cantidad de números negativos:", negativos);

// Consigna 2: Números cuyo resto al dividirlos por 7 sea 0, 3, 5 o 6
let restoValido = 0;
numerosAleatorios.forEach((numero) => {
  const resto = numero % 7;
  if ([0, 3, 5, 6].includes(resto)) restoValido++;
});
console.log("Cantidad de números con resto 0, 3, 5 o 6 al dividirlos por 7:", restoValido);

// Consigna 3: Contadores según el dígito de las decenas
let contadoresDecenas = Array(10).fill(0);
numerosAleatorios.forEach((numero) => {
  const decenas = Math.abs(Math.floor(numero / 10) % 10);
  contadoresDecenas[decenas]++;
});
console.log("Contadores según las decenas:", `{${contadoresDecenas.join(",")}}`);

// Consigna 4: Menor valor y posición
let menorValor = numerosAleatorios[0];
let posicionMenor = 1;
numerosAleatorios.forEach((numero, index) => {
  if (numero < menorValor) {
    menorValor = numero;
    posicionMenor = index + 1; // Posición empieza en 1
  }
});
console.log("Menor valor y posición:", `${menorValor}:${posicionMenor}`);

// Consigna 5: Números con mismo signo que el anterior
let mismoSigno = 0;
for (let i = 1; i < numerosAleatorios.length; i++) {
  if ((numerosAleatorios[i] > 0 && numerosAleatorios[i - 1] > 0) || 
      (numerosAleatorios[i] < 0 && numerosAleatorios[i - 1] < 0)) {
    mismoSigno++;
  }
}
console.log("Cantidad de números con mismo signo que el anterior:", mismoSigno);

// Consigna 6: Promedio entero de números con exactamente 6 dígitos
let sumaSeisDigitos = 0;
let cantidadSeisDigitos = 0;
numerosAleatorios.forEach((numero) => {
  if (Math.abs(numero) >= 100000 && Math.abs(numero) <= 999999) {
    sumaSeisDigitos += numero;
    cantidadSeisDigitos++;
  }
});
const promedioSeisDigitos = Math.round(sumaSeisDigitos / cantidadSeisDigitos);
console.log("Promedio de números con exactamente 6 dígitos:", promedioSeisDigitos);  