type perfilPaciente = {
    nombre: string;
    edad: number;
    correo: string;
    activo: boolean;
};

const paciente: perfilPaciente = {
    nombre: "María",
    edad: 25,
    correo: "maria@example.com",
    activo: true
};

console.log(`Perfil del paciente: ${paciente.nombre}, edad: ${paciente.edad}, correo: ${paciente.correo}, activo: ${paciente.activo}`);


interface Alimento {
    id: number;
    nombre: string;
    calorias: number;
    disponible: boolean;
}


const alimento1: Alimento = {
    id: 1,
    nombre: "Manzana",
    calorias: 95,
    disponible: true
};

console.log(`Alimento 1: ${alimento1.nombre}, calorías: ${alimento1.calorias}, disponible: ${alimento1.disponible}`);

const alimento2: Alimento = {
    id: 2,
    nombre: "Aguacate",
    calorias: 160,
    disponible: false
};

console.log(`Alimento 2: ${alimento2.nombre}, calorías: ${alimento2.calorias}, disponible: ${alimento2.disponible}`);


const alimentos: Array<Alimento> = [alimento1, alimento2];

console.log("Arreglo de alimentos:");

alimentos.forEach((alimento) => {
    console.log(`- ${alimento.nombre}, calorías: ${alimento.calorias}, disponible: ${alimento.disponible}`);
});
