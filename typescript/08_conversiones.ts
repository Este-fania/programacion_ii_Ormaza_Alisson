const energiaRecibida = "8500";
const recargaEnergia: number = 1500;

// Conversión de string a number usando parseInt
const energiaTotal = parseInt(energiaRecibida) + recargaEnergia;
console.log(`Energía total: ${energiaTotal}`);

//convesrsion de string a numero usando number
const energiaTotalNumero = Number(energiaRecibida) + recargaEnergia;
console.log(`Energía total (usando Number): ${energiaTotalNumero}`);
//otra froma de conversion usando el operador unario +
const energiaTotal2 = +energiaRecibida + recargaEnergia;
console.log(`Energía total (usando operador +): ${energiaTotal2}`);

//conversion de numero a string 
const energiaTotalString = energiaTotal.toString();
console.log(`Energía total (convertido a string): ${energiaTotalString}`);

//flotante
const energiaTotalString2 ="255.7";
const energiaTotalFloat = parseFloat(energiaTotalString2) + recargaEnergia;
console.log(`Energía total (usando parseFloat): ${energiaTotalFloat}`);

