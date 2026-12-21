const caloriasRecibidas = "8500";
const caloriasAdicionales: number = 1500;

// Conversión de string a number usando parseInt
const caloriasTotales = parseInt(caloriasRecibidas) + caloriasAdicionales;
console.log(`Calorías totales: ${caloriasTotales}`);

// Conversión de string a número usando Number
const caloriasTotalesNumero = Number(caloriasRecibidas) + caloriasAdicionales;
console.log(`Calorías totales (usando Number): ${caloriasTotalesNumero}`);

// Otra forma de conversión usando el operador unario +
const caloriasTotales2 = +caloriasRecibidas + caloriasAdicionales;
console.log(`Calorías totales (usando operador +): ${caloriasTotales2}`);

// Conversión de número a string
const caloriasTotalesString = caloriasTotales.toString();
console.log(`Calorías totales (convertidas a string): ${caloriasTotalesString}`);

// Conversión de string a número decimal usando parseFloat
const caloriasDecimal = "255.7";
const caloriasTotalesFloat = parseFloat(caloriasDecimal) + caloriasAdicionales;
console.log(`Calorías totales (usando parseFloat): ${caloriasTotalesFloat}`);
