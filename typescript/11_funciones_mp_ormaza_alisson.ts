function calcularCalorias(cantidad: number, caloriasPorGramo: number): number {
    return cantidad * caloriasPorGramo;
}

const cantidadAlimento: number = 150; 
const caloriasPorGramo: number = 2;
const caloriasTotales: number = calcularCalorias(cantidadAlimento, caloriasPorGramo);
console.log(`Calorías totales del alimento: ${caloriasTotales} kcal`);


function calcularValorNutricional(
    valorBase: number,
    aprovechamiento: number,
    perdidas: number
): number {
    return valorBase * aprovechamiento - perdidas;
}

const valorBase: number = 200; // en gramos de nutrientes
const aprovechamiento: number = 0.85; // 85%
const perdidas: number = 10; // en gramos
const valorEfectivo: number = calcularValorNutricional(valorBase, aprovechamiento, perdidas);
console.log(`Valor nutricional efectivo: ${valorEfectivo} g`);


function puedeConsumir(
    cantidad: number,
    consumoActual: number,
    limiteDiario: number,
    nivelAzucar: number,
    incrementoPermitido: number
): boolean {
    const consumoDisponible: number = limiteDiario - consumoActual;
    return consumoDisponible >= cantidad && nivelAzucar <= 100 + incrementoPermitido;
}

const autorizado: boolean = puedeConsumir(20, 30, 100, 90, 5);
console.log(`¿Puede consumir el alimento? ${autorizado ? "Sí" : "No"}`);


function calcularBalance(
    nutrientesConsumidos: number,
    nutrientesRecomendados: number,
    dias: number
): {
    balancePorDia: number;
    balanceTotal: number;
    cumpleRecomendacion: boolean;
} {
    const balancePorDiaCalculado: number = nutrientesConsumidos - nutrientesRecomendados;
    const balanceTotal: number = balancePorDiaCalculado * dias;
    const cumpleRecomendacion: boolean = nutrientesConsumidos >= nutrientesRecomendados;

    return {
        balancePorDia: balancePorDiaCalculado,
        balanceTotal,
        cumpleRecomendacion
    };
}

const balance = calcularBalance(1000, 800, 7);
console.log(balance);
console.log(`Balance por día: ${balance.balancePorDia} g`);
console.log(`Balance total en 7 días: ${balance.balanceTotal} g`);
console.log(`¿Cumple la recomendación? ${balance.cumpleRecomendacion ? "Sí" : "No"}`);


interface EstadoNutricional {
    caloriasConsumidas: number;
    caloriasRecomendadas: number;
    reservaCalorica: number;
    nivelAzucar: number;
    incrementoPermitido: number;
}

function evaluarEstadoNutricional(estado: EstadoNutricional): string {
    const {
        caloriasConsumidas,
        caloriasRecomendadas,
        reservaCalorica,
        nivelAzucar,
        incrementoPermitido
    } = estado;

    const cumpleRequisitos =
        caloriasRecomendadas - caloriasConsumidas >= reservaCalorica &&
        nivelAzucar <= 100 + incrementoPermitido;

    if (cumpleRequisitos) {
        return "Estado nutricional adecuado para el plan alimenticio.";
    } else {
        return "Alerta: Se recomienda revisar el plan alimenticio.";
    }
}

const estadoActual: EstadoNutricional = {
    caloriasConsumidas: 1500,
    caloriasRecomendadas: 2500,
    reservaCalorica: 500,
    nivelAzucar: 90,
    incrementoPermitido: 5
};

const mensajeEstado = evaluarEstadoNutricional(estadoActual);
console.log(mensajeEstado);


let caloriasPaciente: number = 1500;
let caloriasCentro: number = 5000;
const capacidadMaxima: number = 10000;
const reservaCentro: number = 1000;


function agregarCalorias(cantidadSolicitada: number): void {
    if (!Number.isInteger(cantidadSolicitada) || cantidadSolicitada <= 0) {
        console.log("Cantidad solicitada inválida. Debe ser un número entero positivo.");
        return;
    } else {
        const espacioDisponible: number = capacidadMaxima - caloriasPaciente;

        if (cantidadSolicitada > espacioDisponible) {
            console.log(`No se puede agregar. Solo hay espacio para ${espacioDisponible} kcal.`);
            return;
        } else if (caloriasCentro - cantidadSolicitada < reservaCentro) {
            console.log(`No se puede agregar. El centro necesita mantener una reserva de ${reservaCentro} kcal.`);
        } else {
            caloriasPaciente += cantidadSolicitada;
            caloriasCentro -= cantidadSolicitada;

            console.log(`Registro exitoso. Calorías del paciente: ${caloriasPaciente} kcal, calorías del centro: ${caloriasCentro} kcal`);
        }

        console.log(`Calorías del paciente: ${caloriasPaciente} kcal`);
    }
}

agregarCalorias(2000);
agregarCalorias(4000);

console.table({ caloriasPaciente, caloriasCentro });

function calcularAporteNutricional(
    aporteBase: number,
    aprovechamiento: number,
    amplificador?: number
): number {
    let aporteFinal: number = aporteBase * aprovechamiento;

    if (amplificador) {
        aporteFinal *= amplificador;
    }

    return aporteFinal;
}

const aporteBase: number = 200;
const aprovechamiento1: number = 0.85;

const aporteConAmplificador: number = calcularAporteNutricional(aporteBase, aprovechamiento1, 1.2);
console.log(`Aporte nutricional con amplificador: ${aporteConAmplificador} g`);

const aporteSinAmplificador: number = calcularAporteNutricional(aporteBase, aprovechamiento1);
console.log(`Aporte nutricional sin amplificador: ${aporteSinAmplificador} g`);

function calcularCaloriasSemanales(
    calorias: number,
    dias: number,
    caloriasExtra: number = 200,
    reserva: number = 2500
): number {
    const caloriasUtilizables: number = Math.max(0, calorias - reserva);
    const caloriasDiarias: number = caloriasUtilizables / caloriasExtra;
    const totalCalorias: number = caloriasDiarias * dias;

    return totalCalorias;
}

const caloriasDisponibles: number = 7000;
const diasPlan: number = 7;

const totalCalorias: number = calcularCaloriasSemanales(caloriasDisponibles, diasPlan);
console.log(`Calorías calculadas para el plan: ${totalCalorias.toFixed(2)} kcal`);

const totalCaloriasPersonalizado: number = calcularCaloriasSemanales(
    caloriasDisponibles,
    diasPlan,
    250,
    2000
);
console.log(`Calorías calculadas con parámetros personalizados: ${totalCaloriasPersonalizado.toFixed(2)} kcal`);
