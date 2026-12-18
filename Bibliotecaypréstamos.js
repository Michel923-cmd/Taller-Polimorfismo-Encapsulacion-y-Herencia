class Recurso {
    #disponible
    constructor(codigo, titulo, disponible) {
        this.codigo = codigo
        this.titulo = titulo
        this.#disponible = disponible
    }
    getDisponible() { return this.#disponible }
    setDisponible(nuevo) { this.#disponible = nuevo }
    plazoPrestamo() {
        console.log("Este método lo implementa cada tipo de recurso")
    }
}

class LibroImpreso extends Recurso {
    plazoPrestamo() {
        console.log("Libro impreso " + this.titulo + " - Plazo: 15 días")
        return 15
    }
}

class RecursoDigital extends Recurso {
    plazoPrestamo() {
        console.log("Recurso digital " + this.titulo + " - Plazo: 7 días")
        return 7
    }
}

let recursos = []
let prestamos = []

function agregarRecurso(r) {
    for (let i = 0; i < recursos.length; i++) {
        if (recursos[i].codigo === r.codigo) {
            console.log("Error: ya existe recurso con código " + r.codigo)
            return
        }
    }
    recursos.push(r)
    console.log("Recurso " + r.titulo + " agregado")
}

function prestar(codigo) {
    for (let i = 0; i < recursos.length; i++) {
        if (recursos[i].codigo === codigo) {
            if (recursos[i].getDisponible() === false) {
                console.log("Error: el recurso " + codigo + " no está disponible")
                return
            }
            recursos[i].setDisponible(false)
            recursos[i].plazoPrestamo()
            prestamos.push({ codigo: codigo })
            console.log("Préstamo realizado")
            return
        }
    }
    console.log("Error: no existe recurso con código " + codigo)
}

function devolver(codigo) {
    for (let i = 0; i < prestamos.length; i++) {
        if (prestamos[i].codigo === codigo) {
            for (let j = 0; j < recursos.length; j++) {
                if (recursos[j].codigo === codigo) {
                    recursos[j].setDisponible(true)
                }
            }
            prestamos.splice(i, 1)
            console.log("Devolución exitosa de " + codigo)
            return
        }
    }
    console.log("Error: no hay préstamo activo para " + codigo)
}

console.log("VÁLIDOS")
let lib1 = new LibroImpreso("L01", "Cien años de soledad", true)
let dig1 = new RecursoDigital("D01", "Curso de JS", true)
agregarRecurso(lib1)
agregarRecurso(dig1)
prestar("L01")
prestar("D01")
devolver("L01")

console.log("ERRORES")
agregarRecurso(new LibroImpreso("L01", "Otro libro", true))  
prestar("D01")                                                
devolver("L01")                                              
prestar("X99")                                               