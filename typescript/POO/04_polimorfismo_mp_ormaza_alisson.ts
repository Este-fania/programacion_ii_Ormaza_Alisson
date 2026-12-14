class ConsultaDietetica {
    constructor(
        public nombrePaciente: string,
        protected calorias: number
    ) {

    }

    obtenerCalorias(): number {
        return this.calorias;
    }

    agregarCalorias(cantidad: number = 200): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("Cantidad de calorias invalida");
        }
        this.calorias += cantidad;
    }

    descontarCalorias(cantidad: number): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("Descuento de calorias invalido");
        }
        if (cantidad > this.calorias) {
            throw new Error("Calorias insuficientes");
        }
        this.calorias -= cantidad;
    }

    registrarConsulta(): number {
        this.descontarCalorias(100);
        return 200;
    }
}

class ConsultaPerdidaPeso extends ConsultaDietetica {
    constructor(calorias: number) {
        super("Paciente perdida de peso", calorias);
    }

    registrarEjercicio(): number {
        const consumo = 300;
        this.descontarCalorias(consumo);
        return 300;
    }

    override registrarConsulta(): number {
        this.descontarCalorias(400);
        return 500;
    }
}

class ConsultaGananciaPeso extends ConsultaDietetica {
    constructor(calorias: number) {
        super("Paciente ganancia de peso", calorias);
    }

    registrarAlimentacion(): number {
        this.agregarCalorias(500);
        return 500;
    }

    override registrarConsulta(): number {
        this.agregarCalorias(300);
        return 600;
    }
}

const paciente1 = new ConsultaPerdidaPeso(2000);
const paciente2 = new ConsultaGananciaPeso(1800);

console.log(paciente1.registrarConsulta());
console.log(paciente2.registrarConsulta());
