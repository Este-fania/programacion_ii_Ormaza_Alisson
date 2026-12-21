// TIPO ANY
let lecturaNutricional: any = "8500";
lecturaNutricional = 8500;
lecturaNutricional = true;
lecturaNutricional = null;

// TIPO ANY CON OPERACIONES
let lecturaNutricional2: any = "8500";
lecturaNutricional2 = 8500;

let caloriasAdicionales: number = 1500;
const caloriasTotales = lecturaNutricional2 + caloriasAdicionales;
console.log(`Calorías totales: ${caloriasTotales}`);

// TIPO UNKNOWN
const lecturaNutricional3: unknown = "8500";

if (typeof lecturaNutricional3 === "string") {
    const caloriasTotales3 = parseInt(lecturaNutricional3) + caloriasAdicionales;
    console.log(`Calorías totales: ${caloriasTotales3}`); 
} else {
    console.log("El valor de lecturaNutricional3 no es un texto válido.");
}

// TIPO NEVER
function alertaNutricional(mensaje: string): never {
    throw new Error(mensaje);
}
const caloriasConsumidas: number = 1200;
const limiteCalorias: number = 1000;

if (caloriasConsumidas > limiteCalorias) {
    alertaNutricional("¡Alerta! Se ha superado el límite de calorías establecido.");
}
console.log("El sistema de monitoreo nutricional está funcionando correctamente.");
