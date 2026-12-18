class Mascota {
    #edad
    constructor(id, nombre, edad, estado) {
        this.id = id
        this.nombre = nombre
        this.#edad = edad
        this.estado = estado
    }
    getEdad() { return this.#edad }
    setEdad(nueva) { this.#edad = nueva }
    cuidados() {
        console.log("Este método lo implementa cada tipo de mascota")
    }
}

class Perro extends Mascota {
    cuidados() {
        console.log("Perro " + this.nombre + " - Necesita: 2 paseos diarios y alimento balanceado")
    }
}

class Gato extends Mascota {
    cuidados() {
        console.log("Gato " + this.nombre + " - Necesita: arenero limpio y alimento húmedo")
    }
}

let mascotas = []
let solicitudes = []

function agregarMascota(m) {
    if (m.getEdad() < 0) {
        console.log("Error: la edad no puede ser negativa")
        return
    }
    for (let i = 0; i < mascotas.length; i++) {
        if (mascotas[i].id === m.id) {
            console.log("Error: ya existe mascota con id " + m.id)
            return
        }
    }
    mascotas.push(m)
    console.log("Mascota " + m.nombre + " agregada")
}

function solicitarAdopcion(idMascota, adoptante) {
    if (adoptante === "") {
        console.log("Error: el nombre del adoptante es obligatorio")
        return
    }
    for (let i = 0; i < mascotas.length; i++) {
        if (mascotas[i].id === idMascota) {
            if (mascotas[i].estado === "adoptado") {
                console.log("Error: la mascota " + idMascota + " ya fue adoptada")
                return
            }
            mascotas[i].estado = "adoptado"
            solicitudes.push({ idMascota: idMascota, adoptante: adoptante })
            mascotas[i].cuidados()
            console.log("Adopción registrada por " + adoptante)
            return
        }
    }
    console.log("Error: no existe mascota con id " + idMascota)
}


console.log("VÁLIDOS")
let perro1 = new Perro("P01", "Firulais", 3, "disponible")
let gato1 = new Gato("G01", "Michi", 2, "disponible")
agregarMascota(perro1)
agregarMascota(gato1)
solicitarAdopcion("P01", "Ana")
solicitarAdopcion("G01", "Luis")


console.log("ERRORES")
agregarMascota(new Perro("P01", "Otro", 1, "disponible"))  
agregarMascota(new Gato("G02", "Nuevo", -1, "disponible")) 
solicitarAdopcion("P01", "Pedro")                         
solicitarAdopcion("X99", "María")                          
solicitarAdopcion("G01", "")                              