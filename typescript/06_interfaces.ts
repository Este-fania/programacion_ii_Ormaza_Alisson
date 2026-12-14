type perfil = {
    nombre: string;
    edad: number;
    correo: string;
    activo: boolean;
};

const usuario: perfil = {
    nombre: "Juan",
    edad: 30,
    correo: "juan@example.com",
    activo: true
};  

console.log('perfil 1: ${usuario.nombre}, edad: ${usuario.edad}, correo: ${usuario.correo}, activo: ${usuario.activo}');

interface producto {
    id: number;
    nombre: string;
    precio: number;          
    disponible: boolean;
}

const producto1: producto = {
    id: 1,
    nombre: "Laptop",
    precio: 1000,
    disponible: true
};

console.log('Producto 1: ${producto1.nombre}, precio: ${producto1.precio}, disponible: ${producto1.disponible}');

const producto2: producto = {
    id: 2,
    nombre: "Mouse",
    precio: 50,
    disponible: false
};

console.log('Producto 2: ${producto2.nombre}, precio: ${producto2.precio}, disponible: ${producto2.disponible}');

const produtos: Array<producto> = [producto1, producto2];
console.log("Arreglo de productos:");
produtos.forEach((prod) => {
    console.log('- ${prod.nombre}, precio: ${prod.precio}, disponible: ${prod.disponible}');
});

