const fs = require('fs');

// Leer el archivo personas.json
const data = fs.readFileSync('personas.json', 'utf-8');
const personas = JSON.parse(data);

// 1. Calcular el promedio entero de las edades
const edadesValidas = personas
  .filter(persona => typeof persona.edad === 'number' && !isNaN(persona.edad))
  .map(persona => persona.edad);

const sumaTotal = edadesValidas.reduce((sum, edad) => sum + edad, 0);
const promedioEdades = Math.round(sumaTotal / edadesValidas.length);

// 2. Persona más joven
const personaMasJoven = personas.reduce((joven, persona) =>
  persona.edad < joven.edad ? persona : joven
);

// 3. Nombres de personas con apellido GOMEZ ordenados alfabéticamente
const nombresGomez = personas
  .filter(persona => persona.apellido === 'GOMEZ')
  .map(persona => persona.nombre) 
  .sort()
  .join(', ');

// 4. Suma de edades con nombre de longitud par y apellido de longitud impar
const sumaEdades = personas
  .filter(
    persona =>
      persona.nombre.length % 2 === 0 && persona.apellido.length % 2 !== 0
  )
  .reduce((sum, persona) => sum + persona.edad, 0);

// 5. Generar objeto JSON con mayores, menores, primeraMitad y segundaMitad
const estadisticas = {
  mayores: personas.filter(persona => persona.edad > 18).length,
  menores: personas.filter(persona => persona.edad <= 18).length,
  primeraMitad: personas.filter(persona =>
    /^[A-L]/i.test(persona.apellido)
  ).length,
  segundaMitad: personas.filter(persona =>
    /^[M-Z]/i.test(persona.apellido)
  ).length,
};

// 6. Generar objeto JSON con cantidad de personas por apellidos específicos
const apellidosEspecificos = ['CASTILLO', 'DIAZ', 'FERRER', 'PINO', 'ROMERO'];
const conteoApellidos = apellidosEspecificos.reduce((conteo, apellido) => {
  conteo[apellido] = personas.filter(persona => persona.apellido === apellido).length;
  return conteo;
}, {});

// Mostrar resultados
console.log('1. Promedio entero de las edades:', promedioEdades);
console.log(
  '2. Persona más joven:',
  `${personaMasJoven.nombre} ${personaMasJoven.apellido}`
);
console.log('3. Nombres con apellido GOMEZ:', nombresGomez);
console.log('4. Suma de edades (nombre par, apellido impar):', sumaEdades);
console.log('5. Estadísticas:', JSON.stringify(estadisticas, null, 2));
console.log('6. Conteo de apellidos específicos:', JSON.stringify(conteoApellidos, null, 2));