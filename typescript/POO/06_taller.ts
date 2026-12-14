const servicios = [
    {
        placa: "PBA-1234",
        marca: "Toyota",
        tipo: "mantenimiento",
        horas: 3,
        repuestos: 80
    },
    {
        placa: "PBC-5678",
        marca: "Chevrolet",
        tipo: "reparacion",
        horas: 5,
        repuestos: 250
    },
    {
        placa: "PBD-9012",
        marca: "Kia",
        tipo: "mantenimiento",
        horas: 2,
        repuestos: 45
    },
    {
        placa: "PBE-3456",
        marca: "Hyundai",
        tipo: "reparacion",
        horas: 8,
        repuestos: 400
    },
    {
        placa: "PBF-7890",
        marca: "Mazda",
        tipo: "diagnostico",
        horas: 2,
        repuestos: 0
    }
];


class ServicioMecanico{
    public placa:string;
    public marca:string;
    public tipo:string;
    public horas:number;
    public repuestos:number;
    constructor(
        placa: string,
        marca:string,
        tipo:string,
        horas:number,
        repuestos:number
    ){
        this.placa=placa;
        this.marca=marca;
        this.tipo=tipo;
        this.horas=horas;
        this.repuestos=repuestos;
    }
    calcularManoObra():number{
        let tarifa:number=0;
        switch(this.tipo){
            case "mantenimiento":
                tarifa=20;
                break;
            case "reparacion":
                tarifa=35;
                break;
            case "diagnostico":
                tarifa=15;
                break;
            default:
                throw new Error("Servicio no válido");
        }
        return this.horas * tarifa;
    }

    calculaSubtotal():number{
        return this.repuestos * this.calcularManoObra();
    }
    calcularDescuento (): number{
        const subtotal= this.calculaSubtotal();
        if (subtotal>= 500){
            return subtotal * 0.15;
        } else if (subtotal>=200){
            return subtotal * 0.1;
        }else {
            return 0;
        }
    }

    calcularIVA():number{
        const baseImponible= this.calculaSubtotal()-this.calcularDescuento();
        return baseImponible*0.15;
    }

    calcularTotal (): number{
        return this.calculaSubtotal() - this.calcularDescuento() + this.calcularIVA()
    }

}

const ordenes: ServicioMecanico[]= servicios.map(
    servicio=> new ServicioMecanico(
        servicio.placa,
        servicio.marca,
        servicio.tipo,
        servicio.horas,
        servicio.repuestos
    )
)

const facturas = ordenes.map(
    orden=>({
        placa:orden.placa,
        marca:orden.marca,
        repuestos:orden.repuestos,
        manoObra:orden.calcularManoObra(),
        subTotal:orden.calculaSubtotal(),
        descuento: orden.calcularDescuento(),
        iva: orden.calcularIVA(),
        total:orden.calcularTotal(),
        servicios:orden
    })
);

console.table(facturas);
let contador:number=1;
let totalFacturasFor: number=0;
let objetoMayor:any;

for(let factura of facturas){
    console.log("Placa: ", factura.placa);
    console.log("Marca: ", factura.marca);
    console.log("Repuestos: ", factura.repuestos);
    console.log("Mano de obra: ", factura.manoObra);
    console.log("SubTotal: ", factura.subTotal);
    console.log("Descuento: ", factura.descuento);
    console.log("IVA: " , factura.iva);
    console.log("Total: ", factura.total);
    contador ++;
    totalFacturasFor+= factura.total;
    if ((objetoMayor && factura.total  > objetoMayor.total )|| !objetoMayor ){
        objetoMayor = factura;
    }
}

const totalFacturas = facturas.reduce((acumulador , factura)=> acumulador + factura.total,0);
console.log("Total Facturas: ", totalFacturas.toFixed(2));
console.log("Total Facturas con For: ", totalFacturasFor.toFixed(2));
const promedioFacturacion: number = totalFacturas/facturas.length;
console.log(`Promedio : ${promedioFacturacion.toFixed(2)}`);
const mayorFactura= facturas.reduce((mayor,actual)=>{
    if(actual.total>mayor.total){
        return actual;
    }else{
        return mayor
    }
});

console.log("Factura con Mayor Monto: Placa", mayorFactura.placa,"Marca: ", mayorFactura.marca);
console.log("Factura con Mayor Monto con For:  Placa:",objetoMayor.placa , "Marca: ", objetoMayor.marca);
let contadorMantenimiento : number=0;
let contadorReparacion : number=0;
let contadorDiagnostico : number=0;
for (let servicio of servicios){
    if(servicio.tipo=="mantenimiento"){
        contadorMantenimiento++;
    }else if(servicio.tipo=="reparacion"){
        contadorReparacion++;
    }else if(servicio.tipo=="diagnostico"){
        contadorDiagnostico++;
    }
}

console.log("Total Servicio Tipo Mantenimiento: ",contadorMantenimiento);
console.log("Total Servicio Tipo Reparacion: ",contadorReparacion);
console.log("Total Servicio Tipo Mantenimiento: ",contadorDiagnostico);

const vehiculosDescuentos: any [] = facturas.filter(factura=>factura.descuento>0);
const reporteDescuento: any[] = vehiculosDescuentos.map(
    factura=>({
        placa:factura.placa,
        marca:factura.marca,
        descuento: factura.descuento
    })
)
console.table(reporteDescuento);