const seedrandom = require("seedrandom");
const rng = seedrandom(1763519);
const nums = Array.from({ length: 1e6 }, () => rng.int32());

// Consigna 1
const positivos = nums.filter((n) => n > 0).length;
const negativos = nums.filter((n) => n < 0).length;
console.log("Positivos:", positivos, "Negativos:", negativos);

// Consigna 2
const restoValido = nums.filter((n) => [0, 3, 5, 6].includes(n % 7)).length;
console.log("Resto válido:", restoValido);

// Consigna 3
const decenas = nums.reduce((acc, n) => {
  const d = Math.abs(Math.floor(n / 10) % 10);
  acc[d] = (acc[d] || 0) + 1;
  return acc;
}, Array(10).fill(0));
console.log("Decenas:", `{${decenas.join(",")}}`);

// Consigna 4
const [menor, posMenor] = nums.reduce((acc, n, i) => (n < acc[0] ? [n, i + 1] : acc), [nums[0], 1]);
console.log("Menor valor y posición:", `${menor}:${posMenor}`);

// Consigna 5
const mismoSigno = nums.slice(1).filter((n, i) => n * nums[i] > 0).length;
console.log("Mismo signo:", mismoSigno);

// Consigna 6
const seisDigitos = nums.filter((n) => Math.abs(n) >= 1e5 && Math.abs(n) < 1e6);
const promedio = Math.round(seisDigitos.reduce((sum, n) => sum + n, 0) / seisDigitos.length);
console.log("Promedio 6 dígitos:", promedio);