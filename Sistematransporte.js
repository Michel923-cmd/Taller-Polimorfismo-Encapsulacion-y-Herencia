class Vehiculo {
    #capacidad
    constructor(placa, capacidad, estado) {
        this.placa = placa
        this.#capacidad = capacidad
        this.estado = estado
    }
    getCapacidad() { return this.#capacidad }
    setCapacidad(nueva) { this.#capacidad = nueva }
    costoViaje(distancia) {
        console.log("Este método lo implementa cada vehículo")
    }
}

class Automovil extends Vehiculo {
    costoViaje(distancia) {
        let costo = distancia * 2000
        console.log("Automóvil " + this.placa + " - Costo: $" + costo)
        return costo
    }
}

class Motocicleta extends Vehiculo {
    costoViaje(distancia) {
        let costo = distancia * 1200
        console.log("Motocicleta " + this.placa + " - Costo: $" + costo)
        return costo
    }
}

class Bicicleta extends Vehiculo {
    costoViaje(distancia) {
        let costo = distancia * 500
        console.log("Bicicleta " + this.placa + " - Costo: $" + costo)
        return costo
    }
}

let vehiculos = []
let viajes = []

function agregarVehiculo(v) {
    if (v.getCapacidad() <= 0) {
        console.log("Error: la capacidad debe ser mayor a cero")
        return
    }
    for (let i = 0; i < vehiculos.length; i++) {
        if (vehiculos[i].placa === v.placa) {
            console.log("Error: ya existe vehículo con placa " + v.placa)
            return
        }
    }
    vehiculos.push(v)
    console.log("Vehículo " + v.placa + " agregado")
}

function asignarViaje(placa, distancia) {
    if (distancia <= 0) {
        console.log("Error: la distancia debe ser mayor a cero")
        return
    }
    for (let i = 0; i < vehiculos.length; i++) {
        if (vehiculos[i].placa === placa) {
            if (vehiculos[i].estado === "ocupado") {
                console.log("Error: el vehículo " + placa + " está ocupado")
                return
            }
            vehiculos[i].estado = "ocupado"
            let costo = vehiculos[i].costoViaje(distancia)
            viajes.push({ placa: placa, distancia: distancia, costo: costo })
            return
        }
    }
    console.log("Error: no existe vehículo con placa " + placa)
}

console.log("VÁLIDOS")
let auto1 = new Automovil("ABC123", 4, "disponible")
let moto1 = new Motocicleta("XYZ789", 2, "disponible")
let bici1 = new Bicicleta("BICI01", 1, "disponible")
agregarVehiculo(auto1)
agregarVehiculo(moto1)
agregarVehiculo(bici1)
asignarViaje("ABC123", 10)
asignarViaje("XYZ789", 5)
asignarViaje("BICI01", 3)

console.log("ERRORES")
agregarVehiculo(new Automovil("ABC123", 4, "disponible"))  
agregarVehiculo(new Automovil("NEW01", 0, "disponible"))    
asignarViaje("ABC123", 5)                                  
asignarViaje("NOEXISTE", 5)                                 
asignarViaje("XYZ789", -2)                                 