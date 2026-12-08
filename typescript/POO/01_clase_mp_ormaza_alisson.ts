class Paciente {
    nombre: string;
    caloriasDisponibles: number;

    constructor(nombre: string, caloriasDisponibles: number) {
        this.nombre = nombre;
        this.caloriasDisponibles = caloriasDisponibles;
    }

    registrarConsumo(consumo: number, reserva: number): void {
        if (consumo > this.caloriasDisponibles) {
            throw new Error('El consumo no puede ser mayor que las calorías disponibles.');
        }

        this.caloriasDisponibles -= consumo + reserva;

        console.log(`${this.nombre} ha registrado su consumo. Calorías restantes: ${this.caloriasDisponibles} kcal`);
    }
}


const paciente1 = new Paciente('María', 7000);
const paciente2 = new Paciente('Carlos', 5000);
const paciente3 = new Paciente('Andrea', 6000);

console.log('Nombre del paciente:', paciente1.nombre);
console.log('Calorías disponibles:', paciente1.caloriasDisponibles);

paciente1.registrarConsumo(3000, 1000);
