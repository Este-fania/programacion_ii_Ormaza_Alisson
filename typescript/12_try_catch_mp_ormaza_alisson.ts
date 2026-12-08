console.log('Iniciando sistema de nutrición...');

try {
    const lectura = '{"paciente": "María", "calorias": 1800}';
    const datos = JSON.parse(lectura);

    console.log('Datos del paciente leídos correctamente:', datos);

} catch (error) {
    console.error('Error al leer los datos del paciente:', error);

} finally {
    console.log('Finalizando sistema de nutrición...');
}

console.log('Sistema de nutrición finalizado.');

function calcularCaloriasRestantes(
    caloriasDisponibles: number,
    caloriasConsumidas: number,
    reserva: number
): number {

    if (caloriasConsumidas > caloriasDisponibles) {
        throw new Error('Las calorías consumidas no pueden ser mayores que las calorías disponibles');
    }

    return caloriasDisponibles - caloriasConsumidas - reserva;
}

try {
    const caloriasRestantes = calcularCaloriasRestantes(7000, 13000, 1000);

    console.log(`Calorías restantes: ${caloriasRestantes} kcal`);

} catch (error) {
    console.error('Error al calcular las calorías restantes:', error);
}
