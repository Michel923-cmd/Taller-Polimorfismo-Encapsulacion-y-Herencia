class Profesional {
    #disponibilidad
    constructor(id, nombre, disponibilidad) {
        this.id = id
        this.nombre = nombre
        this.#disponibilidad = disponibilidad
    }
    getDisponibilidad() { return this.#disponibilidad }
    setDisponibilidad(nueva) { this.#disponibilidad = nueva }
    duracionConsulta() {
        console.log("Este método lo implementa cada especialidad")
    }
}

class General extends Profesional {
    duracionConsulta() {
        console.log("Consulta general - Duración: 20 minutos")
        return 20
    }
}

class Especialista extends Profesional {
    duracionConsulta() {
        console.log("Consulta especializada - Duración: 45 minutos")
        return 45
    }
}

let profesionales = []
let citas = []

function agregarProfesional(p) {
    for (let i = 0; i < profesionales.length; i++) {
        if (profesionales[i].id === p.id) {
            console.log("Error: ya existe profesional con id " + p.id)
            return
        }
    }
    profesionales.push(p)
    console.log("Profesional " + p.nombre + " agregado")
}

function agendarCita(idProfesional, fecha, hora) {
    if (fecha === "" || hora === "") {
        console.log("Error: fecha y hora son obligatorias")
        return
    }
    for (let i = 0; i < profesionales.length; i++) {
        if (profesionales[i].id === idProfesional) {
            if (profesionales[i].getDisponibilidad() === "ocupado") {
                console.log("Error: el profesional " + idProfesional + " no está disponible")
                return
            }
            for (let j = 0; j < citas.length; j++) {
                if (citas[j].fecha === fecha && citas[j].hora === hora &&
                    citas[j].idProfesional === idProfesional) {
                    console.log("Error: horario ocupado")
                    return
                }
            }
            profesionales[i].setDisponibilidad("ocupado")
            citas.push({ idProfesional: idProfesional, fecha: fecha, hora: hora })
            profesionales[i].duracionConsulta()
            console.log("Cita agendada con " + profesionales[i].nombre)
            return
        }
    }
    console.log("Error: no existe profesional con id " + idProfesional)
}

console.log("VÁLIDOS")
let doc1 = new General("M01", "Dr. Pérez", "disponible")
let doc2 = new Especialista("M02", "Dra. López", "disponible")
agregarProfesional(doc1)
agregarProfesional(doc2)
agendarCita("M01", "2025-06-10", "10:00")
agendarCita("M02", "2025-06-10", "11:00")

console.log("ERRORES")
agregarProfesional(new General("M01", "Otro", "disponible"))  
agendarCita("M01", "2025-06-11", "10:00")                    
agendarCita("M99", "2025-06-10", "09:00")                     
agendarCita("M02", "", "12:00")                               