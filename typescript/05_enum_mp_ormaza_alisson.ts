console.log("Enumeraciones en TypeScript");

// ENUMERACIONES DE COLORES PARA CLASIFICAR ALIMENTOS

enum GrupoAlimenticio {
    Frutas = "Frutas",
    Verduras = "Verduras",
    Proteinas = "Proteínas"
}

const grupoFavorito: GrupoAlimenticio = GrupoAlimenticio.Verduras;
console.log("Grupo alimenticio favorito:", grupoFavorito);

// ENUMERACIONES PARA EL ESTADO DE UNA CONSULTA

enum EstadoConsulta {
    Activa = 1,
    Inactiva,
    Pendiente
}

const estadoActual: EstadoConsulta = EstadoConsulta.Activa;
console.log("Estado actual de la consulta:", estadoActual);

console.log("Uniones en TypeScript");

// UNIONES DE TIPOS

type ID = number | string;

const idPaciente1: ID = 123;
console.log("ID del paciente 1:", idPaciente1);

const idPaciente2: ID = "PAC-ABC";
console.log("ID del paciente 2:", idPaciente2);

// UNIONES DE TIPOS LITERALES

type ResultadoConsulta = "exitoso" | "fallido";

const resultado1: ResultadoConsulta = "exitoso";
console.log(`Resultado de la consulta: ${resultado1}`);

console.log("Uniones de literal types en TypeScript");

// DIRECCIONES PARA REGISTRAR LA UBICACIÓN DEL PACIENTE

type Direccion = "Norte" | "Sur" | "Este" | "Oeste";

const direccion1: Direccion = "Norte";
console.log(`Dirección del paciente 1: ${direccion1}`);

const direccion2: Direccion = "Este";
console.log(`Dirección del paciente 2: ${direccion2}`);

// TIPOS LITERALES PARA CALIFICAR UN NIVEL NUTRICIONAL

type NivelNutricional = 1 | 2 | 3 | 4 | 5 | 6;

const nivel: NivelNutricional = 4;
console.log(`Nivel nutricional registrado: ${nivel}`);
