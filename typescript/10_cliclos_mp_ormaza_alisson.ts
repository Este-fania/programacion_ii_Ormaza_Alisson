const lecturasCalorias: number[] = [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000];

let registrosValidos: number = 0;
let alimentosEnRango: number = 0;
let lecturasInvalidas: number = 0;

for (const calorias of lecturasCalorias) {
    if (calorias < 0) {
        lecturasInvalidas++;
        console.log(`Lectura inválida: ${calorias}`);
    } else if (calorias <= 1000) {
        alimentosEnRango++;
        console.log(`Alimento dentro del rango establecido: ${calorias}`);
    } else {
        registrosValidos++;
        console.log(`Alimento fuera del rango establecido: ${calorias}`);
    }
}

console.log(`Total de registros fuera del rango: ${registrosValidos}`);
console.log(`Total de alimentos dentro del rango: ${alimentosEnRango}`);
console.log(`Total de lecturas inválidas: ${lecturasInvalidas}`);
