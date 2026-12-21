// Declaración de arreglos

const numeros: number[] = [150, 200, 300, 450, 500];
console.log("Calorías de los alimentos:", numeros);

const nombres: string[] = ["Manzana", "Aguacate", "Zanahoria"];
console.log("Nombres de los alimentos:", nombres);

const booleanos: boolean[] = [true, false, true];
console.log("Disponibilidad de los alimentos:", booleanos);

// Accediendo a un elemento del arreglo

console.log("Calorías del primer alimento:", numeros[0]);
console.log("Nombre del segundo alimento:", nombres[1]);
console.log("Disponibilidad del primer alimento:", booleanos[0]);

// Modificando un elemento del arreglo

numeros[2] = 350;
console.log("Calorías modificadas:", numeros);

// Incluyendo un nuevo elemento al arreglo

nombres.push("Brócoli");
console.log("Nombres de alimentos modificados:", nombres);

// Eliminando un elemento del arreglo

booleanos.pop();
console.log("Disponibilidad modificada:", booleanos);

// Longitud de los arreglos

console.log("Cantidad de valores nutricionales:", numeros.length);
console.log("Cantidad de alimentos:", nombres.length);
console.log("Cantidad de disponibilidades:", booleanos.length);

// Declaración del tipo Alimento

type Alimento = {
    id: number;
    nombre: string;
    calorias: number;
    disponible: boolean;
};

// Creación de objetos de tipo Alimento

const alimento1: Alimento = {
    id: 1,
    nombre: "Manzana",
    calorias: 95,
    disponible: true
};

console.log("Alimento 1:", alimento1);

const alimento2: Alimento = {
    id: 2,
    nombre: "Aguacate",
    calorias: 160,
    disponible: false
};

console.log("Alimento 2:", alimento2);

const alimento3: Alimento = {
    id: 3,
    nombre: "Zanahoria",
    calorias: 41,
    disponible: true
};

console.log("Alimento 3:", alimento3);

// Creación de un arreglo de alimentos

const alimentos: Alimento[] = [alimento1, alimento2, alimento3];
console.log("Arreglo de alimentos:", alimentos);

// Creación de un catálogo de alimentos

const catalogo: Alimento[] = [
    { id: 1, nombre: "Manzana", calorias: 95, disponible: true },
    { id: 2, nombre: "Aguacate", calorias: 160, disponible: false },
    { id: 3, nombre: "Zanahoria", calorias: 41, disponible: true }
];

console.log("Catálogo de alimentos:", catalogo);

// Accediendo a los elementos del catálogo

if (catalogo.length > 0) {
    console.log("Primer alimento del catálogo:", catalogo[0]);
}

if (catalogo.length > 1) {
    console.log("Nombre del segundo alimento:", catalogo[1]?.nombre);
}

if (catalogo.length > 2) {
    console.log("Calorías del tercer alimento:", catalogo[2]?.calorias);
}

// Filtrando alimentos disponibles

const alimentosDisponibles: Alimento[] = alimentos.filter(
    alimento => alimento.disponible
);

console.log("Alimentos disponibles:", alimentosDisponibles);

// Mapeando los nombres de los alimentos

const nombresAlimentos: string[] = alimentos.map(
    alimento => alimento.nombre
);

console.log("Nombres de los alimentos:", nombresAlimentos);
