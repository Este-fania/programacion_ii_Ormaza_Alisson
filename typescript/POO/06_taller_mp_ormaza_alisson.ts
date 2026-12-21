const consultas = [
    {
        cedula: "1723456789",
        paciente: "Ana Perez",
        tipo: "evaluacion",
        horas: 2,
        suplementos: 30
    },
    {
        cedula: "1712345678",
        paciente: "Carlos Lopez",
        tipo: "seguimiento",
        horas: 3,
        suplementos: 50
    },
    {
        cedula: "1709876543",
        paciente: "Maria Torres",
        tipo: "evaluacion",
        horas: 1,
        suplementos: 20
    },
    {
        cedula: "1724567890",
        paciente: "Luis Gomez",
        tipo: "plan_nutricional",
        horas: 4,
        suplementos: 100
    },
    {
        cedula: "1718765432",
        paciente: "Sofia Morales",
        tipo: "seguimiento",
        horas: 2,
        suplementos: 0
    }
];

class ConsultaDietetica {
    public cedula: string;
    public paciente: string;
    public tipo: string;
    public horas: number;
    public suplementos: number;

    constructor(
        cedula: string,
        paciente: string,
        tipo: string,
        horas: number,
        suplementos: number
    ) {
        this.cedula = cedula;
        this.paciente = paciente;
        this.tipo = tipo;
        this.horas = horas;
        this.suplementos = suplementos;
    }

    calcularCostoConsulta(): number {
        let tarifa: number = 0;

        switch (this.tipo) {
            case "evaluacion":
                tarifa = 25;
                break;
            case "seguimiento":
                tarifa = 15;
                break;
            case "plan_nutricional":
                tarifa = 35;
                break;
            default:
                throw new Error("Tipo de consulta no valido");
        }

        return this.horas * tarifa;
    }

    calcularSubtotal(): number {
        return this.suplementos + this.calcularCostoConsulta();
    }

    calcularDescuento(): number {
        const subtotal = this.calcularSubtotal();

        if (subtotal >= 150) {
            return subtotal * 0.15;
        } else if (subtotal >= 80) {
            return subtotal * 0.10;
        } else {
            return 0;
        }
    }

    calcularIVA(): number {
        const baseImponible =
            this.calcularSubtotal() - this.calcularDescuento();

        return baseImponible * 0.15;
    }

    calcularTotal(): number {
        return this.calcularSubtotal()
            - this.calcularDescuento()
            + this.calcularIVA();
    }
}

const ordenes: ConsultaDietetica[] = consultas.map(
    consulta => new ConsultaDietetica(
        consulta.cedula,
        consulta.paciente,
        consulta.tipo,
        consulta.horas,
        consulta.suplementos
    )
);

const facturas = ordenes.map(
    orden => ({
        cedula: orden.cedula,
        paciente: orden.paciente,
        suplementos: orden.suplementos,
        costoConsulta: orden.calcularCostoConsulta(),
        subTotal: orden.calcularSubtotal(),
        descuento: orden.calcularDescuento(),
        iva: orden.calcularIVA(),
        total: orden.calcularTotal(),
        servicios: orden
    })
);

console.table(facturas);

let contador: number = 1;
let totalFacturasFor: number = 0;
let objetoMayor: any;

for (let factura of facturas) {
    console.log("Paciente: ", factura.paciente);
    console.log("Cedula: ", factura.cedula);
    console.log("Suplementos: ", factura.suplementos);
    console.log("Costo consulta: ", factura.costoConsulta);
    console.log("Subtotal: ", factura.subTotal);
    console.log("Descuento: ", factura.descuento);
    console.log("IVA: ", factura.iva);
    console.log("Total: ", factura.total);

    contador++;
    totalFacturasFor += factura.total;

    if ((objetoMayor && factura.total > objetoMayor.total) || !objetoMayor) {
        objetoMayor = factura;
    }
}

const totalFacturas = facturas.reduce(
    (acumulador, factura) => acumulador + factura.total, 0
);

console.log("Total facturas: ", totalFacturas.toFixed(2));
console.log("Total facturas con For: ", totalFacturasFor.toFixed(2));

const promedioFacturacion: number =
    totalFacturas / facturas.length;

console.log(`Promedio: ${promedioFacturacion.toFixed(2)}`);

const mayorFactura = facturas.reduce((mayor, actual) => {
    if (actual.total > mayor.total) {
        return actual;
    } else {
        return mayor;
    }
});

console.log(
    "Factura con mayor monto: ",
    mayorFactura.paciente,
    "Cedula: ",
    mayorFactura.cedula
);

console.log(
    "Factura con mayor monto con For: ",
    objetoMayor.paciente,
    "Cedula: ",
    objetoMayor.cedula
);

let contadorEvaluacion: number = 0;
let contadorSeguimiento: number = 0;
let contadorPlanNutricional: number = 0;

for (let consulta of consultas) {
    if (consulta.tipo == "evaluacion") {
        contadorEvaluacion++;
    } else if (consulta.tipo == "seguimiento") {
        contadorSeguimiento++;
    } else if (consulta.tipo == "plan_nutricional") {
        contadorPlanNutricional++;
    }
}

console.log("Total evaluaciones: ", contadorEvaluacion);
console.log("Total seguimientos: ", contadorSeguimiento);
console.log("Total planes nutricionales: ", contadorPlanNutricional);

const pacientesDescuentos: any[] = facturas.filter(
    factura => factura.descuento > 0
);

const reporteDescuento: any[] = pacientesDescuentos.map(
    factura => ({
        cedula: factura.cedula,
        paciente: factura.paciente,
        descuento: factura.descuento
    })
);

console.table(reporteDescuento);
