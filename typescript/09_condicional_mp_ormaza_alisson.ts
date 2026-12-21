const caloriasConsumidas: number = 80;
const porcionesConsumidas: number = 60;
const actividadFisica: number = 70;

const nivelNutricional: number = caloriasConsumidas + porcionesConsumidas + actividadFisica;

let clasificacion: "Baja" | "Media" | "Alta" | "Crítica";

if (nivelNutricional < 100) {
    clasificacion = "Baja";
} else if (nivelNutricional >= 100 && nivelNutricional < 200) {
    clasificacion = "Media";
} else if (nivelNutricional >= 200 && nivelNutricional < 300) {
    clasificacion = "Alta";
} else {
    clasificacion = "Crítica";
}

console.log(`Nivel nutricional: ${nivelNutricional}, Clasificación: ${clasificacion}`);


const caloriasDiarias: number = 7000;
const caloriasConsumidasDia: number = 3000;
const reservaCalorica: number = 1000;

const estadoNutricional: string = caloriasDiarias - caloriasConsumidasDia >= reservaCalorica
    ? "Reserva calórica suficiente"
    : "Alerta de reserva calórica";

console.log(`Estado nutricional: ${estadoNutricional}`);

const caloriasRegistradas: number | null = null;
const caloriasPredeterminadas: number = 1500;

const caloriasEstimadas: number = caloriasRegistradas ?? caloriasPredeterminadas;

console.log(`Calorías estimadas: ${caloriasEstimadas}`);
