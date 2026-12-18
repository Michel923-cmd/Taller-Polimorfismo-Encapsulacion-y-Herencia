class Servicio {
    #tarifaBase
    constructor(codigo, descripcion, tarifaBase) {
        this.codigo = codigo
        this.descripcion = descripcion
        this.#tarifaBase = tarifaBase
    }
    getTarifaBase() { return this.#tarifaBase }
    setTarifaBase(nueva) { this.#tarifaBase = nueva }
    calcularCosto(horas) {
        console.log("Este método lo implementa cada tipo de servicio")
    }
}

class Electricidad extends Servicio {
    calcularCosto(horas) {
        let costo = this.getTarifaBase() * horas + 20000
        console.log("Electricidad " + this.descripcion + " - Costo: $" + costo)
        return costo
    }
}

class Plomeria extends Servicio {
    calcularCosto(horas) {
        let costo = this.getTarifaBase() * horas + 15000
        console.log("Plomería " + this.descripcion + " - Costo: $" + costo)
        return costo
    }
}

class Mantenimiento extends Servicio {
    calcularCosto(horas) {
        let costo = this.getTarifaBase() * horas
        console.log("Mantenimiento " + this.descripcion + " - Costo: $" + costo)
        return costo
    }
}

let servicios = []
let ordenes = []

function agregarServicio(s) {
    if (s.getTarifaBase() <= 0) {
        console.log("Error: la tarifa debe ser mayor a cero")
        return
    }
    for (let i = 0; i < servicios.length; i++) {
        if (servicios[i].codigo === s.codigo) {
            console.log("Error: ya existe servicio con código " + s.codigo)
            return
        }
    }
    servicios.push(s)
    console.log("Servicio " + s.codigo + " agregado")
}

function crearOrden(codigoServicio, cliente, horas) {
    if (cliente === "") {
        console.log("Error: la orden debe tener cliente")
        return
    }
    if (horas <= 0) {
        console.log("Error: las horas deben ser mayores a cero")
        return
    }
    for (let i = 0; i < ordenes.length; i++) {
        if (ordenes[i].cliente === cliente && ordenes[i].codigoServicio === codigoServicio) {
            console.log("Error: ya existe una orden para ese cliente y servicio")
            return
        }
    }
    for (let i = 0; i < servicios.length; i++) {
        if (servicios[i].codigo === codigoServicio) {
            let costo = servicios[i].calcularCosto(horas)
            ordenes.push({ codigoServicio: codigoServicio, cliente: cliente, costo: costo })
            console.log("Orden creada para " + cliente)
            return
        }
    }
    console.log("Error: no existe servicio con código " + codigoServicio)
}

console.log("VÁLIDOS")
let elec1 = new Electricidad("S01", "Instalación de luz", 30000)
let plom1 = new Plomeria("S02", "Reparación de fuga", 25000)
agregarServicio(elec1)
agregarServicio(plom1)
crearOrden("S01", "Casa de Ana", 2)
crearOrden("S02", "Apartamento de Luis", 3)

console.log("ERRORES")
agregarServicio(new Electricidad("S01", "Otra", 20000))     
agregarServicio(new Plomeria("S03", "Fuga", -1000))         
crearOrden("S01", "Casa de Ana", 2)                        
crearOrden("S99", "Cliente X", 1)                           
crearOrden("S02", "", 2)                                    