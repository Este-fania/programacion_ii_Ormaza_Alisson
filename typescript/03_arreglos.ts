
 // Declaración de arreglos

const numeros: number[] = [1, 2, 3, 4, 5];
console.log("Arreglo de números:", numeros);

const nombres: string[] = ["Juan", "María", "Pedro"];
console.log("Arreglo de nombres:", nombres);

const booleanos: boolean[] = [true, false, true];
console.log("Arreglo de booleanos:", booleanos);

// Accediendo a un elemento del arreglo

console.log("Primer número del arreglo:", numeros[0]);
console.log("Segundo nombre del arreglo:", nombres[1]);
console.log("Primer valor booleano del arreglo:", booleanos[0]);

// Modificando un elemento del arreglo

numeros[2] = 10;
console.log("Arreglo de números modificado:", numeros);

// Incluyendo un nuevo elemento al arreglo

nombres.push("Ana");
console.log("Arreglo de nombres modificado:", nombres);

// Eliminando un elemento del arreglo

booleanos.pop();
console.log("Arreglo de booleanos modificado:", booleanos);

// Longitud de los arreglos

console.log("Longitud del arreglo de números:", numeros.length);
console.log("Longitud del arreglo de nombres:", nombres.length);
console.log("Longitud del arreglo de booleanos:", booleanos.length);

// Declaración del tipo Producto

type Producto = {
    id: number;
    nombre: string;
    precio: number;
    disponible: boolean;
};

// Creación de objetos de tipo Producto

const producto1: Producto = {
    id: 1,
    nombre: "Laptop",
    precio: 1000,
    disponible: true
};

console.log("Producto 1:", producto1);

const producto2: Producto = {
    id: 2,
    nombre: "Mouse",
    precio: 50,
    disponible: false
};

console.log("Producto 2:", producto2);

const producto3: Producto = {
    id: 3,
    nombre: "Teclado",
    precio: 100,
    disponible: true
};

console.log("Producto 3:", producto3);

// Creación de un arreglo de productos

const productos: Producto[] = [producto1, producto2, producto3];
console.log("Arreglo de productos:", productos);

// Creación de un catálogo de productos

const catalogo: Producto[] = [
    { id: 1, nombre: "Laptop", precio: 1000, disponible: true },
    { id: 2, nombre: "Mouse", precio: 50, disponible: false },
    { id: 3, nombre: "Teclado", precio: 100, disponible: true }
];

console.log("Catálogo de productos:", catalogo);

// Accediendo a los elementos del catálogo

if (catalogo.length > 0) {
    console.log("Primer producto del catálogo:", catalogo[0]);
}

if (catalogo.length > 1) {
    console.log("Nombre del segundo producto:", catalogo[1]?.nombre);
}

if (catalogo.length > 2) {
    console.log("Precio del tercer producto:", catalogo[2]?.precio);
}

// Filtrando productos disponibles

const productosDisponibles: Producto[] = productos.filter(
    producto => producto.disponible
);

console.log("Productos disponibles:", productosDisponibles);

// Mapeando los nombres de los productos

const nombresProductos: string[] = productos.map(
    producto => producto.nombre
);

console.log("Nombres de los productos:", nombresProductos);
