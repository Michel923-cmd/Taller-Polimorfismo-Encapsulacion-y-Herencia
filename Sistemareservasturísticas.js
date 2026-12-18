class Reserva {
    #precio
    constructor(codigo, cliente, fecha, precio) {
        this.codigo = codigo
        this.cliente = cliente
        this.fecha = fecha
        this.#precio = precio
    }
    getPrecio() { return this.#precio }
    setPrecio(nuevo) { this.#precio = nuevo }
    calcularCosto() {
        console.log("Este método lo implementa cada tipo de reserva")
    }
    cancelar() {
        console.log("Este método lo implementa cada tipo de reserva")
    }
}

class Hotel extends Reserva {
    calcularCosto() {
        let costo = this.getPrecio() * 1.19  
        console.log("Reserva hotel " + this.codigo + " - Costo: $" + costo)
        return costo
    }
    cancelar() {
        let penalidad = this.getPrecio() * 0.5
        console.log("Cancelación de hotel " + this.codigo + " - Penalidad: $" + penalidad)
        return penalidad
    }
}

class Tour extends Reserva {
    calcularCosto() {
        let costo = this.getPrecio() + 50000  
        console.log("Reserva tour " + this.codigo + " - Costo: $" + costo)
        return costo
    }
    cancelar() {
        let penalidad = this.getPrecio() * 0.3
        console.log("Cancelación de tour " + this.codigo + " - Penalidad: $" + penalidad)
        return penalidad
    }
}

let reservas = []

function agregarReserva(r) {
    if (r.getPrecio() <= 0) {
        console.log("Error: el precio debe ser mayor a cero")
        return
    }
    if (r.fecha === "") {
        console.log("Error: la fecha es obligatoria")
        return
    }
    for (let i = 0; i < reservas.length; i++) {
        if (reservas[i].codigo === r.codigo) {
            console.log("Error: ya existe reserva con código " + r.codigo)
            return
        }
    }
    reservas.push(r)
    console.log("Reserva " + r.codigo + " agregada")
}

function cancelarReserva(codigo) {
    for (let i = 0; i < reservas.length; i++) {
        if (reservas[i].codigo === codigo) {
            reservas[i].cancelar()
            reservas.splice(i, 1)
            console.log("Reserva " + codigo + " cancelada")
            return
        }
    }
    console.log("Error: no existe reserva con código " + codigo)
}

console.log("VÁLIDOS")
let hotel1 = new Hotel("R01", "Ana", "2025-07-15", 200000)
let tour1 = new Tour("R02", "Luis", "2025-07-20", 150000)
agregarReserva(hotel1)
agregarReserva(tour1)
hotel1.calcularCosto()
tour1.calcularCosto()
cancelarReserva("R01")

console.log("ERRORES")
agregarReserva(new Hotel("R02", "Otro", "2025-08-01", 100000)) 
agregarReserva(new Hotel("R03", "Pedro", "2025-08-01", -5000))  
agregarReserva(new Tour("R04", "María", "", 100000))         
cancelarReserva("R99")                                         