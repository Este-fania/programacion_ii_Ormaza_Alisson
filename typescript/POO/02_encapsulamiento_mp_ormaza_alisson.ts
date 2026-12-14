class ConsultaDietetica {
    private caloriasConsumidas: number;
    private caloriasMaximas: number;

    constructor(
        caloriasConsumidas: number,
        caloriasMaximas: number
    ) {
        if (
            !Number.isFinite(caloriasMaximas) ||
            caloriasMaximas <= 0 ||
            !Number.isFinite(caloriasConsumidas) ||
            caloriasConsumidas < 0 ||
            caloriasConsumidas > caloriasMaximas
        ) {
            throw new Error("Configuracion calorica invalida");
        }
        this.caloriasMaximas = caloriasMaximas;
        this.caloriasConsumidas = caloriasConsumidas;
    }

    obtenerCalorias(): number {
        return this.caloriasConsumidas;
    }

    agregarCalorias(cantidad: number): void {
        if (cantidad <= 0 || !Number.isFinite(cantidad)) {
            throw new Error("Cantidad de calorias invalida");
        }

        if (this.caloriasConsumidas + cantidad > this.caloriasMaximas) {
            throw new Error("Limite maximo de calorias superado");
        }

        this.caloriasConsumidas += cantidad;
    }
    registrarActividadFisica(calorias: number): void {
        if (calorias <= 0 || !Number.isFinite(calorias)) {
            throw new Error("Cantidad de calorias invalida");
        }
        if (calorias > this.caloriasConsumidas) {
            throw new Error("Calorias insuficientes para descontar");
        }
        this.caloriasConsumidas -= calorias;
    }
}
const consulta = new ConsultaDietetica(1000, 1500);
try {
    consulta.agregarCalorias(300);
    consulta.agregarCalorias(400);

    console.log(consulta.obtenerCalorias());
} catch (error) {
    if (error instanceof Error) {
        console.log(error.message);
    }
}
