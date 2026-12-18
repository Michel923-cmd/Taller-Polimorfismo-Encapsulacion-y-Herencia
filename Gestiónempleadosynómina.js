class Empleado {
    #salarioBase
    constructor(id, nombre, salarioBase) {
        this.id = id
        this.nombre = nombre
        this.#salarioBase = salarioBase
    }
    getSalarioBase() { return this.#salarioBase }
    setSalarioBase(nuevo) { this.#salarioBase = nuevo }
    calcularPago() {
        console.log("Este método lo implementa cada tipo de empleado")
    }
}

class Planta extends Empleado {
    calcularPago() {
        let pago = this.getSalarioBase() + 100000  
        console.log("Empleado de planta " + this.nombre + " - Pago: $" + pago)
        return pago
    }
}

class Contratista extends Empleado {
    constructor(id, nombre, tarifaHora, horas) {
        super(id, nombre, tarifaHora)
        this.horas = horas
    }
    calcularPago() {
        let pago = this.getSalarioBase() * this.horas
        console.log("Contratista " + this.nombre + " - Pago: $" + pago)
        return pago
    }
}

let empleados = []

function agregarEmpleado(e) {
    if (e.getSalarioBase() <= 0) {
        console.log("Error: el salario o tarifa debe ser mayor a cero")
        return
    }
    for (let i = 0; i < empleados.length; i++) {
        if (empleados[i].id === e.id) {
            console.log("Error: ya existe empleado con id " + e.id)
            return
        }
    }
    empleados.push(e)
    console.log("Empleado " + e.nombre + " agregado")
}

function listarPagos() {
    console.log("--- LISTADO DE PAGOS ---")
    empleados.forEach(function(e) {
        e.calcularPago()
    })
}

console.log("VÁLIDOS")
let emp1 = new Planta("E01", "Carlos", 1500000)
let emp2 = new Contratista("E02", "María", 50000, 40)
agregarEmpleado(emp1)
agregarEmpleado(emp2)
listarPagos()

console.log("ERRORES")
agregarEmpleado(new Planta("E01", "Otro", 1000000))    
agregarEmpleado(new Planta("E03", "Pedro", -5000))     
agregarEmpleado(new Contratista("E04", "Ana", 0, 10)) 