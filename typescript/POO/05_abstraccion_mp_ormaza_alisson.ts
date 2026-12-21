abstract class ConsultaDietetica {
    constructor(
        public nombre: string,
        protected capacidad: number,
        protected eficiencia: number
    ) {

    }

    abstract calcularTiempoConsulta(horas: number): number;
    abstract calcularCosto(horas: number): number;

    mostrarInformacion(): void {
        console.log(`Consulta: ${this.nombre}`);
        console.log(`Capacidad: ${this.capacidad}`);
        console.log(`Eficiencia: ${this.eficiencia}`);
    }
}

class ConsultaPresencial extends ConsultaDietetica {
    override calcularTiempoConsulta(horas: number): number {
        return horas * 60;
    }

    override calcularCosto(horas: number): number {
        return horas * 25;
    }
}

class ConsultaVirtual extends ConsultaDietetica {
    override calcularTiempoConsulta(horas: number): number {
        return horas * 45;
    }

    override calcularCosto(horas: number): number {
        return horas * 15;
    }
}

const presencial = new ConsultaPresencial(
    "Consulta Nutricional Presencial", 10, 90
);

const virtual = new ConsultaVirtual(
    "Consulta Nutricional Virtual", 15, 75
);

console.log(presencial.calcularTiempoConsulta(2));
console.log(presencial.calcularCosto(2));
presencial.mostrarInformacion();

console.log(virtual.calcularTiempoConsulta(2));
console.log(virtual.calcularCosto(2));
virtual.mostrarInformacion();
