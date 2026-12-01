type coordenadas = [number, number];

const punto: coordenadas = [10, 20];
console.log('Coordenadas del punto:', punto);

const otraCoordenada: coordenadas = [30, 40];
console.log('Otra coordenada:', otraCoordenada);

//accediendo a los elementos de la tupla
console.log("X:", punto[0]);
console.log("Y:", punto[1]);

//modificando los elementos de la tupla
punto[0] = 15;
punto[1] = 25;
console.log('Coordenadas del punto modificadas:', punto);

//LONGITUD DE LA TUPLA
console.log("Longitud de la tupla:", punto.length);

//TUPLAS CON TIPOS DIFERENTES
type RGB = [number, number, number];
const color: RGB = [255, 0, 0];
console.log('Color RGB:', color);

//accediendo a los elemtos de la tupla
console.log("Rojo:", color[0]);
console.log("Verde:", color[1]);
console.log("Azul:", color[2]);

const a: [string, number] = ["edad", 30];
console.log('Tupla a:', a);

//accediendo a los elementos de la tupla
console.log("Etiqueta:", a[0]);
console.log("Valor:", a[1]);

//modificando los elementos de la tupla
a[0] = "altura";
a[1] = 180;
console.log('Tupla a modificada:', a);

const numeroA: number =10;
const numeroB: number =20;

const divisionResultado: [number,string] = numeroB ===0
      ? [0, "Error: División por cero"] 
      : [numeroA / numeroB, "exitoso"];

const [resultado, estado] = divisionResultado;
if (estado === "exitoso") {
    console.log("Resultado de la división:",resultado);
} 
console.log("resultado de la división:", resultado, "Estado:", estado);
