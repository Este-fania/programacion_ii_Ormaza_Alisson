type DatosNutricionales = [number, number];

const alimento: DatosNutricionales = [150, 2];
console.log('Datos nutricionales del alimento:', alimento);

const otroAlimento: DatosNutricionales = [200, 3];
console.log('Datos de otro alimento:', otroAlimento);

// ACCEDIENDO A LOS ELEMENTOS DE LA TUPLA

console.log("Calorías:", alimento[0]);
console.log("Porciones:", alimento[1]);

// MODIFICANDO LOS ELEMENTOS DE LA TUPLA

alimento[0] = 180;
alimento[1] = 3;
console.log('Datos nutricionales modificados:', alimento);

// LONGITUD DE LA TUPLA

console.log("Longitud de la tupla:", alimento.length);

// TUPLAS CON TIPOS DIFERENTES

type InformacionNutricional = [number, string, number];

const informacion: InformacionNutricional = [95, "Manzana", 1];
console.log('Información nutricional:', informacion);

// ACCEDIENDO A LOS ELEMENTOS DE LA TUPLA

console.log("Calorías:", informacion[0]);
console.log("Alimento:", informacion[1]);
console.log("Porciones:", informacion[2]);

const paciente: [string, number] = ["edad", 18];
console.log('Datos del paciente:', paciente);

// ACCEDIENDO A LOS ELEMENTOS DE LA TUPLA

console.log("Dato registrado:", paciente[0]);
console.log("Valor:", paciente[1]);

// MODIFICANDO LOS ELEMENTOS DE LA TUPLA

paciente[0] = "peso";
paciente[1] = 64;
console.log('Datos del paciente modificados:', paciente);

// OPERACIÓN CON TUPLAS Y CONDICIONAL TERNARIO

const caloriasConsumidas: number = 300;
const porciones: number = 2;

const resultadoNutricional: [number, string] = porciones === 0
    ? [0, "Error: No se puede calcular con cero porciones"]
    : [caloriasConsumidas / porciones, "exitoso"];

const [caloriasPorPorcion, estado] = resultadoNutricional;

if (estado === "exitoso") {
    console.log("Calorías por porción:", caloriasPorPorcion);
}

console.log(
    "Resultado nutricional:",
    caloriasPorPorcion,
    "Estado:",
    estado
);
