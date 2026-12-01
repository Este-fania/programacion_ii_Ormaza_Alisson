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
