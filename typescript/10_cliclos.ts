const lecturasRadar:number[]=[100,200,300,400,500,600,700,800,900,1000];

let objetivosValidos:number=0;
let objetivosEnAlcance:number=0;
let lecturasInvalidos:number=0;

for (const distancia of lecturasRadar) {
    if (distancia <0) {
        lecturasInvalidos++;
        console.log(`Lectura inválida: ${distancia}`);
    } else if (distancia <= 1000) {
        objetivosEnAlcance++;
        console.log(`Objetivo válido en alcance: ${distancia}`);
    } else {
        objetivosValidos++;
        console.log(`Objetivo fuera de alcance: ${distancia}`);
    }
}

console.log(`Total de objetivos válidos: ${objetivosValidos}`);
console.log(`Total de objetivos en alcance: ${objetivosEnAlcance}`);
console.log(`Total de lecturas inválidas: ${lecturasInvalidos}`);
